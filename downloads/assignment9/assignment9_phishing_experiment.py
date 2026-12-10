"""Assignment 9 - Phishing URL model comparison and CBSE experiment.

Usage:
    python assignment9_phishing_experiment.py phishing_features.csv

Outputs are written to ./assignment9_outputs/.
"""
from pathlib import Path
import sys, time, json, warnings
warnings.filterwarnings("ignore")
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.compose import ColumnTransformer
from sklearn.metrics import (accuracy_score, balanced_accuracy_score, precision_score,
                             recall_score, f1_score, roc_auc_score,
                             average_precision_score, confusion_matrix)
from sklearn.utils.class_weight import compute_sample_weight
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier, ExtraTreesClassifier, StackingClassifier
from sklearn.svm import LinearSVC
from sklearn.naive_bayes import GaussianNB
from sklearn.discriminant_analysis import LinearDiscriminantAnalysis
from sklearn.pipeline import make_pipeline
from xgboost import XGBClassifier
from lightgbm import LGBMClassifier
from catboost import CatBoostClassifier

SEED = 42
DATA = Path(sys.argv[1] if len(sys.argv) > 1 else "phishing_features.csv")
OUT = Path("assignment9_outputs")
OUT.mkdir(exist_ok=True)

def metrics(y_true, pred, score):
    tn, fp, fn, tp = confusion_matrix(y_true, pred, labels=[0, 1]).ravel()
    return {
        "accuracy": accuracy_score(y_true, pred),
        "balanced_accuracy": balanced_accuracy_score(y_true, pred),
        "precision": precision_score(y_true, pred, zero_division=0),
        "recall": recall_score(y_true, pred, zero_division=0),
        "f1": f1_score(y_true, pred, zero_division=0),
        "roc_auc": roc_auc_score(y_true, score),
        "pr_auc": average_precision_score(y_true, score),
        "fpr": fp / (fp + tn) if (fp + tn) else np.nan,
        "tn": int(tn), "fp": int(fp), "fn": int(fn), "tp": int(tp),
    }

def scores(model, X):
    if hasattr(model, "predict_proba"):
        return model.predict_proba(X)[:, 1]
    return model.decision_function(X)

# ---------- Load and split ----------
df = pd.read_csv(DATA)
df["tld"] = df["tld"].fillna("Unknown").astype(str)
y = df["label"].astype(int)
features = [c for c in df.columns if c not in ["url", "label"]]
nums = [c for c in features if c != "tld"]
X = df[features].copy()

# 64% train / 16% validation / 20% test.
X_dev, X_test, y_dev, y_test = train_test_split(
    X, y, test_size=0.20, stratify=y, random_state=SEED)
X_train, X_val, y_train, y_val = train_test_split(
    X_dev, y_dev, test_size=0.20, stratify=y_dev, random_state=SEED)

pre_u = ColumnTransformer([
    ("num", "passthrough", nums),
    ("tld", OneHotEncoder(handle_unknown="ignore", sparse_output=True), ["tld"]),
], sparse_threshold=1.0)
Xtr_u = pre_u.fit_transform(X_train)
Xv_u = pre_u.transform(X_val)
Xte_u = pre_u.transform(X_test)

pre_s = ColumnTransformer([
    ("num", StandardScaler(with_mean=False), nums),
    ("tld", OneHotEncoder(handle_unknown="ignore", sparse_output=True), ["tld"]),
], sparse_threshold=1.0)
Xtr_s = pre_s.fit_transform(X_train)
Xv_s = pre_s.transform(X_val)
Xte_s = pre_s.transform(X_test)

sc_num = StandardScaler()
Xtr_n = sc_num.fit_transform(X_train[nums])
Xv_n = sc_num.transform(X_val[nums])
Xte_n = sc_num.transform(X_test[nums])
sample_weight = compute_sample_weight("balanced", y_train)

