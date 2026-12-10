"""Assignment 7 - DoS/DDoS traffic analysis (safe, dataset-only).

Download train.csv and test.csv from:
https://huggingface.co/datasets/RonaldoMPF/CIC-DDoS2019-15C
Place them beside this script, then run:
    python assignment7_ddos_analysis.py

This script analyzes public labeled data only. It does not generate network traffic.
"""
from pathlib import Path
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import Pipeline
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import classification_report, confusion_matrix, precision_score, recall_score, f1_score, accuracy_score

TRAIN = Path("train.csv")
TEST = Path("test.csv")
if not TRAIN.exists() or not TEST.exists():
    raise SystemExit("Download train.csv and test.csv from the Hugging Face dataset page first.")

train = pd.read_csv(TRAIN)
test = pd.read_csv(TEST)

# Clean column names and create a binary target: benign=0, DDoS=1.
train.columns = train.columns.str.strip()
test.columns = test.columns.str.strip()
train["binary_label"] = (train["Label"].str.upper() != "BENIGN").astype(int)
test["binary_label"] = (test["Label"].str.upper() != "BENIGN").astype(int)

feature_cols = [c for c in train.columns if c not in {"Label", "binary_label"}]
for frame in (train, test):
    frame[feature_cols] = frame[feature_cols].replace([np.inf, -np.inf], np.nan)

medians = train[feature_cols].median(numeric_only=True)
train[feature_cols] = train[feature_cols].fillna(medians)
test[feature_cols] = test[feature_cols].fillna(medians)

X_train, y_train = train[feature_cols], train["binary_label"]
X_test, y_test = test[feature_cols], test["binary_label"]

print("Training rows:", len(train), "Testing rows:", len(test))
print("\nTraining label distribution:\n", train["Label"].value_counts())

models = {
    "Logistic Regression": Pipeline([
        ("scale", StandardScaler()),
        ("model", LogisticRegression(max_iter=2000, class_weight="balanced", random_state=42))
    ]),
    "Random Forest": RandomForestClassifier(
        n_estimators=200, class_weight="balanced", random_state=42, n_jobs=-1
    )
}

for name, model in models.items():
    model.fit(X_train, y_train)
    pred = model.predict(X_test)
    print(f"\n{name}")
    print("Accuracy:", round(accuracy_score(y_test, pred), 4))
    print("Precision:", round(precision_score(y_test, pred), 4))
    print("Recall:", round(recall_score(y_test, pred), 4))
    print("F1:", round(f1_score(y_test, pred), 4))
    print(confusion_matrix(y_test, pred))
    print(classification_report(y_test, pred, target_names=["Benign", "DDoS"]))

# Safe exploratory chart: compare medians by binary class.
summary_features = [c for c in ["Flow Duration", "Flow Packets/s", "Packet Length Mean", "ACK Flag Count"] if c in train.columns]
if summary_features:
    med = train.groupby("binary_label")[summary_features].median().T
    med.columns = ["Benign", "DDoS"]
    print("\nMedian feature comparison:\n", med)
