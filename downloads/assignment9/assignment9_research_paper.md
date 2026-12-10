# Assignment 9 – Machine Learning for Phishing URL Detection

## Research Question
**Can machine learning models accurately identify phishing URLs from structural and lexical URL features, and can a class-balanced stacking ensemble provide a useful improvement or robustness advantage over individual baseline models?**

## Abstract
Phishing websites imitate legitimate services to steal credentials, financial information, and other sensitive data. This study evaluates whether structural and lexical URL features can support automated phishing detection. The experiment uses the public **Phishing URLs Dataset with Extracted Features**, containing **160,064 URLs and 13 columns**, with **159,244 phishing** and **820 legitimate** samples. Missing values in the TLD field were replaced with `Unknown`, the raw URL string was excluded from model training, TLD values were one-hot encoded where required, and numerical features were standardized for models that benefit from scaling. A stratified **64% training / 16% validation / 20% test** design was used so model selection did not use the final test set.

Ten traditional classifiers were compared: Logistic Regression, Decision Tree, Random Forest, Linear SVM, Gaussian Naive Bayes, Extra Trees, XGBoost, LightGBM, CatBoost, and Linear Discriminant Analysis (LDA). The proposed method, called the **Class-Balanced Stacking Ensemble (CBSE)**, combines Logistic Regression, Random Forest, and LightGBM through a logistic-regression meta-classifier trained on out-of-fold predictions. Accuracy, balanced accuracy, precision, recall, F1-score, ROC-AUC, PR-AUC, false-positive rate, confusion-matrix counts, and training time were recorded.

Eight traditional models achieved 100% accuracy on the held-out test split, and CBSE also achieved 100% accuracy with 0 false positives and 0 false negatives. These perfect same-dataset results are not interpreted as real-world perfection. A feature audit found that `num_subdirs` alone perfectly separates the dataset: every legitimate URL has `num_subdirs = 0`, while every phishing URL has at least 2. Removing only that feature still produced perfect results for several models, showing that multiple dataset-specific patterns remain. In a harder robustness test using only five general lexical features (`url_length`, `num_dots`, `special_char_count`, `digits_count`, and `entropy`), CBSE achieved **99.62% accuracy, 100% precision, 99.61% recall, 99.81% F1-score, and 0% false-positive rate**, while missing 123 phishing URLs. The main contribution is therefore not a claim of perfect phishing detection, but an evidence-based comparison that exposes dataset separability, evaluates a class-balanced ensemble, and shows why cross-dataset validation is needed before deployment.

## 1. Introduction
Phishing remains a major cybersecurity problem because attackers can create deceptive URLs and websites that appear trustworthy enough to convince users to submit passwords, financial information, or other private data. Blacklists can help with known malicious sites, but new phishing domains can appear faster than blocklists are updated. Machine learning offers another layer of defense by learning patterns associated with suspicious URLs.

URL-based detection is attractive because it can operate before a webpage is fully loaded and can use relatively inexpensive features such as URL length, number of dots, subdirectories, digit count, suspicious words, HTTPS usage, IP-address usage, and entropy. However, strong performance on a single dataset does not automatically mean a model will generalize to phishing URLs collected from different sources or time periods. Dataset imbalance, source-specific artifacts, label leakage, and overly strong separating features can make reported accuracy look better than real deployment performance.

This study addresses the following research question:

> **Can machine learning models accurately identify phishing URLs from structural and lexical URL features, and can a class-balanced stacking ensemble provide a useful improvement or robustness advantage over individual baseline models?**

The objectives are to:

1. Compare at least 10 appropriate classification models using the same data split and metrics.
2. Identify the strongest traditional baselines without relying on accuracy alone.
3. Design and evaluate a class-balanced stacking ensemble.
4. Measure false positives, false negatives, and computational cost.
5. Test whether results remain strong when unusually powerful dataset features are removed.
6. Discuss limitations honestly instead of treating perfect same-dataset scores as proof of real-world performance.