models = [
    ("Logistic Regression", LogisticRegression(C=1.0, max_iter=2500, class_weight="balanced", solver="liblinear", random_state=SEED), "scaled", None),
    ("Decision Tree", DecisionTreeClassifier(class_weight="balanced", random_state=SEED), "unscaled", None),
    ("Random Forest", RandomForestClassifier(n_estimators=180, class_weight="balanced_subsample", random_state=SEED, n_jobs=-1, max_features="sqrt"), "unscaled", None),
    ("Linear SVM", LinearSVC(C=1.0, class_weight="balanced", random_state=SEED), "scaled", None),
    ("Gaussian Naive Bayes", GaussianNB(), "numeric", None),
    ("Extra Trees", ExtraTreesClassifier(n_estimators=180, class_weight="balanced", random_state=SEED, n_jobs=-1, max_features="sqrt"), "unscaled", None),
    ("XGBoost", XGBClassifier(n_estimators=180, max_depth=5, learning_rate=0.08, subsample=0.9, colsample_bytree=0.9, eval_metric="logloss", random_state=SEED, n_jobs=-1, tree_method="hist"), "unscaled", "sample_weight"),
    ("LightGBM", LGBMClassifier(n_estimators=180, num_leaves=31, learning_rate=0.08, class_weight="balanced", random_state=SEED, n_jobs=-1, verbosity=-1), "unscaled", None),
    ("CatBoost", CatBoostClassifier(iterations=180, depth=6, learning_rate=0.08, auto_class_weights="Balanced", verbose=False, random_seed=SEED, allow_writing_files=False, thread_count=-1), "catraw", None),
    ("LDA", LinearDiscriminantAnalysis(solver="lsqr", shrinkage="auto"), "numeric", None),
]

def matrix(kind, split):
    table = {
        ("unscaled", "train"): Xtr_u, ("unscaled", "val"): Xv_u, ("unscaled", "test"): Xte_u,
        ("scaled", "train"): Xtr_s, ("scaled", "val"): Xv_s, ("scaled", "test"): Xte_s,
        ("numeric", "train"): Xtr_n, ("numeric", "val"): Xv_n, ("numeric", "test"): Xte_n,
        ("catraw", "train"): X_train, ("catraw", "val"): X_val, ("catraw", "test"): X_test,
    }
    return table[(kind, split)]

rows = []
for name, model, kind, fit_mode in models:
    Xt, Xv, Xte = matrix(kind, "train"), matrix(kind, "val"), matrix(kind, "test")
    start = time.perf_counter()
    if name == "CatBoost":
        model.set_params(cat_features=[X_train.columns.get_loc("tld")])
        model.fit(Xt, y_train)
    elif fit_mode == "sample_weight":
        model.fit(Xt, y_train, sample_weight=sample_weight)
    else:
        model.fit(Xt, y_train)
    train_time = time.perf_counter() - start
    vp = model.predict(Xv); vs = scores(model, Xv)
    tp = model.predict(Xte); ts = scores(model, Xte)
    row = {"model": name, "train_time_sec": train_time}
    row.update({f"val_{k}": v for k, v in metrics(y_val, vp, vs).items()})
    row.update({f"test_{k}": v for k, v in metrics(y_test, tp, ts).items()})
    rows.append(row)

baseline = pd.DataFrame(rows)
baseline.to_csv(OUT / "baseline_results.csv", index=False)

# ---------- Lightweight validation tuning for CBSE base learners ----------
tuning = []
def eval_val(family, params, model, Xtr, Xv):
    start = time.perf_counter(); model.fit(Xtr, y_train); elapsed = time.perf_counter() - start
    p = model.predict(Xv); s = model.predict_proba(Xv)[:, 1]
    tuning.append({"family": family, "params": json.dumps(params), "train_time_sec": elapsed, **metrics(y_val, p, s)})

for C in [0.1, 1.0, 10.0]:
    eval_val("Logistic Regression", {"C": C}, LogisticRegression(C=C, max_iter=2500, class_weight="balanced", solver="liblinear", random_state=SEED), Xtr_s, Xv_s)
for n in [100, 180]:
    for depth in [None, 12]:
        eval_val("Random Forest", {"n_estimators": n, "max_depth": depth}, RandomForestClassifier(n_estimators=n, max_depth=depth, class_weight="balanced_subsample", random_state=SEED, n_jobs=-1, max_features="sqrt"), Xtr_s, Xv_s)
