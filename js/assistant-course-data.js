/* Generated from v25.16 coursework pages; summaries distinguish uncertain assignment numbering. */
window.JovensCourseData = {
  "a1": {
    "title": "Assignment 1 / Foundations (portfolio sections)",
    "url": "cybersecurity.html",
    "summary": "The portfolio introduces Jovens, technology interests, cybersecurity awareness, the CIA triad, safe online habits and the phishing-awareness project proposal. The exact Assignment 1 numbering is not explicitly documented in the archive.",
    "sections": [
      {
        "heading": "Building My Cybersecurity Knowledge",
        "text": "As I continue learning about cybersecurity, I want to better understand how computers and networks are protected from different types of threats. I’m especially interested in topics like network security, malware, passwords, phishing, and how security problems can be found and prevented.",
        "url": "cybersecurity.html"
      },
      {
        "heading": "Cybersecurity Questions & In-Depth Answers",
        "text": "Articulated perspectives addressing the four required course prompts: To me, cybersecurity means keeping computers, networks, accounts, and personal information safe from people who may try to access or misuse them. Cybersecurity is important because so much of our personal and work-related information is stored online. It helps protect people and businesses from hacked accounts, stolen information, scams, malware, and other online threats. One cybersecurity habit I practice is using strong passwords and being careful with suspicious links or emails. I try not to click on anything that looks unusual or asks for personal information. This semester, I would like to learn more about how computer systems are protected from attacks and how security problems are found and fixed. I’m especially interested in learning more about network security, malware, and the different ways attackers try to gain access to systems.",
        "url": "cybersecurity.html"
      },
      {
        "heading": "What does cybersecurity mean to you?",
        "text": "To me, cybersecurity means keeping computers, networks, accounts, and personal information safe from people who may try to access or misuse them.",
        "url": "cybersecurity.html"
      },
      {
        "heading": "Why is cybersecurity important?",
        "text": "Cybersecurity is important because so much of our personal and work-related information is stored online. It helps protect people and businesses from hacked accounts, stolen information, scams, malware, and other online threats.",
        "url": "cybersecurity.html"
      },
      {
        "heading": "What is one cybersecurity habit you currently practice?",
        "text": "One cybersecurity habit I practice is using strong passwords and being careful with suspicious links or emails. I try not to click on anything that looks unusual or asks for personal information.",
        "url": "cybersecurity.html"
      },
      {
        "heading": "What cybersecurity topic do you want to learn this semester?",
        "text": "This semester, I would like to learn more about how computer systems are protected from attacks and how security problems are found and fixed. I’m especially interested in learning more about network security, malware, and the different ways attackers try to gain access to systems.",
        "url": "cybersecurity.html"
      },
      {
        "heading": "Cybersecurity Project Proposal",
        "text": "For my cybersecurity project, I plan to create a web application that helps users learn how to recognize phishing attempts. The website would be designed for students and everyday internet users who may come across suspicious emails, messages, or links. The application would include examples of phishing and legitimate messages, short quizzes, explanations of warning signs, and tips for staying safe online. It would also avoid collecting any real passwords or sensitive personal information. The website would be designed for students and everyday internet users who want to improve their ability to recognize phishing attempts and stay safer online. The application would include examples of phishing and legitimate messages, short quizzes, explanations of common warning signs, safety tips, and a score that shows how well the user did. Phishing emails, fake login pages, malicious links, social engineering, and stolen account information. How can an interactive web application help users better recognize and avoid phishing attacks? The goal of the project is to improve phishing awareness and help users become more confident when identifying suspicious messages and online scams.",
        "url": "cybersecurity.html#cybersecurity-proposal"
      },
      {
        "heading": "Completed Portfolio Exploration",
        "text": "You have explored all 4 pages of Jovens' IT & Cybersecurity portfolio! Feel free to return to the Home page or chat with Jovens AI.",
        "url": "cybersecurity.html"
      }
    ]
  },
  "a2": {
    "title": "Assignment 2 — Threat model",
    "url": "threat-model.html",
    "summary": "The website threat model uses STRIDE to identify assets, trust boundaries, entry points, threats and mitigations. It connects security risks to the portfolio architecture.",
    "sections": [
      {
        "heading": "What I Am Protecting",
        "text": "My site is a public HTML/CSS/JavaScript portfolio with four content pages plus Jovens AI. Jovens AI accepts text and voice input, reads from a local knowledge base, changes themes, navigates the site, and can be prepared for future AI/search APIs. Keep the site trustworthy, available, and safe for visitors while preventing malicious input, unauthorized changes, data exposure, misuse of future API credentials, and abuse of chatbot features.",
        "url": "threat-model.html"
      },
      {
        "heading": "What I Am Protecting",
        "text": "My site is a public HTML/CSS/JavaScript portfolio with four content pages plus Jovens AI. Jovens AI accepts text and voice input, reads from a local knowledge base, changes themes, navigates the site, and can be prepared for future AI/search APIs.",
        "url": "threat-model.html"
      },
      {
        "heading": "Security Objective",
        "text": "Keep the site trustworthy, available, and safe for visitors while preventing malicious input, unauthorized changes, data exposure, misuse of future API credentials, and abuse of chatbot features.",
        "url": "threat-model.html"
      },
      {
        "heading": "System Architecture & Trust Boundaries",
        "text": "Data crosses a trust boundary whenever it moves from a user-controlled area into the website, Jovens AI, browser storage, or a future external service.",
        "url": "threat-model.html"
      },
      {
        "heading": "Important Assets",
        "text": "These are the parts of the system that have value and should be protected. HTML, CSS, JavaScript, images, and portfolio content. Structured information used to answer portfolio questions. Typed questions, voice input, and chatbot commands. AI/search credentials must never be exposed in frontend code. Theme, voice, and chat preferences stored locally. Public portfolio details should exclude sensitive PII.",
        "url": "threat-model.html"
      },
      {
        "heading": "Spoofing",
        "text": "Threat: A fake service or attacker pretends to be a trusted user, server, or AI provider. Mitigation: HTTPS, trusted services, authentication for privileged features, and verified backend connections.",
        "url": "threat-model.html"
      },
      {
        "heading": "Tampering",
        "text": "Threat: An attacker changes website files, Jovens AI responses, or stored settings. Mitigation: Secure hosting, MFA, restricted permissions, Git/version control, backups, and input validation.",
        "url": "threat-model.html"
      },
      {
        "heading": "Repudiation",
        "text": "Threat: A malicious user performs an action and later denies it. Mitigation: If a backend is added, log important security-relevant events without collecting unnecessary personal data.",
        "url": "threat-model.html"
      },
      {
        "heading": "Denial of Service",
        "text": "Threat: Excessive chatbot/API requests make services slow or unavailable. Mitigation: Rate limits, message-size limits, quotas, caching, and hosting protections.",
        "url": "threat-model.html"
      },
      {
        "heading": "Elevation of Privilege",
        "text": "Threat: A normal visitor reaches administrative or backend actions they should not control. Mitigation: Server-side authorization, least privilege, allow-listed commands, and no arbitrary code execution.",
        "url": "threat-model.html"
      },
      {
        "heading": "Website-Specific Threats",
        "text": "These threats are the most relevant to my current site and its planned AI features.",
        "url": "threat-model.html"
      }
    ]
  },
  "a3": {
    "title": "Assignment 3 — Secure architecture",
    "url": "secure-architecture.html",
    "summary": "The design separates frontend, web server, application layer and database; it describes authentication, authorization, encryption, session handling and input validation.",
    "sections": [
      {
        "heading": "Proposed Secure Architecture",
        "text": "The current portfolio is mostly a static HTML/CSS/JavaScript site. The design below shows how I would securely add a backend, database, accounts, and AI features.",
        "url": "secure-architecture.html"
      },
      {
        "heading": "Architecture Components",
        "text": "Each component has a specific job and a security control built around it. The pages visitors interact with. HTML, CSS, and JavaScript display my portfolio and Jovens AI interface. User input is treated as untrusted. Netlify can host the site and deliver pages over HTTPS. HTTPS protects information while it travels between the visitor and the site. Serverless functions or a backend API would handle sensitive logic, AI requests, validation, and database access instead of putting secrets in browser code. A future database would store only information the application actually needs. The database would not be directly accessible from the browser. If accounts are added, users would sign in through a trusted authentication provider with secure password handling and optional MFA. After login, the server would check what each user is allowed to do. Normal visitors would never receive administrator permissions. HTTPS/TLS protects data in transit. Sensitive database information and secrets should also be encrypted or securely stored at rest. Sessions would use secure, HttpOnly, SameSite cookies with expiration. Sessions would be invalidated when users sign out. Text, voice-transcribed input, commands, and API parameters should be checked before processing. Output should be escaped to reduce XSS risk.",
        "url": "secure-architecture.html"
      }
    ]
  },
  "a4": {
    "title": "Foundations — Authentication and phishing ML",
    "url": "phishing-ml-project.html",
    "summary": "The portfolio includes a browser-local authentication/authorization demonstration and a Kaggle phishing URL machine-learning project with preprocessing, EDA and model evaluation. The exact Assignment 4 mapping is not explicitly documented; consult the course instructions.",
    "sections": [
      {
        "heading": "Can machine learning detect phishing URLs?",
        "text": "The main research question is whether structural and lexical URL features can be used to accurately distinguish phishing URLs from legitimate URLs. Phishing websites try to trick users into giving away usernames, passwords, financial information, or other sensitive data. Automatic URL screening can help identify suspicious links before a user visits them.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "Can machine learning detect phishing URLs?",
        "text": "The main research question is whether structural and lexical URL features can be used to accurately distinguish phishing URLs from legitimate URLs.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "Why phishing matters",
        "text": "Phishing websites try to trick users into giving away usernames, passwords, financial information, or other sensitive data. Automatic URL screening can help identify suspicious links before a user visits them.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "Project Proposal",
        "text": "Machine Learning for Phishing URL Detection Phishing URLs Dataset with Extracted Features . The Kaggle dataset contains 160,064 URLs with features that describe parts of each URL, including URL length, number of dots, HTTPS use, IP address usage, suspicious words, digits, special characters, subdirectories, and entropy. The target variable is label , where 1 represents phishing and 0 represents legitimate. Phishing websites are designed to trick users into visiting fake or malicious websites and giving away sensitive information such as usernames, passwords, or financial information. This project focuses on detecting phishing URLs by using machine learning to analyze patterns and characteristics found in the URL. Can machine learning models accurately identify phishing URLs based on structural and lexical features found in the URL? The project begins with exploratory data analysis to understand the dataset, check for missing values, duplicates, class imbalance, and important feature patterns. The data is then preprocessed by filling missing values, encoding the tld column, scaling numerical features, removing the raw URL column from the model input, using a stratified 80/20 train/test split, and applying class weighting to help with the large class imbalance. Two machine learning models are trained and compared: Logistic Regression and Random Forest . The models are evaluated u",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "Dataset Selection",
        "text": "I selected the Phishing URLs Dataset with Extracted Features from Kaggle. The dataset contains 160,064 URLs and 13 columns . The target column is label , where 1 represents phishing and 0 represents legitimate URLs. Dataset source: Open the Kaggle dataset ↗",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "Security Problem",
        "text": "The security problem I am focusing on is phishing websites. Phishing sites are designed to look trustworthy so users will enter sensitive information. This project tests whether machine learning can help identify phishing URLs by looking at characteristics such as length, digits, dots, subdirectories, special characters, and entropy.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "Data Exploration",
        "text": "I explored the dataset before training any models so I could understand its quality, balance, and feature patterns. Only the tld column has missing values: 821 . Phishing URLs in this dataset tend to be longer and contain more dots, subdirectories, digits, and entropy than legitimate URLs. The biggest issue is the extreme class imbalance, so accuracy alone would not be enough to judge the models.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "Data Preprocessing",
        "text": "Before training the machine learning models, the dataset was prepared so the data could be used correctly and consistently. The dataset contains 821 missing values in the tld column. Instead of deleting those rows, the missing values were replaced with Unknown . This keeps the records in the dataset while still giving the model a valid category to work with. The dataset was checked for duplicate rows. Since no duplicates were found, no rows needed to be removed. The tld column contains text values such as .com , .org , .net , and .xyz . Machine learning models cannot directly use text categories, so the tld column was converted into numerical form using one-hot encoding . This allows the model to use the top-level domain as a feature without treating one domain as being numerically higher or lower than another. Some numerical features have very different ranges. For example, url_length can have much larger values, has_https is only 0 or 1, and entropy is usually a smaller decimal value. For Logistic Regression, the numerical features were standardized so they are on a more comparable scale. This helps prevent features with larger numeric ranges from having too much influence. Random Forest does not require scaling, but preprocessing was kept consistent through a pipeline. The raw url column was removed from the machine learning input because the dataset already contains extract",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "1. Handling Missing Values",
        "text": "The dataset contains 821 missing values in the tld column. Instead of deleting those rows, the missing values were replaced with Unknown . This keeps the records in the dataset while still giving the model a valid category to work with.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "2. Removing Duplicates",
        "text": "The dataset was checked for duplicate rows. Since no duplicates were found, no rows needed to be removed.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "3. Encoding Categorical Variables",
        "text": "The tld column contains text values such as .com , .org , .net , and .xyz . Machine learning models cannot directly use text categories, so the tld column was converted into numerical form using one-hot encoding . This allows the model to use the top-level domain as a feature without treating one domain as being numerically higher or lower than another.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "4. Feature Scaling",
        "text": "Some numerical features have very different ranges. For example, url_length can have much larger values, has_https is only 0 or 1, and entropy is usually a smaller decimal value. For Logistic Regression, the numerical features were standardized so they are on a more comparable scale. This helps prevent features with larger numeric ranges from having too much influence. Random Forest does not require scaling, but preprocessing was kept consistent through a pipeline.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "5. Feature Selection",
        "text": "The raw url column was removed from the machine learning input because the dataset already contains extracted URL features. The features used include url_length , num_dots , has_https , has_ip , num_subdirs , num_params , suspicious_words , tld , special_char_count , digits_count , and entropy . The target variable is label , where 1 = phishing and 0 = legitimate .",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "6. Handling Imbalanced Classes",
        "text": "To reduce the effect of this imbalance, a stratified train/test split was used and the machine learning models used class_weight=\"balanced\" . This helps give more importance to the much smaller legitimate class.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "7. Train/Test Split",
        "text": "The dataset was divided into 80% training data and 20% testing data . A stratified split was used so the phishing-to-legitimate ratio stayed similar in both the training and testing sets. This allows the models to train on most of the data while still being evaluated on unseen examples.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "Machine-Learning Methods",
        "text": "A simple classification model that estimates the probability of a URL belonging to the phishing class. I used class weighting and standardized numeric features. An ensemble of decision trees that can capture more complex, nonlinear relationships between URL features. I trained 100 trees with balanced class weighting.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "Logistic Regression",
        "text": "A simple classification model that estimates the probability of a URL belonging to the phishing class. I used class weighting and standardized numeric features.",
        "url": "phishing-ml-project.html"
      },
      {
        "heading": "Random Forest",
        "text": "An ensemble of decision trees that can capture more complex, nonlinear relationships between URL features. I trained 100 trees with balanced class weighting.",
        "url": "phishing-ml-project.html"
      }
    ]
  },
  "a5": {
    "title": "Assignment 5 — SQL injection",
    "url": "sql-injection-lab.html",
    "summary": "The safe lab compares vulnerable string-built queries with parameterized queries, demonstrating why separating data from SQL instructions protects applications.",
    "sections": [
      {
        "heading": "Security Controls Used in This Lab",
        "text": "The lab focuses on the four areas required by the assignment. Check format, length, and allowed characters before input reaches database logic. Keep SQL commands separate from user-supplied values by binding data as parameters. Prepare the SQL structure first, then safely supply values without rebuilding the command string. Use a protected backend, least-privilege database accounts, encrypted connections, and no credentials in browser code.",
        "url": "sql-injection-lab.html"
      },
      {
        "heading": "Input Validation",
        "text": "Check format, length, and allowed characters before input reaches database logic.",
        "url": "sql-injection-lab.html"
      },
      {
        "heading": "Parameterized Queries",
        "text": "Keep SQL commands separate from user-supplied values by binding data as parameters.",
        "url": "sql-injection-lab.html"
      },
      {
        "heading": "Prepared Statements",
        "text": "Prepare the SQL structure first, then safely supply values without rebuilding the command string.",
        "url": "sql-injection-lab.html"
      },
      {
        "heading": "Secure Database Access",
        "text": "Use a protected backend, least-privilege database accounts, encrypted connections, and no credentials in browser code.",
        "url": "sql-injection-lab.html"
      },
      {
        "heading": "Vulnerable vs. Secure Implementation",
        "text": "Type a sample username or use a preset. This simulator only displays how each design would treat the input; it does not execute SQL or connect to a real database. The application directly joins the user's text into the SQL command. That allows special SQL characters to change the structure of the statement. The SQL structure stays fixed. User input is validated and then supplied separately as a bound parameter.",
        "url": "sql-injection-lab.html"
      },
      {
        "heading": "⚠️ Vulnerable Implementation",
        "text": "The application directly joins the user's text into the SQL command. That allows special SQL characters to change the structure of the statement.",
        "url": "sql-injection-lab.html"
      },
      {
        "heading": "🛡️ Secure Implementation",
        "text": "The SQL structure stays fixed. User input is validated and then supplied separately as a bound parameter.",
        "url": "sql-injection-lab.html"
      },
      {
        "heading": "Prepared Statement Example",
        "text": "A secure server-side implementation uses a placeholder instead of concatenating the username into the SQL string: Why this is safer: the database receives the SQL command and the username as separate values. The username is treated as data instead of being interpreted as part of the SQL command.",
        "url": "sql-injection-lab.html"
      }
    ]
  },
  "a6": {
    "title": "Assignment 6 — XSS and AI research",
    "url": "assignment6.html",
    "summary": "The page demonstrates safe versus unsafe rendering of user input and discusses output encoding, baseline phishing classifiers, improved methods and experimental design.",
    "sections": [
      {
        "heading": "Cross-Site Scripting (XSS) Security Lab",
        "text": "This lab examines how untrusted user input can affect a web application and how validation, output encoding, and secure handling of user-generated content reduce XSS risk. The demo is intentionally safe: it never executes submitted HTML or JavaScript. Check whether input matches the expected format and reject content that does not belong in the field. Convert special HTML characters into display-safe text before showing user-generated content. Render untrusted content as text instead of inserting it as executable HTML. Unsafe code may insert a user's string directly into an HTML template. If the browser interprets that string as markup, attacker-controlled content can change the page or run script. The secure example validates the field and renders the submitted value with text-safe handling. Special characters remain visible text instead of becoming active HTML.",
        "url": "assignment6.html"
      },
      {
        "heading": "Input Validation",
        "text": "Check whether input matches the expected format and reject content that does not belong in the field.",
        "url": "assignment6.html"
      },
      {
        "heading": "Output Encoding",
        "text": "Convert special HTML characters into display-safe text before showing user-generated content.",
        "url": "assignment6.html"
      },
      {
        "heading": "Secure User Content",
        "text": "Render untrusted content as text instead of inserting it as executable HTML.",
        "url": "assignment6.html"
      },
      {
        "heading": "⚠️ Vulnerable Concept",
        "text": "Unsafe code may insert a user's string directly into an HTML template. If the browser interprets that string as markup, attacker-controlled content can change the page or run script.",
        "url": "assignment6.html"
      },
      {
        "heading": "🛡️ Secure Implementation",
        "text": "The secure example validates the field and renders the submitted value with text-safe handling. Special characters remain visible text instead of becoming active HTML.",
        "url": "assignment6.html"
      },
      {
        "heading": "Define the Research Problem",
        "text": "Machine learning for phishing URL detection. Phishing URLs can imitate legitimate sites and expose users to credential theft or financial loss. A detector must identify malicious links without incorrectly blocking too many safe websites. Can an expanded engineered feature set and class balancing improve a simple Logistic Regression baseline for phishing URL detection, and how does a balanced Random Forest compare under the same test split? Phishing URLs Dataset with Extracted Features ↗ 160,064 records and 13 columns. Measure whether a stronger feature representation and imbalance-aware training reduce security errors, especially false positives on legitimate URLs, while maintaining high phishing recall.",
        "url": "assignment6.html"
      },
      {
        "heading": "Match the Problem to a Research Method",
        "text": "The dataset is structured tabular data made from engineered URL features, so traditional classification methods are a strong fit. They train efficiently, are easy to compare, and make it possible to study the effect of feature selection and class balancing. It provides an interpretable baseline and shows how far a simple linear classifier can go using a small set of URL features. It can model nonlinear relationships and interactions between URL characteristics while still providing feature-importance information.",
        "url": "assignment6.html"
      },
      {
        "heading": "Traditional Machine Learning",
        "text": "The dataset is structured tabular data made from engineered URL features, so traditional classification methods are a strong fit. They train efficiently, are easy to compare, and make it possible to study the effect of feature selection and class balancing.",
        "url": "assignment6.html"
      },
      {
        "heading": "Why Logistic Regression?",
        "text": "It provides an interpretable baseline and shows how far a simple linear classifier can go using a small set of URL features.",
        "url": "assignment6.html"
      },
      {
        "heading": "Why Random Forest?",
        "text": "It can model nonlinear relationships and interactions between URL characteristics while still providing feature-importance information.",
        "url": "assignment6.html"
      },
      {
        "heading": "Establish a Baseline Model",
        "text": "The baseline is a standard Logistic Regression model trained on only three simple features: url_length , num_dots , and entropy . No class weighting is applied. This creates a clear starting point before adding more features and imbalance handling.",
        "url": "assignment6.html"
      },
      {
        "heading": "Proposed Research Improvement",
        "text": "The baseline uses only three features and does not account for the large class imbalance, causing many legitimate URLs to be flagged as phishing. Expand the feature set, one-hot encode TLD, standardize numeric inputs for Logistic Regression, and use class_weight=\"balanced\" . A balanced Random Forest is also tested as a nonlinear comparison. More URL signals give the models additional evidence, while class weighting increases the importance of the rare legitimate class during training. Every model uses the same stratified 80/20 split and the same test records. Accuracy, precision, recall, F1, ROC-AUC, PR-AUC, false-positive rate, and false-negative rate are compared.",
        "url": "assignment6.html"
      },
      {
        "heading": "Experimental Design",
        "text": "160,064 phishing/legitimate URL records from Kaggle. Missing TLD values are labeled Unknown . Stratified 80% training / 20% testing with random_state=42 . The same split is reused for every model. Logistic Regression using URL length, dot count, and entropy with no class weighting. Balanced Logistic Regression and balanced Random Forest using the expanded engineered feature set and TLD. Accuracy, Precision, Recall, F1, ROC-AUC, PR-AUC, confusion matrix, False Positive Rate, and False Negative Rate. The test set is held out from training and is not used to tune the models. All approaches are evaluated on the same observations.",
        "url": "assignment6.html"
      },
      {
        "heading": "Dataset",
        "text": "160,064 phishing/legitimate URL records from Kaggle. Missing TLD values are labeled Unknown .",
        "url": "assignment6.html"
      },
      {
        "heading": "Split Strategy",
        "text": "Stratified 80% training / 20% testing with random_state=42 . The same split is reused for every model.",
        "url": "assignment6.html"
      },
      {
        "heading": "Baseline",
        "text": "Logistic Regression using URL length, dot count, and entropy with no class weighting.",
        "url": "assignment6.html"
      },
      {
        "heading": "Improved Methods",
        "text": "Balanced Logistic Regression and balanced Random Forest using the expanded engineered feature set and TLD.",
        "url": "assignment6.html"
      }
    ]
  },
  "a7": {
    "title": "Assignment 7 — DoS/DDoS",
    "url": "assignment7.html",
    "summary": "A public CIC-DDoS2019 traffic dataset is used to compare normal and attack traffic and discuss anomaly detection and website availability. No attack traffic is generated.",
    "sections": [
      {
        "heading": "DoS vs. DDoS",
        "text": "A Denial-of-Service attack attempts to make a service unavailable by overwhelming or exhausting resources from a single source or attack process. A Distributed Denial-of-Service attack uses many systems or traffic sources at the same time, making the malicious traffic harder to absorb or block with a single rule.",
        "url": "assignment7.html"
      },
      {
        "heading": "DoS Attack",
        "text": "A Denial-of-Service attack attempts to make a service unavailable by overwhelming or exhausting resources from a single source or attack process.",
        "url": "assignment7.html"
      },
      {
        "heading": "DDoS Attack",
        "text": "A Distributed Denial-of-Service attack uses many systems or traffic sources at the same time, making the malicious traffic harder to absorb or block with a single rule.",
        "url": "assignment7.html"
      },
      {
        "heading": "Problem, Objectives & Research Question",
        "text": "DoS and DDoS attacks can create traffic patterns that overwhelm a website or network service. The challenge is separating malicious high-volume behavior from legitimate network activity quickly enough to protect availability. Can data-driven methods help detect abnormal network traffic associated with DoS/DDoS attacks? Compare normal and DDoS network-flow characteristics. Identify traffic-volume and timing patterns that may indicate an attack. Explain how statistical analysis, anomaly detection, and machine learning can support attack detection. Connect detection to website-availability controls such as rate limiting, filtering, traffic scrubbing, caching, and scaling.",
        "url": "assignment7.html"
      },
      {
        "heading": "CIC-DDoS2019-15C",
        "text": "This project uses CIC-DDoS2019-15C , a public Hugging Face dataset derived from the Canadian Institute for Cybersecurity's CIC-DDoS2019 collection. The preprocessed version contains 600,000 records , with 50,000 samples per class across benign traffic and 11 DDoS attack classes. BENIGN, DrDoS_DNS, DrDoS_LDAP, DrDoS_MSSQL, DrDoS_NetBIOS, DrDoS_NTP, DrDoS_SNMP, DrDoS_SSDP, DrDoS_UDP, Syn, TFTP, and UDP-lag. Flow duration, flow packets per second, flow inter-arrival time, packet-length statistics, ACK flags, subflow packet/byte counts, forward-window size, active-data packets, and related flow measurements.",
        "url": "assignment7.html"
      },
      {
        "heading": "Labels",
        "text": "BENIGN, DrDoS_DNS, DrDoS_LDAP, DrDoS_MSSQL, DrDoS_NetBIOS, DrDoS_NTP, DrDoS_SNMP, DrDoS_SSDP, DrDoS_UDP, Syn, TFTP, and UDP-lag.",
        "url": "assignment7.html"
      },
      {
        "heading": "Relevant Features",
        "text": "Flow duration, flow packets per second, flow inter-arrival time, packet-length statistics, ACK flags, subflow packet/byte counts, forward-window size, active-data packets, and related flow measurements.",
        "url": "assignment7.html"
      },
      {
        "heading": "Answers to the Six Research Questions",
        "text": "Normal traffic tends to show more varied flow durations, packet sizes, protocols, and request rates because it represents ordinary user activity rather than repeated flooding behavior. In the representative benign sample used on this page, the median flow duration was about 20,840 µs . DDoS traffic can show repeated high-rate flows, unusually short inter-arrival times, repeated packet sizes, concentration on particular protocols or services, and sustained inbound traffic. The representative DrDoS_DNS sample had a median flow duration of only 1 µs . Attack traffic is designed to consume resources through volume or request intensity. In the small verified sample, median Flow Bytes/s was about 2.896 billion for DrDoS_DNS versus about 15,064 for the selected benign rows. This is an example of why rate-based features can be useful. Useful indicators can include flow packet rate, byte rate, flow duration, inter-arrival time, repeated packet-length patterns, inbound direction, TCP flag behavior, and unusually concentrated destination services. Abnormal behavior can be identified by learning a normal baseline and flagging large deviations. Statistical thresholds, rolling averages, z-scores, percentile rules, and anomaly-detection models can all identify flows that differ sharply from normal behavior. Yes. Statistical analysis can detect unusual traffic spikes, anomaly detection can fla",
        "url": "assignment7.html"
      },
      {
        "heading": "Normal Traffic",
        "text": "Normal traffic tends to show more varied flow durations, packet sizes, protocols, and request rates because it represents ordinary user activity rather than repeated flooding behavior. In the representative benign sample used on this page, the median flow duration was about 20,840 µs .",
        "url": "assignment7.html"
      },
      {
        "heading": "Attack Traffic",
        "text": "DDoS traffic can show repeated high-rate flows, unusually short inter-arrival times, repeated packet sizes, concentration on particular protocols or services, and sustained inbound traffic. The representative DrDoS_DNS sample had a median flow duration of only 1 µs .",
        "url": "assignment7.html"
      },
      {
        "heading": "Traffic Volume",
        "text": "Attack traffic is designed to consume resources through volume or request intensity. In the small verified sample, median Flow Bytes/s was about 2.896 billion for DrDoS_DNS versus about 15,064 for the selected benign rows. This is an example of why rate-based features can be useful.",
        "url": "assignment7.html"
      },
      {
        "heading": "Attack Patterns",
        "text": "Useful indicators can include flow packet rate, byte rate, flow duration, inter-arrival time, repeated packet-length patterns, inbound direction, TCP flag behavior, and unusually concentrated destination services.",
        "url": "assignment7.html"
      },
      {
        "heading": "Abnormal Behavior",
        "text": "Abnormal behavior can be identified by learning a normal baseline and flagging large deviations. Statistical thresholds, rolling averages, z-scores, percentile rules, and anomaly-detection models can all identify flows that differ sharply from normal behavior.",
        "url": "assignment7.html"
      },
      {
        "heading": "Detection Methods",
        "text": "Yes. Statistical analysis can detect unusual traffic spikes, anomaly detection can flag previously unseen patterns, and supervised machine-learning models can learn labeled differences between benign and DDoS traffic. Precision, recall, F1-score, false-positive rate, and confusion matrices are useful evaluation measures.",
        "url": "assignment7.html"
      },
      {
        "heading": "How Detection Helps Keep a Website Online",
        "text": "Reduce the number of requests a client or traffic source can make within a time window. Block or challenge traffic that matches known malicious patterns while allowing legitimate requests. Distribute traffic and absorb or scrub large attack volumes before they reach the origin server. Increase resilience by reducing origin work and adding capacity when legitimate demand rises. Detect sudden changes in packet rate, request rate, errors, latency, or bandwidth and notify defenders. Use detection results to trigger protective controls, preserve logs, and maintain service for legitimate users.",
        "url": "assignment7.html"
      },
      {
        "heading": "Limitations & Future Improvements",
        "text": "The CIC-DDoS2019 traffic was generated in a controlled testbed, so real production networks may contain more noise and different user behavior. The Hugging Face derivative is deliberately balanced by class, which is useful for experiments but does not reflect normal internet class frequencies. The visual sample on this page is intentionally small and is used only to illustrate feature differences. Future work could evaluate a full binary classifier on the 480k/120k train/test split, compare Logistic Regression, Random Forest, and anomaly detection, test on a second independent dataset, analyze feature importance, and measure detection latency and false-positive cost.",
        "url": "assignment7.html"
      },
      {
        "heading": "Limitations",
        "text": "The CIC-DDoS2019 traffic was generated in a controlled testbed, so real production networks may contain more noise and different user behavior. The Hugging Face derivative is deliberately balanced by class, which is useful for experiments but does not reflect normal internet class frequencies. The visual sample on this page is intentionally small and is used only to illustrate feature differences.",
        "url": "assignment7.html"
      },
      {
        "heading": "Future Improvements",
        "text": "Future work could evaluate a full binary classifier on the 480k/120k train/test split, compare Logistic Regression, Random Forest, and anomaly detection, test on a second independent dataset, analyze feature importance, and measure detection latency and false-positive cost.",
        "url": "assignment7.html"
      }
    ]
  },
  "a8": {
    "title": "Assignment 8 — Intrusion detection and AI controls",
    "url": "assignment8.html",
    "summary": "A simulated browser-local monitoring dashboard tracks failed logins, synthetic suspicious events and threat levels. The page also presents authorized voice/text website controls, music, training video and cybersecurity Q&A.",
    "sections": [
      {
        "heading": "Normal vs. Suspicious Website Activity",
        "text": "This dashboard combines the portfolio's browser-local login security log with safe synthetic IDS events. It does not inspect real network packets or collect a visitor's real IP address. The sample addresses use documentation-only ranges for demonstration.",
        "url": "assignment8.html#security-dashboard"
      },
      {
        "heading": "AI Website Control",
        "text": "Jovens AI is the digital assistant for this website. Users can type or speak naturally, and the assistant performs only approved actions inside the portfolio. Open Ask Jovens AI and use text or the microphone. The assistant can also speak its answers aloud. Changes the site background/theme and adjusts text size through natural-language commands. Opens portfolio sections and assignments when the user asks to go to a page. Starts or pauses the cybersecurity training video and controls the website music player through voice or text. Loads selected Spotify songs and provides a separate hands-free website music track for play, pause, stop, and volume commands. Opens the monitoring dashboard, reports the threat level, and can generate safe demonstration events. Answers security questions using the knowledge built from this portfolio's assignments. Restores the original appearance and resets the safe dashboard demonstration when requested.",
        "url": "assignment8.html#ai-control"
      },
      {
        "heading": "Appearance Control",
        "text": "Changes the site background/theme and adjusts text size through natural-language commands.",
        "url": "assignment8.html"
      },
      {
        "heading": "Website Navigation",
        "text": "Opens portfolio sections and assignments when the user asks to go to a page.",
        "url": "assignment8.html"
      },
      {
        "heading": "Media Control",
        "text": "Starts or pauses the cybersecurity training video and controls the website music player through voice or text.",
        "url": "assignment8.html"
      },
      {
        "heading": "Music Center",
        "text": "Loads selected Spotify songs and provides a separate hands-free website music track for play, pause, stop, and volume commands.",
        "url": "assignment8.html"
      },
      {
        "heading": "Security Dashboard",
        "text": "Opens the monitoring dashboard, reports the threat level, and can generate safe demonstration events.",
        "url": "assignment8.html"
      },
      {
        "heading": "Cybersecurity Q&A",
        "text": "Answers security questions using the knowledge built from this portfolio's assignments.",
        "url": "assignment8.html"
      },
      {
        "heading": "Reset Controls",
        "text": "Restores the original appearance and resets the safe dashboard demonstration when requested.",
        "url": "assignment8.html"
      },
      {
        "heading": "Jovens AI Music Center",
        "text": "Jovens AI can directly control the original website instrumental below with commands such as “Play music,” “Pause music,” “Stop music,” “Volume up,” and “Volume down.” The Spotify library lets Jovens AI load a specific requested song into the official Spotify player. Original instrumental demo track created for Assignment 8 voice-control testing. Jovens AI can load a requested Spotify song into this player. Playback inside Spotify is started with Spotify's own Play control.",
        "url": "assignment8.html#music-center"
      },
      {
        "heading": "Cybersecurity Training Video",
        "text": "This is the AI-generated “Cyber Siege” movie from Assignment 7. Jovens AI can start or pause it through a typed or spoken command on this page.",
        "url": "assignment8.html#training-video"
      },
      {
        "heading": "Computer Security Answers",
        "text": "These are the security topics Jovens AI is built to explain. The chatbot can answer these questions and handle follow-up questions in clear language. Phishing is a social-engineering attack that tries to trick someone into giving up passwords, payment information, or other sensitive data. Warning signs include an unusual sender address, urgent threats, unexpected attachments, requests for login information, spelling or grammar problems, and links whose real destination does not match the visible text. When unsure, do not use the message link; open the company's official website or contact the sender another way. Use a long, unique password for every account. A password manager can generate and store strong random passwords so the same password is not reused. Enable multi-factor authentication when it is available, because a stolen password alone will then be less useful to an attacker. A DoS attack tries to make a website or service unavailable by overwhelming it with traffic or requests from one main source. The goal is usually to consume resources so legitimate users cannot access the service. A DoS attack normally comes from one attacking source, while a DDoS attack uses many devices or systems at the same time. DDoS attacks are often harder to block because malicious traffic is distributed across many sources and can resemble legitimate traffic. Keep the operating system an",
        "url": "assignment8.html#security-assistant"
      }
    ]
  },
  "a9": {
    "title": "Assignment 9 — Research page / AI assistant requirement",
    "url": "assignment9.html",
    "summary": "The existing Assignment 9 page documents the historical Kaggle benchmark (160,064 URLs, ten baselines and CBSE). Your supplied Assignment 9 instructions also require natural-language website control, a chatbot or digital human and cybersecurity education; those features are demonstrated by Jovens AI and the AI Digital Person page. The archive does not separately identify Assignments 9.1 and 9.2.",
    "sections": [
      {
        "heading": "Evaluating Dataset Bias and Cross-Dataset Generalization in Phishing URL Detection Using a Class-Balanced Stacking Ensemble",
        "text": "Current six-page IEEE research paper: domain-grouped PhiUSIIL experiments, independent external evaluation, statistical comparisons and ablation analysis. The historical Assignment 9 experiments below are retained for context. If your browser does not display embedded PDFs, use the View or Download link above.",
        "url": "assignment9.html#research-paper-pdf"
      },
      {
        "heading": "What this study tests",
        "text": "The experiment extends my earlier phishing URL project from a two-model comparison into a research study with ten traditional classifiers, validation-based tuning, a proposed ensemble, computational timing, and a reduced-feature robustness test.",
        "url": "assignment9.html#research-question"
      },
      {
        "heading": "Research Summary",
        "text": "Phishing websites imitate legitimate services to steal credentials, financial information, and other sensitive data. This study evaluates whether structural and lexical URL features can support automated phishing detection. The public dataset contains 160,064 URLs , including 159,244 phishing and 820 legitimate samples. Ten traditional classifiers were evaluated using a stratified train/validation/test design, and a Class-Balanced Stacking Ensemble (CBSE) combining Logistic Regression, Random Forest, and LightGBM was tested as the proposed algorithm. Eight traditional models and CBSE classified every URL in the held-out test split correctly. Those perfect results are treated as a dataset warning rather than proof of real-world perfection . A feature audit found that num_subdirs alone perfectly separates the classes: every legitimate URL has 0 subdirectories while every phishing URL has at least 2. A harder five-feature test reduced this shortcut effect. In that test, CBSE achieved 99.62% accuracy, 100% precision, 99.61% recall, 99.81% F1, and 0% false-positive rate , while missing 123 phishing URLs. The findings show that URL features are useful but also demonstrate why cross-dataset validation is necessary.",
        "url": "assignment9.html#abstract"
      },
      {
        "heading": "Background, Problem & Contribution",
        "text": "Phishing attacks use deceptive messages, domains, and webpages to convince people to reveal sensitive information. Blacklists help with known threats, but newly created phishing URLs can appear before a reputation system has seen them. Machine learning can provide an additional defense by learning structural patterns such as URL length, dot count, subdirectories, digit count, suspicious words, and entropy. The main research challenge is that strong performance on one dataset may not transfer to another. Class imbalance, source-specific patterns, and overly powerful features can make a model appear more accurate than it would be against new phishing campaigns. This project therefore contributes a broad 10-model comparison, a class-balanced stacking algorithm, false-positive analysis, computational timing, feature-separability testing, and a reduced-feature robustness experiment.",
        "url": "assignment9.html#introduction"
      },
      {
        "heading": "What Recent Research Shows",
        "text": "Rashid et al. (2024) showed that phishing URL models can perform well on a split from the same dataset yet struggle when moved to another distribution. This directly supports the caution used in this project. A 2025 IEEE Access study compared ten ML models and reported CatBoost at 99.45% accuracy with the complete feature set. URL length and subdomain count were among the consistently important features. Barik, Misra, and Mohan (2025) investigated optimized deep-learning methods for web phishing detection, showing why advanced AI approaches remain relevant when feature-based models have limitations. A 2025 IEEE Access systematic review notes that lexical URL features remain popular because they are efficient, while dataset limitations, evolving attacks, feature robustness, and explainability remain open problems. A 2025 IEEE conference study reported Random Forest at 97.01% accuracy and a weighted ensemble at 96.81%. The ensemble did not win raw accuracy, but it provided a robustness-oriented comparison similar to the tradeoff examined here. A 2026 IEEE Access XGBoost study found a large gap between same-dataset and cross-dataset performance, reinforcing that stable features and independent evaluation matter more than a single high test score.",
        "url": "assignment9.html#related-work"
      },
      {
        "heading": "Cross-dataset generalization",
        "text": "Rashid et al. (2024) showed that phishing URL models can perform well on a split from the same dataset yet struggle when moved to another distribution. This directly supports the caution used in this project.",
        "url": "assignment9.html"
      },
      {
        "heading": "Ten-model feature comparison",
        "text": "A 2025 IEEE Access study compared ten ML models and reported CatBoost at 99.45% accuracy with the complete feature set. URL length and subdomain count were among the consistently important features.",
        "url": "assignment9.html"
      },
      {
        "heading": "Deep-learning direction",
        "text": "Barik, Misra, and Mohan (2025) investigated optimized deep-learning methods for web phishing detection, showing why advanced AI approaches remain relevant when feature-based models have limitations.",
        "url": "assignment9.html"
      },
      {
        "heading": "Feature-engineering limitations",
        "text": "A 2025 IEEE Access systematic review notes that lexical URL features remain popular because they are efficient, while dataset limitations, evolving attacks, feature robustness, and explainability remain open problems.",
        "url": "assignment9.html"
      },
      {
        "heading": "Weighted ensemble research",
        "text": "A 2025 IEEE conference study reported Random Forest at 97.01% accuracy and a weighted ensemble at 96.81%. The ensemble did not win raw accuracy, but it provided a robustness-oriented comparison similar to the tradeoff examined here.",
        "url": "assignment9.html"
      },
      {
        "heading": "Feature stability across datasets",
        "text": "A 2026 IEEE Access XGBoost study found a large gap between same-dataset and cross-dataset performance, reinforcing that stable features and independent evaluation matter more than a single high test score.",
        "url": "assignment9.html"
      },
      {
        "heading": "Class-Balanced Stacking Ensemble (CBSE)",
        "text": "CBSE combines three different model families: Logistic Regression for linear patterns, Random Forest for bagged nonlinear decision rules, and LightGBM for boosted nonlinear interactions. A class-balanced Logistic Regression meta-classifier learns how to combine their out-of-fold probabilities.",
        "url": "assignment9.html#algorithm"
      },
      {
        "heading": "Dataset, Preprocessing & Fair Evaluation",
        "text": "Phishing URLs Dataset with Extracted Features from Kaggle. Target: 1 = phishing , 0 = legitimate . Logistic Regression, Decision Tree, Random Forest, Linear SVM, Gaussian Naive Bayes, Extra Trees, XGBoost, LightGBM, CatBoost, and LDA. Accuracy, balanced accuracy, precision, recall, F1-score, ROC-AUC, PR-AUC, false-positive rate, confusion matrix, and training time.",
        "url": "assignment9.html#experiment"
      },
      {
        "heading": "Full-Feature Model Comparison",
        "text": "Training time is wall-clock time from the experiment environment and should be used only as a relative comparison. Absolute values will vary by computer.",
        "url": "assignment9.html#results"
      },
      {
        "heading": "Testing the Dataset, Not Just the Models",
        "text": "Removing only num_subdirs was not enough: several models remained perfect. A harder test therefore retained only five broadly lexical features: URL length, number of dots, special-character count, digit count, and entropy.",
        "url": "assignment9.html#robustness"
      },
      {
        "heading": "What the Results Mean",
        "text": "There is no unique predictive winner because eight baselines tie at 100%. If training time is used only as an efficiency tiebreaker, Decision Tree was the fastest perfect-scoring traditional model in this run. Gaussian Naive Bayes produced 5 false positives. LDA produced 30 false positives and 9 false negatives. Their stronger distributional assumptions and numeric-only representation were less suited to the complete feature set. No. CBSE matched the strongest baseline at 100% but could not improve a zero-error result. Reporting that tie is more accurate than claiming an improvement that did not occur. In the five-feature robustness test, CBSE had 0 false positives and 99.81% F1. Random Forest and LightGBM had slightly higher F1 but introduced false positives. Stacking is slower because multiple models and folds must be trained. It is only justified if the robustness or false-alarm tradeoff is valuable enough to offset the additional complexity. The test data comes from the same dataset and collection process as the training data. Independent cross-dataset validation is still required before making deployment claims.",
        "url": "assignment9.html#discussion"
      },
      {
        "heading": "Strongest baseline",
        "text": "There is no unique predictive winner because eight baselines tie at 100%. If training time is used only as an efficiency tiebreaker, Decision Tree was the fastest perfect-scoring traditional model in this run.",
        "url": "assignment9.html"
      },
      {
        "heading": "Why some models were worse",
        "text": "Gaussian Naive Bayes produced 5 false positives. LDA produced 30 false positives and 9 false negatives. Their stronger distributional assumptions and numeric-only representation were less suited to the complete feature set.",
        "url": "assignment9.html"
      }
    ]
  },
  "a91": {
    "title": "Assignment 9.1 / numbering unconfirmed",
    "url": "digital-person.html",
    "summary": "The exact 9.1 assignment text is not available in this archive. The supplied Assignment 9 instructions require authorized natural-language controls and a virtual assistant; the digital-person page demonstrates the assistant. I cannot confirm which subsection is numbered 9.1.",
    "sections": [
      {
        "heading": "Talk with Jovens AI",
        "text": "Hi! I’m Jovens AI. You can ask me about Jovens, his projects, coursework, technology interests, or tell me which page you want to open.",
        "url": "digital-person.html"
      },
      {
        "heading": "Upload → Generate → Talk",
        "text": "This keeps the full assignment workflow while Jovens AI remains available immediately. Upload a photo to create a new avatar, or use Jovens AI above right now.",
        "url": "digital-person.html"
      }
    ]
  },
  "a92": {
    "title": "Assignment 9.2 / numbering unconfirmed",
    "url": "assignment8.html#security-assistant",
    "summary": "The exact 9.2 assignment text is not available in this archive. The supplied Assignment 9 instructions require assignment-grounded cybersecurity education and follow-up questions. This security assistant demonstrates that functionality; the precise course numbering needs confirmation.",
    "sections": [
      {
        "heading": "Normal vs. Suspicious Website Activity",
        "text": "This dashboard combines the portfolio's browser-local login security log with safe synthetic IDS events. It does not inspect real network packets or collect a visitor's real IP address. The sample addresses use documentation-only ranges for demonstration.",
        "url": "assignment8.html#security-dashboard"
      },
      {
        "heading": "AI Website Control",
        "text": "Jovens AI is the digital assistant for this website. Users can type or speak naturally, and the assistant performs only approved actions inside the portfolio. Open Ask Jovens AI and use text or the microphone. The assistant can also speak its answers aloud. Changes the site background/theme and adjusts text size through natural-language commands. Opens portfolio sections and assignments when the user asks to go to a page. Starts or pauses the cybersecurity training video and controls the website music player through voice or text. Loads selected Spotify songs and provides a separate hands-free website music track for play, pause, stop, and volume commands. Opens the monitoring dashboard, reports the threat level, and can generate safe demonstration events. Answers security questions using the knowledge built from this portfolio's assignments. Restores the original appearance and resets the safe dashboard demonstration when requested.",
        "url": "assignment8.html#ai-control"
      },
      {
        "heading": "Appearance Control",
        "text": "Changes the site background/theme and adjusts text size through natural-language commands.",
        "url": "assignment8.html"
      },
      {
        "heading": "Website Navigation",
        "text": "Opens portfolio sections and assignments when the user asks to go to a page.",
        "url": "assignment8.html"
      },
      {
        "heading": "Media Control",
        "text": "Starts or pauses the cybersecurity training video and controls the website music player through voice or text.",
        "url": "assignment8.html"
      },
      {
        "heading": "Music Center",
        "text": "Loads selected Spotify songs and provides a separate hands-free website music track for play, pause, stop, and volume commands.",
        "url": "assignment8.html"
      },
      {
        "heading": "Security Dashboard",
        "text": "Opens the monitoring dashboard, reports the threat level, and can generate safe demonstration events.",
        "url": "assignment8.html"
      },
      {
        "heading": "Cybersecurity Q&A",
        "text": "Answers security questions using the knowledge built from this portfolio's assignments.",
        "url": "assignment8.html"
      },
      {
        "heading": "Reset Controls",
        "text": "Restores the original appearance and resets the safe dashboard demonstration when requested.",
        "url": "assignment8.html"
      },
      {
        "heading": "Jovens AI Music Center",
        "text": "Jovens AI can directly control the original website instrumental below with commands such as “Play music,” “Pause music,” “Stop music,” “Volume up,” and “Volume down.” The Spotify library lets Jovens AI load a specific requested song into the official Spotify player. Original instrumental demo track created for Assignment 8 voice-control testing. Jovens AI can load a requested Spotify song into this player. Playback inside Spotify is started with Spotify's own Play control.",
        "url": "assignment8.html#music-center"
      },
      {
        "heading": "Cybersecurity Training Video",
        "text": "This is the AI-generated “Cyber Siege” movie from Assignment 7. Jovens AI can start or pause it through a typed or spoken command on this page.",
        "url": "assignment8.html#training-video"
      },
      {
        "heading": "Computer Security Answers",
        "text": "These are the security topics Jovens AI is built to explain. The chatbot can answer these questions and handle follow-up questions in clear language. Phishing is a social-engineering attack that tries to trick someone into giving up passwords, payment information, or other sensitive data. Warning signs include an unusual sender address, urgent threats, unexpected attachments, requests for login information, spelling or grammar problems, and links whose real destination does not match the visible text. When unsure, do not use the message link; open the company's official website or contact the sender another way. Use a long, unique password for every account. A password manager can generate and store strong random passwords so the same password is not reused. Enable multi-factor authentication when it is available, because a stolen password alone will then be less useful to an attacker. A DoS attack tries to make a website or service unavailable by overwhelming it with traffic or requests from one main source. The goal is usually to consume resources so legitimate users cannot access the service. A DoS attack normally comes from one attacking source, while a DDoS attack uses many devices or systems at the same time. DDoS attacks are often harder to block because malicious traffic is distributed across many sources and can resemble legitimate traffic. Keep the operating system an",
        "url": "assignment8.html#security-assistant"
      }
    ]
  },
  "a10": {
    "title": "Assignment 10 — Historical evaluation",
    "url": "assignment10.html",
    "summary": "The interactive dashboard compares ten baseline models and CBSE on the original Kaggle dataset. Eight baselines tie CBSE at 100% full-feature test scores; the five-feature CBSE has 99.8069% balanced accuracy. These are historical within-dataset results, not evidence of generalization.",
    "sections": [
      {
        "heading": "Explore model performance",
        "text": "Binary classification, phishing = 1. Training/validation/test split: 64/16/20. CBSE refits on the combined development set after validation selection. The full-feature ranking excludes the reduced-feature CBSE, which uses a different feature set. All bars use a 0–100% scale. Scores shown as percentages; AP = average precision. The reduced-feature CBSE row is a separate robustness experiment.",
        "url": "assignment10.html#explore"
      },
      {
        "heading": "Scientific visualizations",
        "text": "Curves are calculated from actual held-out scores in the reproduced experiment. The static ROC/PR charts show representative models for readability; the downloadable curve CSV includes every model.",
        "url": "assignment10.html#figures"
      },
      {
        "heading": "Training and testing analysis",
        "text": "Eight full-feature baselines tie with CBSE on the test set. GNB balanced accuracy falls from 99.90% in training to 98.48% on test, a modest gap. LDA is lower on both training (91.87%) and test (90.84%), suggesting model or feature representation limitations. Most models show no substantial within-dataset gap, but the perfect separation by subdirectory count means this is not evidence of real-world generalization. The validation grid is flat at 100% balanced accuracy; it cannot identify a superior predictive configuration. No learning-curve or independent cross-dataset evaluation is claimed.",
        "url": "assignment10.html#generalization"
      },
      {
        "heading": "Interpretation and research findings",
        "text": "There is no unique winner on full features: CBSE matches eight traditional models. In the five-feature comparison, RF has the highest accuracy and F1, while CBSE has the highest balanced accuracy. Reduced CBSE detects 31,726 phishing URLs, misses 123, and produces zero false positives. RF and LightGBM miss fewer phishing URLs but create false alarms. Only 164 legitimate samples appear in test. Phishing prevalence is 99.49%, so positive-class average precision and ordinary accuracy can hide poor legitimate-class recognition. Balanced accuracy and FPR clarify the trade-off. Use independent datasets, temporal splits and repeated evaluation. Current performance is dataset-specific. The proposed method does not outperform the strongest full-feature baseline.",
        "url": "assignment10.html#discussion"
      },
      {
        "heading": "Best model?",
        "text": "There is no unique winner on full features: CBSE matches eight traditional models. In the five-feature comparison, RF has the highest accuracy and F1, while CBSE has the highest balanced accuracy.",
        "url": "assignment10.html"
      },
      {
        "heading": "Precision–recall trade-off",
        "text": "Reduced CBSE detects 31,726 phishing URLs, misses 123, and produces zero false positives. RF and LightGBM miss fewer phishing URLs but create false alarms.",
        "url": "assignment10.html"
      },
      {
        "heading": "Imbalance and error analysis",
        "text": "Only 164 legitimate samples appear in test. Phishing prevalence is 99.49%, so positive-class average precision and ordinary accuracy can hide poor legitimate-class recognition. Balanced accuracy and FPR clarify the trade-off.",
        "url": "assignment10.html"
      },
      {
        "heading": "Limitations and next steps",
        "text": "Use independent datasets, temporal splits and repeated evaluation. Current performance is dataset-specific. The proposed method does not outperform the strongest full-feature baseline.",
        "url": "assignment10.html"
      },
      {
        "heading": "Research paper and reproducibility",
        "text": "The linked PDF is the current Assignment 11 paper. The remaining downloads document the earlier Assignment 10 experiments.",
        "url": "assignment10.html#downloads"
      }
    ]
  },
  "a11": {
    "title": "Assignment 11 — Final research paper",
    "url": "assignment11.html",
    "summary": "The six-page IEEE-style study compares ten baselines and CBSE on 234,687 cleaned PhiUSIIL URLs and 75,029 domain-disjoint external URLs. CBSE reaches 81.55% internal and 40.46% external balanced accuracy, with 98.95% external false-positive rate under inferred external labels. No meaningful stacking advantage over LightGBM was established.",
    "sections": [
      {
        "heading": "Evaluating Dataset Bias and Cross-Dataset Generalization in Phishing URL Detection Using a Class-Balanced Stacking Ensemble",
        "text": "Jovens Vilbrun • Kean University • December 2026 This study examines whether class-balanced stacking provides an advantage over strong individual classifiers, and whether internally measured performance transfers to independently sourced URL data. If your browser cannot display embedded PDFs, use the view or download link above.",
        "url": "assignment11.html#paper"
      },
      {
        "heading": "Dataset audit and evaluation cohorts",
        "text": "The Kaggle benchmark contains only 820 legitimate URLs, and 82.17% of test URLs share a registered domain with development data. Subdirectory count, missing TLD and scheme presence each attain 100% balanced accuracy in single-feature audit tests. These are dataset-specific associations, not universal phishing rules. The Kaggle cohort is used only for auditing. The PhiUSIIL dataset supports training, validation and internal testing. The Wangchuk external cohort excludes all shared primary registered domains. Its label mapping is inferred and supported by agreement in 4,075 of 4,078 overlapping normalized records; the numeric labels still require independent confirmation.",
        "url": "assignment11.html#datasets"
      },
      {
        "heading": "Proposed algorithm and evaluation protocol",
        "text": "The Class-Balanced Stacking Ensemble (CBSE) uses inverse-frequency sample weights and three-fold domain-grouped out-of-fold base predictions. All baselines share the same training observations and feature representation.",
        "url": "assignment11.html#method"
      },
      {
        "heading": "Internal and external model comparison",
        "text": "Mean measured results over seeds 43–45. Internal and external balanced accuracy, false-positive rate, phishing recall, ROC-AUC, legitimate average precision and MCC are reported for all eleven models. External values use the same fixed cohort. Scroll horizontally to see both evaluation cohorts. The downloadable CSVs include additional metrics, thresholds and standard deviations. CBSE: 83.62% accuracy, 81.55% balanced accuracy, 67.63% phishing recall and 4.54% false-positive rate. LightGBM also reaches 81.55% balanced accuracy. CBSE: 24.10% accuracy, 40.46% balanced accuracy, 79.87% phishing recall and 98.95% false-positive rate under the inferred label mapping. LightGBM reaches 40.48% balanced accuracy. CBSE achieves 61.71% phishing recall at 0.97% internal FPR; the same validation-selected threshold yields 73.13% recall at 98.69% external FPR. Similar internal scores do not establish an ensemble advantage. The external failure highlights the importance of dataset diversity and independent validation.",
        "url": "assignment11.html#results"
      },
      {
        "heading": "Internal evaluation",
        "text": "CBSE: 83.62% accuracy, 81.55% balanced accuracy, 67.63% phishing recall and 4.54% false-positive rate. LightGBM also reaches 81.55% balanced accuracy.",
        "url": "assignment11.html"
      },
      {
        "heading": "External evaluation",
        "text": "CBSE: 24.10% accuracy, 40.46% balanced accuracy, 79.87% phishing recall and 98.95% false-positive rate under the inferred label mapping. LightGBM reaches 40.48% balanced accuracy.",
        "url": "assignment11.html"
      },
      {
        "heading": "Low-FPR operating point",
        "text": "CBSE achieves 61.71% phishing recall at 0.97% internal FPR; the same validation-selected threshold yields 73.13% recall at 98.69% external FPR.",
        "url": "assignment11.html"
      },
      {
        "heading": "Interpretation",
        "text": "Similar internal scores do not establish an ensemble advantage. The external failure highlights the importance of dataset diversity and independent validation.",
        "url": "assignment11.html"
      },
      {
        "heading": "Ablation and statistical comparisons",
        "text": "Weights, soft voting and the meta-classifier are varied while selected base configurations remain fixed. The table reports three-split means. All three paired 95% intervals include zero. These results do not establish superiority or statistical equivalence. The intervals condition on fitted models and the evaluated domains.",
        "url": "assignment11.html#ablation"
      },
      {
        "heading": "Research figures",
        "text": "All five publication figures, ordered as they appear in the paper. Select any figure to open the full-resolution image.",
        "url": "assignment11.html#figures"
      },
      {
        "heading": "Research findings and limitations",
        "text": "All retained legitimate PhiUSIIL URLs have root-only paths. Median scheme-independent lengths reverse from 20/27 characters for legitimate/phishing URLs internally to 53/29 externally, under the inferred mapping. All eleven classifiers have external balanced accuracy and ROC-AUC below 0.5 under the inferred labels. Results do not establish deployment readiness. Internal splits overlap and the same external cohort is reused; the experiment does not provide independent replications across datasets. Domain grouping does not guarantee campaign independence. Use verified label semantics, diverse legitimate URL structures, temporal or campaign-aware splits and untouched external cohorts before evaluating adaptation or deep learning.",
        "url": "assignment11.html#findings"
      },
      {
        "heading": "Collection artifacts",
        "text": "All retained legitimate PhiUSIIL URLs have root-only paths. Median scheme-independent lengths reverse from 20/27 characters for legitimate/phishing URLs internally to 53/29 externally, under the inferred mapping.",
        "url": "assignment11.html"
      },
      {
        "heading": "Generalization",
        "text": "All eleven classifiers have external balanced accuracy and ROC-AUC below 0.5 under the inferred labels. Results do not establish deployment readiness.",
        "url": "assignment11.html"
      },
      {
        "heading": "Statistical caution",
        "text": "Internal splits overlap and the same external cohort is reused; the experiment does not provide independent replications across datasets. Domain grouping does not guarantee campaign independence.",
        "url": "assignment11.html"
      },
      {
        "heading": "Future research",
        "text": "Use verified label semantics, diverse legitimate URL structures, temporal or campaign-aware splits and untouched external cohorts before evaluating adaptation or deep learning.",
        "url": "assignment11.html"
      },
      {
        "heading": "Research materials & reproducibility",
        "text": "The paper, assignment requirements, publication assets and measured experimental results are available below. The earlier assignments remain accessible for historical context. Assignment 9 Research · Assignment 10 Evaluation",
        "url": "assignment11.html#downloads"
      }
    ]
  },
  "a12": {
    "title": "Assignment 12 — Final project",
    "url": "assignment12.html",
    "summary": "The final project combines coursework, the final research paper, Kaggle dataset, experimental findings, course reflection and presentation walkthrough. It emphasizes dataset quality, independent validation and secure application design.",
    "sections": [
      {
        "heading": "Project overview",
        "text": "I am a senior at Kean University studying Information Technology with a concentration in Cybersecurity. My interests include network defense, threat analysis, secure applications and the use of machine learning in security. This portfolio documents the course projects, demonstrations, labs and the final research study. The research asks whether class-balanced stacking improves phishing URL classification and whether benchmark results transfer to independent datasets.",
        "url": "assignment12.html#overview"
      },
      {
        "heading": "Evaluating Dataset Bias and Cross-Dataset Generalization in Phishing URL Detection Using a Class-Balanced Stacking Ensemble",
        "text": "Six-page manuscript with abstract, introduction, related work, proposed algorithm, experimental setup and results, discussion, conclusion and references. It contains five figures, three tables and a comparison of ten traditional classifiers and CBSE.",
        "url": "assignment12.html#paper"
      },
      {
        "heading": "Kaggle dataset and research methodology",
        "text": "The selected Kaggle dataset contains 160,064 URL records and 13 columns, including URL length, domain and path structure, HTTPS indicators, character counts, entropy and a binary phishing label. I selected it because it provides labeled URL-level security features for supervised classification and supports an investigation of false positives, false negatives and class imbalance. The initial experiments use the Kaggle benchmark to compare classifiers. The audit finds 159,244 phishing and only 820 legitimate URLs, near-perfect label proxies, and 82.17% test-domain overlap. The final study therefore uses Kaggle as an audit cohort, not for the final model training. PhiUSIIL supplies 234,687 cleaned primary URLs and 17 independently computed lexical features. The Wangchuk holdout supplies 75,029 domain-disjoint external URLs. Its numeric label mapping is inferred and still needs independent confirmation.",
        "url": "assignment12.html#dataset"
      },
      {
        "heading": "How the dataset is used",
        "text": "The initial experiments use the Kaggle benchmark to compare classifiers. The audit finds 159,244 phishing and only 820 legitimate URLs, near-perfect label proxies, and 82.17% test-domain overlap. The final study therefore uses Kaggle as an audit cohort, not for the final model training.",
        "url": "assignment12.html"
      },
      {
        "heading": "Why independent validation matters",
        "text": "PhiUSIIL supplies 234,687 cleaned primary URLs and 17 independently computed lexical features. The Wangchuk holdout supplies 75,029 domain-disjoint external URLs. Its numeric label mapping is inferred and still needs independent confirmation.",
        "url": "assignment12.html"
      },
      {
        "heading": "Key experimental findings",
        "text": "*External metrics are conditional on the inferred external label mapping.",
        "url": "assignment12.html#results"
      },
      {
        "heading": "Coursework and implementation directory",
        "text": "Explore the portfolio pages for descriptions, interactive demonstrations, source code, evidence and results where available. Earlier research pages retain their original experiments as historical context; the final research paper reports the domain-grouped and external evaluation.",
        "url": "assignment12.html#coursework"
      },
      {
        "heading": "Conclusion and future work",
        "text": "Throughout this course, I developed practical skills in secure website design, authentication and authorization concepts, input validation, threat modeling, network configuration, packet analysis and machine learning experimentation. The phishing research taught me that evaluation quality is as important as model choice: class imbalance, dataset collection shortcuts and overlapping domains can make a classifier appear more effective than it is. I also learned to communicate technical findings using reproducible experiments, class-specific metrics, figures and statistical comparisons. This portfolio connects those lessons through educational demonstrations and documented research, rather than representing a production security platform. Replace client-side authentication demonstrations with a secure backend for real deployments, improve accessibility and test across browsers and devices, and use server-side monitoring for authorized production systems. Confirm external label definitions, collect more representative legitimate URLs, use temporal and campaign-aware evaluation, and investigate calibration, domain adaptation and deep learning on untouched external data.",
        "url": "assignment12.html#reflection"
      },
      {
        "heading": "Website improvements",
        "text": "Replace client-side authentication demonstrations with a secure backend for real deployments, improve accessibility and test across browsers and devices, and use server-side monitoring for authorized production systems.",
        "url": "assignment12.html"
      },
      {
        "heading": "Research extensions",
        "text": "Confirm external label definitions, collect more representative legitimate URLs, use temporal and campaign-aware evaluation, and investigate calibration, domain adaptation and deep learning on untouched external data.",
        "url": "assignment12.html"
      },
      {
        "heading": "Final presentation walkthrough",
        "text": "Suggested 5–7 minute presentation sequence (adjust to the instructor’s allotted time). Open the home page, introduce my background and research interests, and explain how the final site brings the course together. Show the XSS input-handling lab, intrusion detection dashboard, and a networking lab; explain that these are educational or authorized demonstrations. Show the Kaggle link, the class imbalance and overlap audit. Explain why PhiUSIIL and a domain-disjoint external cohort are used in the final study. Explain LR, Random Forest and LightGBM, grouped out-of-fold predictions, validation-selected thresholds and the comparison with ten baselines. Show the internal/external comparison, explain balanced accuracy and false positives, and state the external-label caveat. Emphasize that no meaningful stacking advantage over LightGBM is established. Discuss what I learned, limitations and next steps. Show the final PDF and reproducibility downloads.",
        "url": "assignment12.html#presentation"
      }
    ]
  },
  "lab1": {
    "title": "Lab 1 — Identity and security",
    "url": "lab1-identity-security.html",
    "summary": "Windows TCP/IP configuration, DHCP, ping, traceroute and ARP illustrate connectivity, routing and address resolution.",
    "sections": [
      {
        "heading": "Results at a glance",
        "text": "Recorded findings from the lab exercises, not a live scan.",
        "url": "lab1-identity-security.html"
      },
      {
        "heading": "Lab Objective",
        "text": "The goal of this lab was to understand how a Windows computer is identified and communicates on a TCP/IP network. I used ipconfig to examine IP settings, ping to test connectivity, tracert to observe the route packets take, and arp to view how local IP addresses are associated with MAC addresses. These tools are useful for troubleshooting network problems and for understanding the information a network administrator uses when monitoring and securing a system.",
        "url": "lab1-identity-security.html#objective"
      },
      {
        "heading": "Lab 1.1 — Windows Client IP Configuration",
        "text": "The first part of the lab used ipconfig commands to identify the computer's network configuration and review useful administrator options. The subnet mask identifies which part of an IP address represents the network and which part represents the host. The IP address text box was blank because the computer was configured to obtain its IP address automatically through DHCP.",
        "url": "lab1-identity-security.html#ipconfig"
      },
      {
        "heading": "Subnet Mask Purpose",
        "text": "The subnet mask identifies which part of an IP address represents the network and which part represents the host.",
        "url": "lab1-identity-security.html"
      },
      {
        "heading": "DHCP Observation",
        "text": "The IP address text box was blank because the computer was configured to obtain its IP address automatically through DHCP.",
        "url": "lab1-identity-security.html"
      },
      {
        "heading": "Lab 1.2A — Ping & Traceroute",
        "text": "Across five traces, the same responding intermediate nodes appeared, but response times varied. Some requests timed out, so the exact total number of intermediate devices could not be confirmed. The first Google trace followed a different path than traces 2 through 5. Routes 2 through 5 used the same path, while the response times still varied. 192.168.1.1 → 14.168.80.3 → 67.83.249.68 → 67.83.249.24 → 64.15.7.188 → 65.19.120.210 → Google 192.168.1.1 → 14.168.80.3 → 67.83.249.70 → 67.83.249.30 → 63.142.23.54 → 64.15.1.90 → Google 8 responding nodes · Destination 131.125.16.38 did not respond within 30 hops. Select any router to inspect its recorded address. 6 intermediate hops · Destination reached at hop 7. Select any router to inspect its recorded address. 6 intermediate hops · Destination reached at hop 7; different Google IP than Route 1. Select any router to inspect its recorded address.",
        "url": "lab1-identity-security.html#traceroute"
      },
      {
        "heading": "Lab 1.2B — ARP",
        "text": "The ARP portion of the lab examined the local ARP cache and how the computer stores mappings between IP addresses and physical MAC addresses. arp -a displays the current ARP entries. After running arp -d * and checking again with arp -a , the recorded number of entries dropped from 8 to 3 .",
        "url": "lab1-identity-security.html#arp"
      },
      {
        "heading": "Display ARP Entries",
        "text": "arp -a displays the current ARP entries.",
        "url": "lab1-identity-security.html"
      },
      {
        "heading": "Delete ARP Cache",
        "text": "After running arp -d * and checking again with arp -a , the recorded number of entries dropped from 8 to 3 .",
        "url": "lab1-identity-security.html"
      },
      {
        "heading": "Final Results & Conclusion",
        "text": "The lab showed how IPv4, subnet masks, default gateways, DNS, DHCP, and MAC addresses identify a computer and determine how it communicates on a network. Ping confirmed communication with the default gateway and showed low response times of 4–11 ms with a TTL of 64. Traceroute showed that packets can cross several intermediate devices and that routes or response times can change depending on network conditions. ARP showed how local IP addresses are mapped to MAC addresses. The cache changed after deletion, demonstrating that ARP information is temporary and can be rebuilt as network communication occurs. Understanding these commands helps administrators troubleshoot connectivity, identify devices, inspect routes, and recognize unexpected network behavior that may require investigation.",
        "url": "lab1-identity-security.html#conclusion"
      },
      {
        "heading": "Network Identity",
        "text": "The lab showed how IPv4, subnet masks, default gateways, DNS, DHCP, and MAC addresses identify a computer and determine how it communicates on a network.",
        "url": "lab1-identity-security.html"
      },
      {
        "heading": "Connectivity Testing",
        "text": "Ping confirmed communication with the default gateway and showed low response times of 4–11 ms with a TTL of 64.",
        "url": "lab1-identity-security.html"
      },
      {
        "heading": "Routing Behavior",
        "text": "Traceroute showed that packets can cross several intermediate devices and that routes or response times can change depending on network conditions.",
        "url": "lab1-identity-security.html"
      },
      {
        "heading": "ARP Behavior",
        "text": "ARP showed how local IP addresses are mapped to MAC addresses. The cache changed after deletion, demonstrating that ARP information is temporary and can be rebuilt as network communication occurs.",
        "url": "lab1-identity-security.html"
      },
      {
        "heading": "Security Relevance",
        "text": "Understanding these commands helps administrators troubleshoot connectivity, identify devices, inspect routes, and recognize unexpected network behavior that may require investigation.",
        "url": "lab1-identity-security.html"
      }
    ]
  },
  "lab2": {
    "title": "Lab 2 — Network configuration",
    "url": "lab2-network-configuration.html",
    "summary": "Localhost, name resolution, nslookup, netstat, IPv6 configuration and Wireshark ICMPv6 observations demonstrate networking and troubleshooting.",
    "sections": [
      {
        "heading": "Results at a glance",
        "text": "Recorded findings from the lab exercises, not a live scan.",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "Lab Objective",
        "text": "In this lab, I used Windows networking commands to check how a computer resolves hostnames, manages DNS information, and communicates over IPv4 and IPv6. I also used Wireshark to observe real network traffic and restore my original network configuration after testing.",
        "url": "lab2-network-configuration.html#objective"
      },
      {
        "heading": "Localhost & Name Resolution",
        "text": "I tested both local loopback addresses and compared how Windows responds to the hostname localhost . Both loopback tests succeeded with four replies and no packet loss. The difference is the address format: 127.0.0.1 is IPv4 and ::1 is IPv6. Windows treats localhost as a special name for the local computer. My system resolved it to ::1 rather than 127.0.0.1 . The default hosts file included commented examples and mappings for localhost . Lines beginning with # are comments and are not used for hostname resolution. Select any node to learn what it represents.",
        "url": "lab2-network-configuration.html#localhost"
      },
      {
        "heading": "Were the results the same?",
        "text": "Both loopback tests succeeded with four replies and no packet loss. The difference is the address format: 127.0.0.1 is IPv4 and ::1 is IPv6.",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "How does localhost resolve?",
        "text": "Windows treats localhost as a special name for the local computer. My system resolved it to ::1 rather than 127.0.0.1 .",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "nslookup & netstat",
        "text": "Using nslookup and help , I examined DNS lookup options. The set all option displays current server and configuration information. Default server: GEN8 Address: 192.168.1.1 netstat displays network connections and their states. The -b option lists related executables, while -o shows process IDs (PIDs). Observed: approximately 99 listed TCP connections, mainly ESTABLISHED with some TIME_WAIT entries.",
        "url": "lab2-network-configuration.html#dns-tools"
      },
      {
        "heading": "DNS Server Lookup",
        "text": "Using nslookup and help , I examined DNS lookup options. The set all option displays current server and configuration information. Default server: GEN8 Address: 192.168.1.1",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "Network Connection Inspection",
        "text": "netstat displays network connections and their states. The -b option lists related executables, while -o shows process IDs (PIDs). Observed: approximately 99 listed TCP connections, mainly ESTABLISHED with some TIME_WAIT entries.",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "IPv6 Configuration & Testing",
        "text": "I inspected the IPv6 addresses assigned to my Wi-Fi interface, tested the existing link-local address, added a temporary manual IPv6 address, and verified that the new address appeared. Manual, Preferred — original link-local address retained. Temporary IPv6 address removed; original address still Preferred.",
        "url": "lab2-network-configuration.html#ipv6"
      },
      {
        "heading": "Lab address added",
        "text": "Manual, Preferred — original link-local address retained.",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "Lab address removed",
        "text": "Temporary IPv6 address removed; original address still Preferred.",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "IPv6 Packet Capture & ICMPv6",
        "text": "Using Wireshark on the Wi-Fi interface, I filtered live traffic to understand which IPv6 protocols were active and examined the Neighbor Discovery traffic associated with my temporary IPv6 address. Displayed IPv6 traffic, including multicast DNS (mDNS) traffic from devices on the local network. Displayed Neighbor Solicitation, Neighbor Advertisement, and Multicast Listener Report packets. The original self-ping was not observed in the Wi-Fi capture. ICMPv6 Neighbor Solicitation and Advertisement were visible. The local IPv6 self-ping did not appear in this Wi-Fi capture; the Command Prompt output confirmed its four successful replies.",
        "url": "lab2-network-configuration.html#wireshark"
      },
      {
        "heading": "ipv6 filter",
        "text": "Displayed IPv6 traffic, including multicast DNS (mDNS) traffic from devices on the local network.",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "icmpv6 filter",
        "text": "Displayed Neighbor Solicitation, Neighbor Advertisement, and Multicast Listener Report packets. The original self-ping was not observed in the Wi-Fi capture.",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "Restore Settings & Conclusion",
        "text": "After testing, I removed the temporary IPv6 address with netsh interface ipv6 delete address . A final show address confirmed that the original Wi-Fi link-local address remained in place, while the temporary manual address was gone. Loopback and hosts-file tests showed how Windows resolves names locally and maps hostnames to IP addresses. DNS and netstat commands showed how to inspect network configuration, resolver information, and active connections. IPv6 ping and Wireshark demonstrated address configuration and the presence of IPv6 Neighbor Discovery and multicast traffic. Temporary hostname mappings and IPv6 changes were removed to return the computer to its normal configuration. This lab helped me understand how to troubleshoot connectivity and inspect name resolution, network connections, and IPv6 packets—useful skills for identifying abnormal behavior during security investigations.",
        "url": "lab2-network-configuration.html#conclusion"
      },
      {
        "heading": "Name Resolution",
        "text": "Loopback and hosts-file tests showed how Windows resolves names locally and maps hostnames to IP addresses.",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "Connection Visibility",
        "text": "DNS and netstat commands showed how to inspect network configuration, resolver information, and active connections.",
        "url": "lab2-network-configuration.html"
      },
      {
        "heading": "IPv6 & Packet Analysis",
        "text": "IPv6 ping and Wireshark demonstrated address configuration and the presence of IPv6 Neighbor Discovery and multicast traffic.",
        "url": "lab2-network-configuration.html"
      }
    ]
  },
  "lab3": {
    "title": "Lab 3 — Network transport and applications",
    "url": "lab3-network-transport-applications.html",
    "summary": "Wireshark captures demonstrate ARP, ICMP, DNS, TCP and UDP, plus comparisons of Telnet, SSH/SFTP and HTTPS.",
    "sections": [
      {
        "heading": "Results at a glance",
        "text": "Recorded findings from the completed lab captures and connection tests.",
        "url": "lab3-network-transport-applications.html"
      },
      {
        "heading": "Lab Objective",
        "text": "The goal of this lab was to see how transport protocols and common network applications appear in real packet captures. I used Wireshark with Windows networking tools to inspect address resolution, ping traffic, DNS queries, TCP and UDP headers, attempted remote connections, encrypted web traffic, and email-related security risks.",
        "url": "lab3-network-transport-applications.html#overview"
      },
      {
        "heading": "Ping Capture: ARP & ICMP",
        "text": "After clearing the ARP cache and starting a Wireshark capture, I pinged the default gateway. The capture showed ARP traffic first so the computer could learn the gateway's MAC address, followed by ICMP Echo Request and Echo Reply packets. ARP resolves the default gateway's IPv4 address to a MAC address before Ethernet frames can be delivered on the local network. Wireshark identified the ping traffic as ICMP . Four Echo Requests were sent and four Echo Replies were received.",
        "url": "lab3-network-transport-applications.html#ping"
      },
      {
        "heading": "Why ARP appears first",
        "text": "ARP resolves the default gateway's IPv4 address to a MAC address before Ethernet frames can be delivered on the local network.",
        "url": "lab3-network-transport-applications.html"
      },
      {
        "heading": "What ping uses",
        "text": "Wireshark identified the ping traffic as ICMP . Four Echo Requests were sent and four Echo Replies were received.",
        "url": "lab3-network-transport-applications.html"
      },
      {
        "heading": "Broadcast & ARP Header Analysis",
        "text": "The captured broadcast destination was FF:FF:FF:FF:FF:FF . In the Ethernet header, the destination address appears before the source address, followed by the EtherType field. The request is broadcast with opcode 1 because the gateway MAC is unknown. The reply uses opcode 2 , is sent directly to the requesting computer, reverses sender/target IP roles, and supplies the requested MAC address. The target MAC field is present but all zeros in the request because that is the value ARP is trying to discover.",
        "url": "lab3-network-transport-applications.html#arp"
      },
      {
        "heading": "Ethernet broadcast",
        "text": "The captured broadcast destination was FF:FF:FF:FF:FF:FF . In the Ethernet header, the destination address appears before the source address, followed by the EtherType field.",
        "url": "lab3-network-transport-applications.html"
      },
      {
        "heading": "ARP request vs. reply",
        "text": "The request is broadcast with opcode 1 because the gateway MAC is unknown. The reply uses opcode 2 , is sent directly to the requesting computer, reverses sender/target IP roles, and supplies the requested MAC address.",
        "url": "lab3-network-transport-applications.html"
      },
      {
        "heading": "DNS Query Transport",
        "text": "I ran nslookup kean.edu during a Wireshark capture and inspected the DNS packet's UDP header.",
        "url": "lab3-network-transport-applications.html#dns"
      },
      {
        "heading": "TCP, UDP & Telnet Comparison",
        "text": "TCP includes sequence numbers, acknowledgment numbers, flags, and window size. It is connection-oriented and is designed for reliable, ordered delivery. UDP has a simpler header containing source port, destination port, length, and checksum. It is connectionless and has less overhead.",
        "url": "lab3-network-transport-applications.html#tcp"
      },
      {
        "heading": "TCP",
        "text": "TCP includes sequence numbers, acknowledgment numbers, flags, and window size. It is connection-oriented and is designed for reliable, ordered delivery.",
        "url": "lab3-network-transport-applications.html"
      },
      {
        "heading": "UDP",
        "text": "UDP has a simpler header containing source port, destination port, length, and checksum. It is connectionless and has less overhead.",
        "url": "lab3-network-transport-applications.html"
      },
      {
        "heading": "SSH/SFTP & HTTPS Observations",
        "text": "The network-application section attempted to reach the Kean server using SSH/SFTP and then compared that behavior with encrypted browser traffic. Wireshark showed repeated TCP retransmissions without a server response. This demonstrates how packet capture can help distinguish a client-side attempt from a completed application session. The browser connection used HTTPS, so Wireshark displayed TCP and TLSv1.2 rather than readable HTTP application data. TLS protects the application content while still leaving transport metadata such as ports and endpoints visible.",
        "url": "lab3-network-transport-applications.html#apps"
      },
      {
        "heading": "Why the failed SFTP attempt still matters",
        "text": "Wireshark showed repeated TCP retransmissions without a server response. This demonstrates how packet capture can help distinguish a client-side attempt from a completed application session.",
        "url": "lab3-network-transport-applications.html"
      },
      {
        "heading": "Why HTTP was not visible",
        "text": "The browser connection used HTTPS, so Wireshark displayed TCP and TLSv1.2 rather than readable HTTP application data. TLS protects the application content while still leaving transport metadata such as ports and endpoints visible.",
        "url": "lab3-network-transport-applications.html"
      },
      {
        "heading": "SMTP Risk, Spoofing & Account Review",
        "text": "Because the SSH connection to the Kean server timed out, the mail command portion could not produce a live mail-server response. The security questions were still analyzed using the lab concepts and an account-activity review. Email spoofing can make a message appear to come from another sender and can be used in phishing. Reviewing full message headers, originating mail servers, IP addresses, and authentication results can help trace the source, although they may not prove the sender's real-world identity. The account review showed multiple signed-in devices and several connected third-party applications. The important security practice is to review sessions and connected apps regularly and remove access that is no longer needed.",
        "url": "lab3-network-transport-applications.html#email"
      },
      {
        "heading": "How email can be abused",
        "text": "Email spoofing can make a message appear to come from another sender and can be used in phishing. Reviewing full message headers, originating mail servers, IP addresses, and authentication results can help trace the source, although they may not prove the sender's real-world identity.",
        "url": "lab3-network-transport-applications.html"
      },
      {
        "heading": "Account activity review",
        "text": "The account review showed multiple signed-in devices and several connected third-party applications. The important security practice is to review sessions and connected apps regularly and remove access that is no longer needed.",
        "url": "lab3-network-transport-applications.html"
      }
    ]
  },
  "lab4": {
    "title": "Lab 4 — Port scanning",
    "url": "lab4-port-scanning-vulnerabilities.html",
    "summary": "Authorized host discovery and TCP scans, packet observations, vulnerability research and Nessus findings illustrate defensive network assessment.",
    "sections": [
      {
        "heading": "Results at a glance",
        "text": "Recorded results from the completed Lab 4 report.",
        "url": "lab4-port-scanning-vulnerabilities.html"
      },
      {
        "heading": "Lab objective",
        "text": "This lab examines how host discovery, port scanning, packet analysis and vulnerability research help identify network exposure and improve system security. All scan results below are taken from the submitted report; this page displays the results and does not perform network scans.",
        "url": "lab4-port-scanning-vulnerabilities.html#overview"
      },
      {
        "heading": "Host discovery",
        "text": "The single-host ping scan identified my computer as up in 1.00 second. The subnet scan checked 256 addresses and discovered six active hosts in 3.40 seconds. Logical topology based on the reported host list; device types are reported identifications, not independently authenticated. *Hostname unknown.",
        "url": "lab4-port-scanning-vulnerabilities.html#discovery"
      },
      {
        "heading": "ARP broadcast signature",
        "text": "Nmap uses ARP requests to discover active IPv4 devices on the local network. Many requests were separated by approximately 0.001–0.003 seconds. Requests came from the scanning computer (192.168.1.150); replies came from responding devices. FF:FF:FF:FF:FF:FF is the Ethernet broadcast address, allowing all local devices to receive the request.",
        "url": "lab4-port-scanning-vulnerabilities.html#arp"
      },
      {
        "heading": "Why so many broadcasts?",
        "text": "Nmap uses ARP requests to discover active IPv4 devices on the local network.",
        "url": "lab4-port-scanning-vulnerabilities.html"
      },
      {
        "heading": "Timing",
        "text": "Many requests were separated by approximately 0.001–0.003 seconds.",
        "url": "lab4-port-scanning-vulnerabilities.html"
      },
      {
        "heading": "Source addresses",
        "text": "Requests came from the scanning computer (192.168.1.150); replies came from responding devices.",
        "url": "lab4-port-scanning-vulnerabilities.html"
      },
      {
        "heading": "Destination address",
        "text": "FF:FF:FF:FF:FF:FF is the Ethernet broadcast address, allowing all local devices to receive the request.",
        "url": "lab4-port-scanning-vulnerabilities.html"
      },
      {
        "heading": "Port scan results",
        "text": "The TCP Connect scan took 3.58 seconds; Wireshark recorded 6,369 packets with no dropped packets. Service labels are Nmap identifications, not proof of a specific application version or vulnerability.",
        "url": "lab4-port-scanning-vulnerabilities.html#ports"
      },
      {
        "heading": "TCP Connect vs. TCP SYN",
        "text": "The SYN scan was 0.48 seconds faster in this run (about 13.4%). Capture counts include background network traffic. The final ACK completes the three-way handshake before the connection is reset. In the recorded port 80 capture, no final ACK was observed; the router retransmitted SYN/ACK five times. No RST was reported in this filtered capture. Diagrams reconstructed from the reported packet sequences. A typical SYN scan may send a reset rather than complete the handshake; the second diagram depicts the observed sequence.",
        "url": "lab4-port-scanning-vulnerabilities.html#handshake"
      },
      {
        "heading": "Connect scan: four packets",
        "text": "The final ACK completes the three-way handshake before the connection is reset.",
        "url": "lab4-port-scanning-vulnerabilities.html"
      },
      {
        "heading": "SYN scan: seven packets",
        "text": "In the recorded port 80 capture, no final ACK was observed; the router retransmitted SYN/ACK five times. No RST was reported in this filtered capture.",
        "url": "lab4-port-scanning-vulnerabilities.html"
      },
      {
        "heading": "Operating system fingerprint",
        "text": "Nmap estimated the gateway operating system as Linux; fingerprinting is a guess, not definitive verification.",
        "url": "lab4-port-scanning-vulnerabilities.html#os"
      },
      {
        "heading": "Vulnerability research",
        "text": "Research focused on Windows Server vulnerabilities, vendor comparisons and individual CVE records. The counts and rankings below are the snapshots recorded in the lab, not live database totals. The CVE.org search for Microsoft Windows 2022 Server was recorded on December 3, 2026. The search overview reported CVE-2026-119892 as a Windows Installer elevation-of-privilege issue allowing an authenticated local attacker to gain higher privileges. This is a search-overview observation, not an independently confirmed advisory. Ties at ranks 2 and 5 are retained from the report. Raw CVE counts do not, by themselves, establish which vendor is less secure. AD FS information disclosure, reported Microsoft release October 13, 2026. The report describes a weak cipher that could expose session-related information. Microsoft severity: Important; fix reported available. Network vector, low complexity, no privileges or user interaction, CWE-203. Windows Server Service tampering vulnerability, published July 12, 2022. CWE-434; network vector, low complexity, low privileges, no user interaction. Impact score 5.9; exploitability 2.8.",
        "url": "lab4-port-scanning-vulnerabilities.html#research"
      },
      {
        "heading": "CVE-2026-97788",
        "text": "AD FS information disclosure, reported Microsoft release October 13, 2026. The report describes a weak cipher that could expose session-related information. Microsoft severity: Important; fix reported available. Network vector, low complexity, no privileges or user interaction, CWE-203.",
        "url": "lab4-port-scanning-vulnerabilities.html"
      },
      {
        "heading": "CVE-2022-30216",
        "text": "Windows Server Service tampering vulnerability, published July 12, 2022. CWE-434; network vector, low complexity, low privileges, no user interaction. Impact score 5.9; exploitability 2.8.",
        "url": "lab4-port-scanning-vulnerabilities.html"
      },
      {
        "heading": "Windows security policy review",
        "text": "The report compares recommended and current audit settings. Eight listed policies differ from the recommended values; six are set to No Auditing. Recommended improvement: review audit policy against the applicable security baseline and enable the appropriate success/failure events. The comparison identifies configuration differences, not proof of exploitation.",
        "url": "lab4-port-scanning-vulnerabilities.html#policy"
      },
      {
        "heading": "Nessus vulnerability assessment",
        "text": "The final breakdown on page 32 records one medium and 68 informational findings, with no critical, high or low findings. Informational results describe discovered services and system properties rather than confirmed exploitable weaknesses. A missing patch assessment does not establish that patches are missing or that the system is fully patched. Review the SSL finding, confirm configuration and patch status, and rescan after any authorized remediation.",
        "url": "lab4-port-scanning-vulnerabilities.html#nessus"
      }
    ]
  },
  "lab5": {
    "title": "Lab 5 — Password security",
    "url": "lab5-password-cracking.html",
    "summary": "Controlled synthetic-account experiments demonstrate the importance of strong unique passwords and secure password hashing. Results do not establish real-world cracking performance.",
    "sections": [
      {
        "heading": "Results at a glance",
        "text": "Reported values from the Lab 5 answer sheet.",
        "url": "lab5-password-cracking.html"
      },
      {
        "heading": "Lab objective",
        "text": "The course handout examines password-based authentication, how password hashes are compared with candidate passwords, and the difference between dictionary, hybrid and exhaustive approaches. The goal is to understand why common passwords are vulnerable and how stronger authentication practices protect accounts. This page documents an authorized classroom exercise on a small synthetic dataset. It does not execute password recovery, accept real hashes or test live systems.",
        "url": "lab5-password-cracking.html#overview"
      },
      {
        "heading": "Directory and file verification",
        "text": "The report confirms the john190 directory was located on the C: drive. Two directory snapshots are recorded: initially two matching files were present; the later listing contains four matching files, including both test hash files.",
        "url": "lab5-password-cracking.html#environment"
      },
      {
        "heading": "DES-crypt results",
        "text": "The report records recovery of all four DES-crypt test passwords in less than one second. Four distinct salts and 12 OpenMP threads are reported. All account IDs and passwords above are synthetic examples from the provided lab report, not real account credentials.",
        "url": "lab5-password-cracking.html#des"
      },
      {
        "heading": "Session files and cleanup",
        "text": "After the DES experiment, the directory count increased from 197 to 199. The report identifies two generated session files. The report records the cleanup after the MD5 experiment. The directory returned to the earlier total of 197 files.",
        "url": "lab5-password-cracking.html#files"
      },
      {
        "heading": "MD5-crypt results",
        "text": "The MD5-crypt experiment also recovered all four synthetic passwords. The report records four salts, 12 OpenMP threads, a completed session, and an elapsed time under one second.",
        "url": "lab5-password-cracking.html#md5"
      },
      {
        "heading": "Dictionary-based results",
        "text": "The dictionary-based MD5-crypt experiment recovered the same four test passwords. The report records a 100% recovery rate and an elapsed time under one second.",
        "url": "lab5-password-cracking.html#dictionary"
      },
      {
        "heading": "Experiment comparison",
        "text": "Select an experiment to review its reported outcomes. All three runs recovered the same four test passwords; 12 successful recoveries represent repeated tests of four unique accounts. Reported guesses/sec: 78.43. Session completed. These results describe only the provided synthetic test accounts. Reported guesses/sec: 30.07. Session completed. These results describe only the provided synthetic test accounts. Reported guesses/sec: 137.9. Session completed. These results describe only the provided synthetic test accounts. The three experiments have identical recovery rates. Since every reported duration is below one second and the dataset contains only four common passwords, these results do not establish a general performance ranking or demonstrate that every salted hash is easily recovered.",
        "url": "lab5-password-cracking.html#comparison"
      },
      {
        "heading": "Conclusion",
        "text": "The results demonstrate the weakness of common passwords in this small synthetic dataset, even when hashes use salts. Strong, unique passwords, password managers, multi-factor authentication and modern password hashing are important defensive practices. Password recovery tests should be limited to authorized environments. Report coverage: Steps 5–11 are documented. The handout also asks for a computer password-recovery test in Step 12; no result for that step is recorded in the supplied answer sheet, so no outcome is claimed here.",
        "url": "lab5-password-cracking.html#conclusion"
      },
      {
        "heading": "Lab report & handout",
        "text": "This page is based on the supplied eight-page Lab 5 answer sheet and the TECH3498 Lab 5 course handout. Experiment values are transcribed from the report and have not been independently rerun.",
        "url": "lab5-password-cracking.html#references"
      }
    ]
  },
  "lab6": {
    "title": "Lab 6 — Steganography and Easter eggs",
    "url": "lab6-steganography-easter-eggs.html",
    "summary": "OpenStego embedded a harmless text message into a PNG; the image was transferred through GitHub Pages and the original message recovered. Defender found zero threats in one file; no download or email warning was reported. Four Word commands and Edge Surf were demonstrated.",
    "sections": [
      {
        "heading": "Objective and environment",
        "text": "This lab explores steganography, which hides information inside an ordinary-looking file, and software Easter eggs, which are features accessed through special commands. The experiment used a harmless course-provided sentence rather than confidential data. It examined whether the image remained readable, whether security warnings appeared, and whether the embedded text could be recovered. Windows 11, OpenStego 0.8.6, Eclipse Temurin OpenJDK 17.0.21.1, Microsoft Defender, Microsoft Edge, Microsoft Word, Notepad, Paint and GitHub Pages were used. The initial OpenStego launch failed because Java was not available on PATH. Installing Java 17 and opening a new Command Prompt resolved the issue; java -version verified the installation.",
        "url": "lab6-steganography-easter-eggs.html#overview"
      },
      {
        "heading": "Lab 6.1 — Embedding the message",
        "text": "The original WEBP photograph was converted to PNG in Paint. The 55-character message was saved as message.txt. OpenStego embedded it into ferrari.png with AES128 and the course demonstration password, creating ferrari_secret.png. OpenStego reported one successful cover file and zero skipped files. The images had the same resolution (1920 × 1440) and no noticeable visual difference; the displayed file sizes were approximately 4.1 MB and 4.3 MB. Test message: Guess what, there is some secret hiding in the picture!",
        "url": "lab6-steganography-easter-eggs.html#embedding"
      },
      {
        "heading": "Website deployment and antivirus",
        "text": "A simple camouflage.html webpage referenced ferrari_secret.png. Both files were committed to GitHub and deployed through GitHub Pages. The live webpage displayed the image. GitHub Pages was used instead of the Obi2 server specified by the handout; no Obi2 SSH upload or 0755 permission test was performed. The student reported no warning when saving the image from the website as ferrari_downloaded.png. Open live camouflage demonstration ↗ Microsoft Defender scanned one downloaded file in one second and reported zero threats.",
        "url": "lab6-steganography-easter-eggs.html#website"
      },
      {
        "heading": "Message recovery and email test",
        "text": "OpenStego was used to extract the test message from the downloaded image. The first attempt failed because the Lab6_Extracted folder did not exist. Creating that folder and repeating the extraction resolved the error. OpenStego reported that message.txt was successfully extracted, and the recovered text matched the original. The student reported no security warning during the email attachment test. No email screenshot or independent mail-server log was provided; this observation is recorded as reported, not independently verified.",
        "url": "lab6-steganography-easter-eggs.html#recovery"
      },
      {
        "heading": "Additional Easter egg — Microsoft Edge Surf",
        "text": "The initial attempt to open edge://dino returned an invalid URL. Entering edge://surf in Microsoft Edge launched the built-in surfing game. The screenshot shows active gameplay with a score of 68.",
        "url": "lab6-steganography-easter-eggs.html#surf"
      },
      {
        "heading": "Results and conclusion",
        "text": "The experiment demonstrated that the harmless hidden text survived the tested website transfer and could be recovered. Microsoft Defender reported no threats in the one-file scan. This does not demonstrate that malware can evade antivirus or that arbitrary hidden content is safe. The Word tests and Edge Surf game showed that applications can contain features triggered by specific commands. Future work could compare file integrity before and after transfer and evaluate additional benign image formats in an authorized environment.",
        "url": "lab6-steganography-easter-eggs.html#results"
      },
      {
        "heading": "Report and references",
        "text": "The results are based on actual lab screenshots and student-reported observations. The email test has no screenshot. The original handout specifies Obi2; GitHub Pages was used instead.",
        "url": "lab6-steganography-easter-eggs.html#references"
      }
    ]
  },
  "profile": {
    "title": "About Jovens",
    "url": "about.html",
    "summary": "Jovens is a senior IT student at Kean University concentrating in cybersecurity, interested in defensive security, networking and IT roles.",
    "sections": []
  },
  "projects": {
    "title": "Featured projects",
    "url": "index.html#featured-projects",
    "summary": "The featured projects include Travel Destination Guide, Budget Buddy and Lava Leap.",
    "sections": [
      {
        "heading": "Featured Projects",
        "text": "Key academic and technical projects demonstrating web design, mobile development, and interactive software creation. Travel Destination Guide is a website I built with HTML and CSS to help visitors explore places around the world. Each destination has its own page with a photo gallery, sample itinerary, attractions to visit, and a budget table for planning the trip. I designed the site to make comparing destinations and finding trip ideas easy. An Android application designed to help users track expenses, organize spending categories, set monthly limits, and view spending summaries with clean visualizations and local persistence. Lava Leap is a 2D mobile game I created in Android Studio. Players jump across moving platforms while lava rises beneath them, collecting coins and trying to survive as long as possible. The game features increasing difficulty, power-ups, and a high-score system that makes each run a chance to beat your personal best.",
        "url": "index.html#featured-projects"
      },
      {
        "heading": "Technologies I Use",
        "text": "Languages, frameworks, database engines, and development tools I leverage to engineer software and security workflows.",
        "url": "index.html#technologies"
      },
      {
        "heading": "Current Goals",
        "text": "Key academic, professional, and practical milestones I am working toward as I complete my degree and launch my cybersecurity career. Successfully complete my B.S. in Information Technology with a Cybersecurity concentration, maintaining strong academic performance. Achieve industry-recognized certification validating expertise in network security, threat detection, cryptography, and risk management. Develop hands-on security applications, network packet analysis tools, and interactive defense exercises like phishing simulators. Secure a role as a Cybersecurity Analyst or SOC Analyst to protect enterprise infrastructures, investigate real incidents, and solve practical threats. I am from Elizabeth, New Jersey , and currently studying Information Technology with a Cybersecurity concentration at Kean University. I have always been fascinated by computers, cybersecurity, programming, and technology — from understanding how hardware components interact inside a custom-built PC to learning how network firewalls and defense protocols protect vital systems from attackers. My academic focus connects theoretical principles with practical implementation, preparing me for high-impact security operations roles. Outside of academics and computing, I stay balanced, healthy, and energized through a variety of hobbies:",
        "url": "index.html#goals-about"
      },
      {
        "heading": "Ask Jovens AI",
        "text": "Have questions about Jovens' coursework, projects, favorite technologies, security philosophy, or sports? Chat with Jovens AI directly below or speak using the built-in microphone!",
        "url": "index.html"
      },
      {
        "heading": "Explore More Pages",
        "text": "Navigate to detailed sections covering my coursework, technical tooling, and cybersecurity perspectives: Complete coursework directory, six-page research paper, Kaggle dataset, research findings and course conclusion. Dataset audit, domain-grouped model comparison, external evaluation, figures and reproducibility materials. Earlier benchmark experiments and evaluation metrics. Explore senior standing at Kean University, completed and ongoing coursework, skills matrix, hobbies, and privacy commitment. Read in-depth responses regarding favorite computer systems, networking skills, and the journey toward becoming a SOC Analyst. Learn about the meaning of cybersecurity, current security habits, semester goals, and the full Phishing Awareness Web App proposal. Upload a photo, generate a digital avatar, talk using your microphone, ask questions, and receive text and spoken answers. Review the website architecture, assets, trust boundaries, STRIDE threats, risk levels, and security controls for this portfolio and Jovens AI. Assignment 3 design showing the frontend, web server, application layer, database, authentication, authorization, encryption, sessions, and input validation. A Kaggle machine-learning project using Logistic Regression and Random Forest to study phishing URL detection, model evaluation, false positives, false negatives, and security implications. A safe XSS input-ha",
        "url": "index.html"
      }
    ]
  },
  "auth": {
    "title": "Authentication demonstration",
    "url": "login.html",
    "summary": "The login page is a browser-local role demonstration, not production authentication. Never enter real passwords.",
    "sections": []
  },
  "ai": {
    "title": "Jovens AI — virtual assistant",
    "url": "digital-person.html",
    "summary": "Jovens AI accepts typed or spoken commands, explains coursework and cybersecurity, and controls authorized website features. The static mode uses local retrieval and rule-based intent recognition, not a generative model.",
    "sections": []
  }
};