The main contribution is a reproducible phishing-detection benchmark that combines broad baseline comparison with an explicit robustness analysis. This is especially important because the selected dataset is extremely imbalanced and contains features that separate the classes unusually well.

## 2. Related Work
Recent phishing-detection research shows that both feature design and evaluation methodology strongly affect reported performance.

Rashid, Doyle, Han, and Seneviratne (2024) studied phishing-URL generalization using unsupervised domain adaptation. Their work emphasizes that models can perform well when training and testing data come from the same source but degrade when tested on a different data distribution. This directly motivates the caution used in this project when interpreting perfect same-dataset test results.

A 2025 IEEE Access study, **“Evaluating the Impact of Feature Engineering in Phishing URL Detection,”** compared ten machine-learning models across URL, HTML, and derived feature groups. CatBoost reached 99.45% accuracy using the full feature set, and features such as URL length and number of subdomains were consistently important. This supports using multiple model families and examining feature importance rather than assuming one algorithm will always dominate.

Barik, Misra, and Mohan (2025) investigated a web-based phishing URL detection model using deep-learning optimization techniques. Their work reflects the broader move toward advanced AI methods for phishing detection while also showing the importance of choosing features and architectures that match the problem.

The 2025 IEEE Access systematic review **“Feature Engineering for Phishing Website Detection Using Machine Learning”** reports that URL and lexical features remain popular because they are simple and widely applicable, but it identifies dataset limitations, evolving phishing tactics, dimensionality, and robustness as continuing research challenges. The review also recommends explainability and more resilient feature design.

A 2025 IEEE conference paper on NLP and weighted ensemble phishing detection compared seven classifiers and an ensemble. Random Forest achieved 97.01% accuracy, while the weighted ensemble achieved 96.81% but was discussed as a robustness-oriented approach. This is relevant to the present CBSE design: an ensemble is not automatically better on every metric, but it can combine different model behaviors.

A 2026 IEEE Access study on **XGBoost with cross-dataset validation** is particularly important for this project. The study reports that performance can fall substantially when a model is evaluated on independent datasets; its same-dataset accuracy was much higher than its average cross-dataset accuracy. This supports the central limitation identified in the current experiment: near-perfect results on one highly separable dataset should not be treated as evidence of universal phishing-detection performance.

### Research Gap
Many phishing studies report very high results using a train/test split from a single dataset. The literature increasingly shows that dataset shift and unstable features can reduce performance when models are moved to new data sources. This project therefore adds a robustness-oriented analysis to the required model comparison. The proposed CBSE is evaluated on the same held-out test set as the baselines, and a reduced-feature experiment is used to test how performance changes when obvious dataset-specific shortcuts are removed.

## 3. Proposed Algorithm – Class-Balanced Stacking Ensemble (CBSE)

### 3.1 Design Rationale
No single classifier is guaranteed to capture every type of URL pattern. Logistic Regression models approximately linear relationships, Random Forest captures nonlinear interactions through bagged decision trees, and LightGBM captures complex nonlinear relationships through gradient boosting. CBSE combines these three complementary learners.

The dataset is highly imbalanced, so each base learner uses class balancing where supported. The meta-classifier is also class balanced. The final test set is never used to choose model parameters.

### 3.2 Architecture

```text
Raw URL Feature Dataset
        |
        v
Fill Missing TLD -> Remove Raw URL String
        |
        v
Stratified Train / Validation / Test Split
        |
        v
Numeric Scaling + TLD One-Hot Encoding
        |
        +------------------+-------------------+
        |                  |                   |
        v                  v                   v
Logistic Regression   Random Forest        LightGBM
        |                  |                   |
        +---------- Out-of-Fold Probabilities -+
                           |
                           v
            Logistic Regression Meta-Model
                           |
                           v
               Final Phishing Probability
                           |
                           v
                 Legitimate / Phishing
```

### 3.3 Mathematical Formulation
For an input URL feature vector **x**, the three base learners produce phishing probabilities:

`p(x) = [p_LR(x), p_RF(x), p_LGBM(x)]`

