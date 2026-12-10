# Assignment 7 - DoS/DDoS and Website Availability

## Dataset
CIC-DDoS2019-15C (Hugging Face), a preprocessed derivative of CIC-DDoS2019.

Dataset page: https://huggingface.co/datasets/RonaldoMPF/CIC-DDoS2019-15C
Official CIC dataset information: https://www.unb.ca/cic/datasets/ddos-2019.html

## Run the analysis
1. Download `train.csv` and `test.csv` from the Hugging Face dataset page.
2. Put both files in the same directory as `assignment7_ddos_analysis.py`.
3. Install dependencies:
   `pip install pandas numpy matplotlib scikit-learn`
4. Run:
   `python assignment7_ddos_analysis.py`

The script only analyzes public labeled network-flow data. It does not send traffic or perform a DoS/DDoS attack.