for leaves in [15, 31, 63]:
    for n in [100, 180]:
        eval_val("LightGBM", {"num_leaves": leaves, "n_estimators": n}, LGBMClassifier(n_estimators=n, num_leaves=leaves, learning_rate=0.08, class_weight="balanced", random_state=SEED, n_jobs=-1, verbosity=-1), Xtr_s, Xv_s)

tuning_df = pd.DataFrame(tuning)
tuning_df.to_csv(OUT / "tuning_results.csv", index=False)

# The experiment found C=1, RF 100 trees/depth 12, and LGBM 100 trees/31 leaves as
# the fastest perfect validation configurations in this environment.
pre_dev = ColumnTransformer([
    ("num", StandardScaler(with_mean=False), nums),
    ("tld", OneHotEncoder(handle_unknown="ignore", sparse_output=True), ["tld"]),
], sparse_threshold=1.0)
Xd = pre_dev.fit_transform(X_dev); Xte = pre_dev.transform(X_test)
base = [
    ("lr", LogisticRegression(C=1.0, max_iter=2500, class_weight="balanced", solver="liblinear", random_state=SEED)),
    ("rf", RandomForestClassifier(n_estimators=100, max_depth=12, class_weight="balanced_subsample", random_state=SEED, n_jobs=-1, max_features="sqrt")),
    ("lgbm", LGBMClassifier(n_estimators=100, num_leaves=31, learning_rate=0.08, class_weight="balanced", random_state=SEED, n_jobs=-1, verbosity=-1)),
]
stack = StackingClassifier(
    estimators=base,
    final_estimator=LogisticRegression(class_weight="balanced", max_iter=2000, random_state=SEED),
    stack_method="predict_proba", cv=3, n_jobs=-1)
start = time.perf_counter(); stack.fit(Xd, y_dev); stack_time = time.perf_counter() - start
pred = stack.predict(Xte); score = stack.predict_proba(Xte)[:, 1]
proposed = pd.DataFrame([{**{"model": "Class-Balanced Stacking Ensemble (CBSE)", "train_time_sec": stack_time}, **metrics(y_test, pred, score)}])
proposed.to_csv(OUT / "proposed_results.csv", index=False)

# ---------- Five-feature robustness test ----------
robust_cols = ["url_length", "num_dots", "special_char_count", "digits_count", "entropy"]
XR = df[robust_cols]
XR_dev, XR_test, yr_dev, yr_test = train_test_split(XR, y, test_size=0.20, stratify=y, random_state=SEED)
robust_stack = StackingClassifier(
    estimators=[
        ("lr", make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced", max_iter=2000, random_state=SEED))),
        ("rf", RandomForestClassifier(n_estimators=180, class_weight="balanced_subsample", random_state=SEED, n_jobs=-1)),
        ("lgbm", LGBMClassifier(n_estimators=180, num_leaves=31, learning_rate=0.08, class_weight="balanced", random_state=SEED, n_jobs=-1, verbosity=-1)),
    ],
    final_estimator=LogisticRegression(class_weight="balanced", max_iter=2000, random_state=SEED),
    stack_method="predict_proba", cv=3, n_jobs=-1)
start = time.perf_counter(); robust_stack.fit(XR_dev, yr_dev); robust_time = time.perf_counter() - start
rp = robust_stack.predict(XR_test); rs = robust_stack.predict_proba(XR_test)[:, 1]
robust = pd.DataFrame([{**{"model": "CBSE lexical-5 robustness test", "train_time_sec": robust_time}, **metrics(yr_test, rp, rs)}])
robust.to_csv(OUT / "robustness_cbse.csv", index=False)

print("\nBaseline test results:")
print(baseline[["model","test_accuracy","test_balanced_accuracy","test_precision","test_recall","test_f1","test_fpr","train_time_sec"]].to_string(index=False))
print("\nProposed CBSE:")
print(proposed.to_string(index=False))
print("\nRobustness CBSE:")
print(robust.to_string(index=False))