The meta-classifier learns coefficients over those predictions:

`z = β0 + β1 p_LR(x) + β2 p_RF(x) + β3 p_LGBM(x)`

The final phishing probability is:

`P(phishing | x) = 1 / (1 + e^(-z))`

The class prediction uses the standard 0.5 threshold for this experiment.

To reduce the effect of class imbalance, balanced class weights follow the common inverse-frequency idea:

`w_c = N / (K * n_c)`

where `N` is the number of training samples, `K` is the number of classes, and `n_c` is the number of samples in class `c`.

### 3.4 Pseudocode

```text
INPUT: phishing URL dataset D
OUTPUT: phishing predictions and evaluation metrics

1. Replace missing TLD values with "Unknown".
2. Remove raw URL string from the model feature matrix.
3. Create stratified train, validation, and test partitions.
4. Fit preprocessing only on the training/development data.
5. Tune Logistic Regression, Random Forest, and LightGBM on validation data.
6. Train LR, RF, and LightGBM base learners with class balancing.
7. Generate out-of-fold base-model probabilities using 3-fold stacking.
8. Train a class-balanced Logistic Regression meta-classifier on those probabilities.
9. Refit the stack on the full development set.
10. Evaluate exactly once on the untouched test set.
11. Record accuracy, balanced accuracy, precision, recall, F1, ROC-AUC, PR-AUC,
    false-positive rate, confusion matrix, and training time.
12. Repeat a reduced-feature robustness experiment to examine shortcut dependence.
```

### 3.5 Expected Advantage
CBSE is designed to combine complementary linear, bagged-tree, and boosted-tree decision patterns while accounting for class imbalance. The expected advantage is not necessarily higher same-dataset accuracy when a baseline is already perfect. Instead, the ensemble is intended to provide a more stable decision process and to support robustness analysis when easy separating features are removed.

## 4. Dataset and Preprocessing
The dataset is **Phishing URLs Dataset with Extracted Features**, publicly released on Kaggle. It contains **160,064 rows and 13 columns**. The target label is binary: `1 = phishing`, `0 = legitimate`. The dataset is highly imbalanced, with **159,244 phishing URLs (99.49%)** and **820 legitimate URLs (0.51%)**.

Features used in modeling include URL length, number of dots, HTTPS indicator, IP-address indicator, number of subdirectories, number of parameters, suspicious-word count, TLD, special-character count, digit count, and entropy. The raw URL string was removed before training.

Preprocessing steps:

1. Replaced 821 missing TLD values with `Unknown`.
2. Confirmed the previously analyzed dataset contains no duplicate rows.
3. Removed the raw `url` column from the model feature matrix.
4. One-hot encoded `tld` for models that use the common tabular representation.
5. Standardized numeric features for Logistic Regression and Linear SVM.
6. Used numeric-only standardized inputs for Gaussian Naive Bayes and LDA to avoid unnecessary dense one-hot expansion.
7. Used balanced class weights where supported; XGBoost used balanced sample weights and CatBoost used automatic class balancing.
8. Used a stratified 64% / 16% / 20% train / validation / test design.

The final test set contains **32,013 URLs: 31,849 phishing and 164 legitimate**.

## 5. Traditional Machine Learning Comparison
Ten traditional models were implemented:

1. Logistic Regression
2. Decision Tree
3. Random Forest
4. Linear Support Vector Machine
5. Gaussian Naive Bayes
6. Extra Trees
7. XGBoost
8. LightGBM
9. CatBoost
10. Linear Discriminant Analysis

Lightweight validation tuning was performed for Logistic Regression (`C`), Random Forest (`n_estimators`, `max_depth`), and LightGBM (`num_leaves`, `n_estimators`). Since several candidates already reached perfect validation metrics, the faster perfect configuration was selected where predictive metrics tied.

## 6. Experimental Results

### 6.1 Full-Feature Test Results
Eight of the ten traditional models achieved perfect classification on the held-out test set. The proposed CBSE also achieved perfect classification.

