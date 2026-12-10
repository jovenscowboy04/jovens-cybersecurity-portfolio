# Assignment 9 Reproduction Guide

## Files
- `assignment9_phishing_experiment.py` — reproducible experiment script.
- `assignment9_phishing_experiment.ipynb` — notebook entry point and analysis notes.
- `assignment9_final_results.csv` — full-feature test results.
- `lexical5_robustness_full.csv` — reduced-feature robustness results.
- `tuning_results.csv` — validation tuning results.
- `assignment9_research_paper.md` — research-paper content.

## Dataset
Download **Phishing URLs Dataset with Extracted Features** from Kaggle:
https://www.kaggle.com/datasets/victusadi/phishing-urls-dataset-with-extracted-features

Place the CSV as `phishing_features.csv` in the same folder as the script, or pass its path as the first command-line argument.

Expected dataset shape: 160,064 rows x 13 columns.

## Python packages
```bash
pip install pandas numpy scikit-learn xgboost lightgbm catboost matplotlib
```

## Run
```bash
python assignment9_phishing_experiment.py phishing_features.csv
```

The script uses a fixed random seed (`42`) and a stratified train/validation/test design for reproducibility. Absolute training times will vary by computer.
