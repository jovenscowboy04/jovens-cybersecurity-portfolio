# Assignment 10 — Reproduction instructions

Dataset: https://www.kaggle.com/datasets/victusadi/phishing-urls-dataset-with-extracted-features
Download and extract `phishing_features.csv` (160,064 rows); keep it outside the public site. Python 3 environment: `python -m pip install -r requirements.txt`.

Run `python assignment10_evaluate.py phishing_features.csv` from this directory. The script reuses the original Assignment 9 configuration, random seed 42, stratified 64/16/20 split, original ten baselines, and three-fold CBSE with final refit on the 80% development set. The full-feature and five-feature CBSE results are reproduced. AUC and curves come from fresh held-out probability/decision scores. `pr_auc` is average precision (AP), not trapezoidal PR area. Phishing=positive class; PR prevalence is 31,849/32,013. Timings and tiny score differences can vary with software/hardware.

The supplied `assignment10_outputs/tuning_results.csv` is the original validation tuning record, not a new test-data search. To rerun the original search use `python assignment9_original.py phishing_features.csv`; use its tuning CSV in the outputs folder if desired. `python plot_additional.py assignment10_outputs` generates the confusion matrices and validation chart. `split_metrics.csv` distinguishes baseline train/validation/test from CBSE development (train+validation)/test. In-sample development performance is not an independent estimate. `curve_points.csv` contains all test ROC/PR points for all models. Full classification results match the earlier paper; reduced CBSE confusion counts match too. The supplied original four-model robustness comparison is preserved separately.

The dataset is not bundled; download it using the link above. All output charts are generated from actual predictions or the original validation record. No independent cross-dataset test or learning curve is claimed.