The important finding is not that eight algorithms are realistically perfect. The result shows that the selected dataset is unusually easy to separate with its existing features.

- **Gaussian Naive Bayes:** 99.9844% accuracy, 3.05% false-positive rate, 5 legitimate URLs incorrectly flagged, 0 phishing URLs missed.
- **LDA:** 99.8782% accuracy, 18.29% false-positive rate, 30 legitimate URLs incorrectly flagged, and 9 phishing URLs missed.
- **CBSE:** 100% accuracy, 100% precision, 100% recall, 100% F1, 0% false-positive rate, 164 true negatives, and 31,849 true positives.

There is therefore **no unique strongest baseline by predictive performance** because eight traditional models tie at 100%. If training time is used only as a secondary efficiency tiebreaker in this execution environment, the Decision Tree was the fastest of the perfect-scoring traditional models. Absolute runtime values are environment-dependent.

### 6.2 Feature-Separability Finding
The feature audit exposed a major limitation:

- Every legitimate sample has `num_subdirs = 0`.
- Every phishing sample has `num_subdirs >= 2`.

Therefore, this one feature by itself can perfectly separate the classes. Removing only `num_subdirs` did not solve the issue; Logistic Regression, Random Forest, LightGBM, and the proposed stack still achieved perfect results, showing that additional dataset-specific patterns remain.

### 6.3 Five-Feature Robustness Test
A harder experiment retained only five broadly lexical features:

- `url_length`
- `num_dots`
- `special_char_count`
- `digits_count`
- `entropy`

Results were no longer universally perfect:

- Logistic Regression: 98.91% accuracy, 99.45% F1, 0% FPR, 348 false negatives.
- Random Forest: 99.94% accuracy, 99.97% F1, 1.83% FPR, 3 false positives, 16 false negatives.
- LightGBM: 99.93% accuracy, 99.96% F1, 1.22% FPR, 2 false positives, 21 false negatives.
- **CBSE:** 99.62% accuracy, 99.81% F1, **0% FPR**, 0 false positives, and 123 false negatives.

CBSE did not achieve the highest F1-score in this reduced-feature experiment. Its useful tradeoff was a zero false-positive rate while maintaining a higher F1-score than the zero-FPR Logistic Regression baseline. This is a more informative result than the full-feature ceiling because it exposes the tradeoff between false alarms and missed phishing URLs.

## 7. Research Analysis and Discussion

### Which traditional model performed best?
There was no unique winner on the full-feature test set. Eight traditional classifiers achieved the same perfect predictive metrics. Using training time only as an efficiency tiebreaker, Decision Tree was the fastest perfect-scoring baseline in the recorded environment.

### Why did some models perform better or worse?
Tree ensembles, linear models, and SVM all benefited from the extremely strong class-separating patterns in the dataset. Gaussian Naive Bayes made five false-positive errors, likely because its conditional independence and Gaussian feature assumptions do not match the complete feature distribution. LDA performed worst on balanced accuracy and false-positive rate, which is consistent with its stronger distributional/linear assumptions and its numeric-only representation in this experiment.

### Did CBSE outperform the strongest baseline?
No. CBSE matched the strongest baselines at 100% on the full-feature test set. There was no room for numerical improvement because several single models already made zero errors.

### What improvement did the proposed method achieve?
On the full feature set, there was no accuracy/F1 improvement. In the five-feature robustness test, CBSE achieved a 0% false-positive rate and a better F1-score than Logistic Regression while keeping the same zero-FPR property. However, Random Forest and LightGBM achieved slightly higher F1-scores at the cost of a small number of false positives. The proposed method therefore demonstrates a precision/false-alarm tradeoff rather than a universal improvement.

### Computational cost
The stack is slower than any single base model because it must train three base learners across stacking folds and then train a meta-classifier. On the full feature experiment, CBSE took about 7.55 seconds in the recorded execution environment, compared with fractions of a second to roughly two seconds for most individual models. These timing values are useful only for relative comparison in the same environment.

### Remaining weaknesses
The major limitation is dataset bias/separability. The test set is drawn from the same dataset and collection process as the training data. The class distribution is extremely imbalanced, and multiple features appear to encode source-specific shortcuts. The dataset also uses URL-only information and does not include webpage content, certificate reputation, domain age, DNS behavior, redirects, or current threat intelligence.

### Additional experiments
Future work should include:

1. Cross-dataset testing on an independent phishing dataset.
2. Temporal testing where newer phishing URLs are held out.
3. Repeated stratified cross-validation with confidence intervals.
4. Feature-ablation and permutation-importance analysis.
5. External validation using balanced datasets such as PhiUSIIL or PhishOFE when feature compatibility allows.
6. Explainability using SHAP or permutation importance.
7. Threshold tuning based on operational false-positive costs.

## 8. Limitations
This experiment does not claim that a 100% test score represents real-world phishing detection. The train, validation, and test sets come from the same source dataset, and strong feature separation makes the classification problem unusually easy. Only 164 legitimate URLs are present in the final test set, so a few false positives can change the legitimate-class error rate substantially. Results should therefore be treated as an in-dataset benchmark, not deployment performance.

The proposed stack also increases computational cost and complexity. Because the full-feature task already reaches a ceiling, this dataset cannot demonstrate whether stacking is truly superior to a strong single model under realistic distribution shift.

## 9. Conclusion
The experiment demonstrates that machine learning can identify phishing URLs extremely well **within this dataset**, but it also demonstrates why high accuracy must be interpreted carefully. Eight traditional models and the proposed CBSE made zero test errors using the full feature set. Feature analysis showed that the dataset contains unusually strong class-separating patterns, including a perfect separation in `num_subdirs`.

The proposed CBSE did not outperform the strongest baseline on the full test set because there was no remaining performance gap. The reduced five-feature experiment produced a more useful comparison: CBSE maintained a 0% false-positive rate and 99.81% F1, but Random Forest and LightGBM achieved slightly higher F1 at the cost of small false-positive rates. The overall conclusion is that URL features are useful for phishing detection, but future research must emphasize cross-dataset generalization, feature stability, and realistic evaluation rather than treating perfect same-dataset scores as proof of production-ready performance.

## References
[1] F. Rashid, B. Doyle, S. C. Han, and S. Seneviratne, “Phishing URL detection generalisation using Unsupervised Domain Adaptation,” *Computer Networks*, vol. 245, 2024, Art. 110398. DOI: https://doi.org/10.1016/j.comnet.2024.110398

[2] “Evaluating the Impact of Feature Engineering in Phishing URL Detection: A Comparative Study of URL, HTML, and Derived Features,” *IEEE Access*, vol. 13, pp. 126756–126768, 2025. DOI: https://doi.org/10.1109/ACCESS.2025.3579223

[3] K. Barik, S. Misra, and R. Mohan, “Web-based phishing URL detection model using deep learning optimization techniques,” *International Journal of Data Science and Analytics*, vol. 20, pp. 4449–4471, 2025. DOI: https://doi.org/10.1007/s41060-025-00728-9

[4] “Feature Engineering for Phishing Website Detection Using Machine Learning: A Systematic Review,” *IEEE Access*, vol. 13, pp. 192080–192104, 2025. DOI: https://doi.org/10.1109/ACCESS.2025.3630334

[5] “Phishing URL Detection Using NLP and Weighted Ensemble Model,” 2025 2nd Asian Conference on Intelligent Technologies (ACOIT), published in IEEE Xplore 2026. DOI: https://doi.org/10.1109/ACOIT66109.2025.11436633

[6] “XGBoost-Based URL Phishing Detection Method With Cross-Dataset Validation,” *IEEE Access*, vol. 14, pp. 43200–43212, 2026. DOI: https://doi.org/10.1109/ACCESS.2026.3672690

## Dataset Source
Victus Adi, **Phishing URLs Dataset with Extracted Features**, Kaggle: https://www.kaggle.com/datasets/victusadi/phishing-urls-dataset-with-extracted-features
