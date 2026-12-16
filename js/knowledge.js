/**
 * Jovens Vilbrun - Portfolio Knowledge Base & Intent Matching Engine
 * 
 * Provides verified portfolio information, cybersecurity fundamentals,
 * navigation intents, and theme commands for the Jovens AI AI assistant.
 */

const PORTFOLIO_KNOWLEDGE = {
  profile: {
    name: "Jovens Vilbrun",
    title: "Cybersecurity & Information Technology Specialist",
    university: "Kean University",
    status: "Senior Undergraduate",
    degree: "B.S. in Information Technology",
    concentration: "Cybersecurity",
    location: "Elizabeth, New Jersey",
    bio: "Jovens Vilbrun is an IT Senior at Kean University concentrating in Cybersecurity. He is passionate about defensive security, SOC operations, network protection, and building secure web applications that protect everyday users.",
    careerGoals: "Interested in starting a career as a Cybersecurity Analyst or SOC Analyst, while also remaining open to a full-time IT role that builds practical experience and technical skills.",
    interests: [
      "Cybersecurity",
      "Networking",
      "Linux",
      "Programming",
      "Phishing Awareness",
      "Web Development",
      "Computer Hardware"
    ]
  },

  coursework: [
    "Virtual & Augmented Reality",
    "Game Design & Development",
    "Mobile Application Development",
    "IT Database Management Systems",
    "IT Project Management",
    "IT Data Structures",
    "Network Technology",
    "Computer Programming",
    "Computer Systems",
    "Digital Circuits & Systems"
  ],

  skills: {
    security: [
      "Cybersecurity Fundamentals",
      "Phishing Awareness",
      "Access Control & Risk Awareness",
      "Networking Fundamentals",
      "Security-focused Web Projects"
    ],
    technical: [
      "Python",
      "Java",
      "HTML & CSS",
      "MySQL / SQL",
      "Git",
      "Linux Command Line"
    ],
    systems: [
      "Windows",
      "macOS",
      "Linux in VirtualBox",
      "TCP/IP, IP Addressing & DNS",
      "VS Code",
      "Android Studio",
      "Unity",
      "Roblox Studio"
    ]
  },

  projects: [
    {
      title: "Travel Destination Guide",
      status: "HTML & CSS Web Design Project",
      objective: "Help visitors explore and compare destinations around the world using dedicated destination pages with visual and practical trip-planning information.",
      technologies: ["HTML", "CSS", "Responsive Web Design"],
      deliverables: ["Destination pages", "Photo galleries", "Sample itineraries", "Attraction guides", "Budget planning tables"]
    },
    {
      title: "Budget Buddy",
      status: "Android Application Project",
      objective: "Help users organize expenses by category, work with a monthly spending limit, reset data, and review a summary of their budget.",
      technologies: ["Java", "Android Studio", "SharedPreferences"],
      deliverables: ["Expense categories", "Monthly limit", "Reset function", "Stored preferences", "Summary screen"]
    },
    {
      title: "Lava Leap",
      status: "Android Studio 2D Mobile Game",
      objective: "A 2D mobile game where players jump across moving platforms while lava rises beneath them, collect coins, use power-ups, and try to survive long enough to beat their personal high score.",
      technologies: ["Java", "Android Studio", "2D Game Development"],
      deliverables: ["Moving platform gameplay", "Rising lava hazard", "Coin collection", "Increasing difficulty", "Power-ups", "High-score system"]
    }
  ],

  cyberConcepts: {
    ciaTriad: {
      title: "The CIA Triad",
      explanation: "The cornerstone of information security consisting of Confidentiality (preventing unauthorized access through encryption, access control, and least privilege), Integrity (maintaining data accuracy and preventing tampering through hashing, digital signatures, and checksums), and Availability (ensuring authorized users have timely access through redundancy, backups, and DDoS mitigation)."
    },
    defenseInDepth: {
      title: "Defense in Depth",
      explanation: "A layered defensive architecture ensuring that if one security barrier is breached (such as perimeter firewalls), subsequent controls (endpoint detection, network segmentation, strong authentication, and user awareness) prevent total compromise."
    },
    phishing: {
      title: "Phishing Recognition & Defense",
      explanation: "Phishing relies on social engineering and deceptive cues. Always inspect the exact sender domain (not just display name), look for artificial urgency, hover over hyperlinks to inspect destination URLs, check for mismatched SSL/TLS certificates, and never enter credentials on links received unexpectedly."
    },
    passwordsMfa: {
      title: "Authentication & MFA",
      explanation: "Strong authentication requires multi-factor authentication (MFA/2FA) utilizing at least two distinct factors: something you know (passphrase), something you have (authenticator app or security key), or something you are (biometrics). Use password managers and avoid reusing credentials across accounts."
    },
    malware: {
      title: "Malware Defense",
      explanation: "Defending against ransomware, trojans, worms, and spyware requires continuous OS patching, principle of least privilege, disabling macro execution by default, deploying endpoint protection (EDR), and maintaining immutable offline backups."
    },
    zeroTrust: {
      title: "Zero Trust Architecture",
      explanation: "The security model based on the principle of 'Never Trust, Always Verify'. Every access request—regardless of whether it originates inside or outside the network perimeter—must be authenticated, authorized, and continuously validated before access is granted."
    },
    dosDdos: {
      title: "DoS vs. DDoS",
      explanation: "A denial-of-service (DoS) attack tries to make a service unavailable by overwhelming or exhausting resources from one main source. A distributed denial-of-service (DDoS) attack uses many systems at the same time, often a botnet, which makes the malicious traffic harder to filter. Defensive controls include monitoring, rate limiting, traffic filtering, CDN/DDoS protection, redundancy, and incident response."
    },
    sqlInjection: {
      title: "SQL Injection",
      explanation: "SQL injection happens when untrusted input is combined directly with a database query and changes the intended SQL logic. The main defense is parameterized queries or prepared statements, supported by input validation, least-privilege database accounts, secure error handling, and logging."
    },
    xss: {
      title: "Cross-Site Scripting (XSS)",
      explanation: "XSS occurs when untrusted content is rendered as executable script in a user's browser. Defenses include context-appropriate output encoding, safe DOM APIs, input validation, Content Security Policy, and avoiding dangerous HTML injection patterns."
    },
    incidentResponse: {
      title: "What To Do If You Suspect a Compromise",
      explanation: "Disconnect or isolate the affected device when practical, avoid deleting evidence, record what you observed, run trusted security scans, install updates, change important passwords from a known-clean device, enable MFA, review account sessions, and contact the appropriate IT or security team. For serious incidents, preserve evidence and follow the organization's incident-response process."
    },
    suspiciousWebsite: {
      title: "Suspicious Website Checks",
      explanation: "Check the exact domain spelling, HTTPS certificate warnings, unexpected redirects, unrealistic offers, urgent credential requests, copied branding, and unusual payment or download requests. Do not rely on the padlock alone; verify the domain and navigate to important services using a known bookmark or manually typed address."
    }
  },

  pages: {
    home: {
      url: "index.html",
      title: "Home / Overview",
      description: "Executive summary of Jovens' cybersecurity portfolio, core specializations, featured projects, and contact points."
    },
    about: {
      url: "about.html",
      title: "About Jovens Vilbrun",
      description: "Academic background at Kean University, completed coursework, career goals, technical skill matrix, and personal philosophy."
    },
    technology: {
      url: "technology.html",
      title: "Technology & Security Principles",
      description: "In-depth explorations of modern technology, ethical computing, defensive security systems, and industry perspectives."
    },
    cybersecurity: {
      url: "cybersecurity.html",
      title: "Cybersecurity Specialization & Project Proposal",
      description: "Cybersecurity awareness, defense fundamentals, threat mitigation, and the Phishing Awareness web application proposal."
    },
    threatModel: {
      url: "threat-model.html",
      title: "Assignment 2 - Website Threat Model",
      description: "A STRIDE-based threat model covering the website architecture, trust boundaries, assets, risks, and mitigations for the portfolio and Jovens AI."
    },
    phishingML: {
      url: "phishing-ml-project.html",
      title: "Computer Security Kaggle Project - Phishing URL Detection",
      description: "A machine-learning security project using a Kaggle phishing URL dataset, EDA, preprocessing, Logistic Regression, Random Forest, evaluation metrics, feature importance, and security interpretation."
    },
    assignment6: {
      url: "assignment6.html",
      title: "Assignment 6 - XSS Security & AI Research",
      description: "A controlled XSS security lab plus a research-oriented phishing detection experiment comparing a baseline Logistic Regression model with imbalance-aware improved methods."
    },
    assignment7: {
      url: "assignment7.html",
      title: "Assignment 7 - DoS/DDoS & Website Availability",
      description: "A safe public-dataset investigation using CIC-DDoS2019 to explain DoS/DDoS attacks, traffic-volume patterns, anomaly detection, and defensive controls that support website availability."
    },
    assignment8: {
      url: "assignment8.html",
      title: "Assignment 8 - Intrusion Detection & AI Website Control",
      description: "A browser-local security monitoring dashboard combined with Jovens AI natural-language and voice controls for authorized website actions and cybersecurity education."
    },
    assignment12: {
      url: "assignment12.html", title: "Assignment 12 - Final Research Paper & Project",
      description: "Final research paper, Kaggle dataset, coursework directory, results, course reflection and presentation walkthrough."
    },
    assignment11: {
      url: "assignment11.html",
      title: "Assignment 11 - Research Paper & Cross-Dataset Evaluation",
      description: "Six-page IEEE phishing URL research paper, dataset bias, domain-grouped evaluation, external generalization and statistical comparisons."
    },
    assignment9: {
      url: "assignment9.html",
      title: "Assignment 9 - Phishing Research & Model Comparison",
      description: "A real 10-model phishing URL classification experiment with a class-balanced stacking ensemble, robustness tests, academic related work, charts, and reproducible results."
    },
    lab1IdentitySecurity: {
      url: "lab1-identity-security.html",
      title: "Lab 1 - Identity & Security",
      description: "A Windows TCP/IP networking lab using ipconfig, ping, tracert, and ARP to examine IP configuration, routing, connectivity, DHCP, and address resolution."
    },
    lab6Steganography: { url: "lab6-steganography-easter-eggs.html", title: "Lab 6 - Steganography and Easter Eggs", description: "Harmless hidden message, website transfer, antivirus observations, extraction, Word commands and Edge Surf." },
    lab5PasswordCracking: {
      url: "lab5-password-cracking.html", title: "Lab 5 - Password Cracking",
      description: "Reported results from three authorized synthetic password-security experiments and defensive lessons."
    },
    lab4PortScanning: {
      url: "lab4-port-scanning-vulnerabilities.html", title: "Lab 4 - Port Scanning & System Vulnerability",
      description: "Nmap discovery and TCP scans, Wireshark analysis, CVE research, Windows audit policies and Nessus findings."
    },
    lab3NetworkTransport: {
      url: "lab3-network-transport-applications.html",
      title: "Lab 3 - Network Transport & Applications",
      description: "A Wireshark-based networking lab examining ARP, ICMP, DNS over UDP, TCP headers, Telnet/SSH/SFTP connection attempts, HTTPS/TLS traffic, and email security concepts."
    },
    sqlInjectionLab: {
      url: "sql-injection-lab.html",
      title: "Assignment 5 - SQL Injection Lab",
      description: "A controlled educational comparison of vulnerable and secure SQL handling using input validation, parameterized queries, prepared statements, and secure database access."
    }
  }
};

/**
 * Intelligent intent matching for the Jovens AI assistant
 * Returns { answer, action, actionData, category }
 */
function findPortfolioAnswer(rawQuery) {
  if (!rawQuery || typeof rawQuery !== "string") {
    return {
      answer: "I am ready to assist. You can ask me about Jovens' background, coursework, cybersecurity projects, or tell me to change the site theme!",
      category: "prompt"
    };
  }

  const query = rawQuery.trim().toLowerCase();

  // 1. Check for Navigation Intents
  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(home|main|overview)/i.test(query) || query === "home") {
    return {
      answer: "Navigating to the Home page...",
      action: "navigate",
      actionData: { url: "index.html", pageName: "Home" },
      category: "navigation"
    };
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(about|bio|background|who is jovens|education)/i.test(query) || query === "about" || query === "about me") {
    return {
      answer: "Navigating to the About Me page...",
      action: "navigate",
      actionData: { url: "about.html", pageName: "About Me" },
      category: "navigation"
    };
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(tech|technology|systems|principles|questions)/i.test(query) || query === "technology" || query === "tech") {
    return {
      answer: "Navigating to the Technology page...",
      action: "navigate",
      actionData: { url: "technology.html", pageName: "Technology" },
      category: "navigation"
    };
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(cyber|cybersecurity|security|project|phishing)/i.test(query) || query === "cybersecurity" || query === "cyber") {
    return {
      answer: "Navigating to the Cybersecurity page...",
      action: "navigate",
      actionData: { url: "cybersecurity.html", pageName: "Cybersecurity" },
      category: "navigation"
    };
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(threat model|threat-model|stride|assignment 2)/i.test(query) || query === "threat model" || query === "stride") {
    return {
      answer: "Navigating to the Threat Model page...",
      action: "navigate",
      actionData: { url: "threat-model.html", pageName: "Threat Model" },
      category: "navigation"
    };
  }


  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(secure architecture|web architecture|assignment 3|architecture)/i.test(query) || query === "secure architecture" || query === "assignment 3") {
    return {
      answer: "Opening Jovens' **Secure Web Architecture** page.",
      action: "navigate",
      actionData: { url: "secure-architecture.html", pageName: "Secure Web Architecture" },
      category: "navigation"
    };
  }

  if (/\b(secure web architecture|secure architecture|assignment 3|frontend|web server|application layer|session management|input validation)\b/i.test(query)) {
    return {
      answer: "Jovens' **Secure Web Architecture** page explains a proposed secure design for the portfolio and Jovens AI. It covers the frontend, Netlify web hosting, a backend/application layer, database, authentication, authorization, HTTPS encryption, secure sessions, and input validation. The page also explains how each security control protects the system.",
      category: "secure-architecture"
    };
  }

  if (/\b(threat model|stride|threat modeling|assignment 2|security threats)\b/i.test(query)) {
    return {
      answer: "Jovens' **Threat Model** uses the **STRIDE** framework to analyze the portfolio and Jovens AI. It documents the system architecture, trust boundaries, important assets, and threats including XSS, API-key exposure, prompt injection, unauthorized modification, information leakage, denial of service, voice privacy, and malicious commands. Each threat includes a risk level and mitigation strategy. You can open the full page from the navigation bar.",
      category: "threat-model"
    };
  }


  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(phishing ml|machine learning project|kaggle project|phishing project)/i.test(query) || query === "phishing ml" || query === "kaggle project") {
    return {
      answer: "Opening Jovens' **Phishing URL Detection ML Project** page.",
      action: "navigate",
      actionData: { url: "phishing-ml-project.html", pageName: "Phishing ML Project" },
      category: "navigation"
    };
  }

  if (/\b(phishing ml|machine learning|logistic regression|random forest|kaggle dataset|phishing url detection|roc-auc|confusion matrix)\b/i.test(query)) {
    return {
      answer: "Jovens' **Phishing URL Detection** project analyzes 160,064 Kaggle URL records using EDA, preprocessing, Logistic Regression, and Random Forest. The page reports precision, recall, F1-score, ROC-AUC, confusion matrices, false-positive/false-negative meaning, feature importance, and an important limitation: the dataset contains unusually strong class-separation patterns, so perfect test scores should not be assumed to represent real-world performance.",
      category: "phishing-ml"
    };
  }


  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(assignment 6|xss lab|xss security|ai research|research experiment)/i.test(query) || query === "assignment 6" || query === "xss lab") {
    return {
      answer: "Opening Jovens' **Assignment 6: XSS Security & AI Research** page.",
      action: "navigate",
      actionData: { url: "assignment6.html", pageName: "Assignment 6" },
      category: "navigation"
    };
  }

  if (/\b(assignment 6|cross-site scripting|xss|output encoding|research baseline|research improvement|ablation)\b/i.test(query)) {
    return {
      answer: "Jovens' **Assignment 6** combines two security research components. The XSS section safely demonstrates input validation, output encoding, and secure handling of user-generated content without executing submitted code. The AI research section uses the phishing URL dataset to compare a simple Logistic Regression baseline with expanded, class-balanced Logistic Regression and Random Forest methods under the same stratified test split. It also includes an ablation test and discusses why strong dataset signals limit real-world generalization.",
      category: "assignment6"
    };
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(assignment 7|ddos|dos attack|website availability|availability lab)/i.test(query) || query === "assignment 7" || query === "ddos") {
    return {
      answer: "Opening Jovens' **Assignment 7: DoS/DDoS & Website Availability** page.",
      action: "navigate",
      actionData: { url: "assignment7.html", pageName: "DoS/DDoS & Website Availability" },
      category: "navigation"
    };
  }

  if (/\b(assignment 7|website availability|cic-ddos2019|network traffic anomaly)\b/i.test(query)) {
    return {
      answer: "Jovens' **Assignment 7** uses the public CIC-DDoS2019 dataset to compare benign and DDoS traffic patterns, discuss traffic volume and abnormal behavior, and explain how statistical analysis, anomaly detection, and machine learning can support defensive detection. The page also connects detection to rate limiting, filtering, CDN/DDoS protection, monitoring, and website availability. No live attack traffic is generated.",
      category: "assignment7"
    };
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(assignment 8|intrusion detection|security dashboard|security monitoring|ai control)/i.test(query) || query === "assignment 8" || query === "security dashboard") {
    return {
      answer: "Opening Jovens' **Assignment 8: Intrusion Detection & AI Website Control** page.",
      action: "navigate",
      actionData: { url: "assignment8.html", pageName: "Assignment 8" },
      category: "navigation"
    };
  }

  if (/\b(assignment 8|intrusion detection|security monitoring|security dashboard|threat level|failed login|suspicious ip|website control|voice command)\b/i.test(query)) {
    return {
      answer: "Jovens' **Assignment 8** combines a browser-local security monitoring dashboard with **Jovens AI**. The dashboard summarizes login attempts, failed logins, safe synthetic suspicious-IP events, detected attack patterns, security events, and a calculated threat level. Jovens AI supports typed and voice commands for authorized website actions such as changing appearance, playing the cybersecurity training video, navigating pages, and demonstrating safe suspicious-event detection. The dashboard does not collect real visitor IP addresses or monitor external networks.",
      category: "assignment8"
    };
  }


  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(assignment 12|final project|final presentation)/i.test(query) || query === "assignment 12" || query === "final project") {
    return {answer: "Opening Assignment 12: Final Research Paper & Project.", action: "navigate", actionData: {url: "assignment12.html", pageName: "Assignment 12"}, category: "navigation"};
  }
  if (/\b(assignment 12|final project|final presentation|course reflection)\b/i.test(query)) {
    return {answer: "Assignment 12 brings together the final six-page research paper, selected Kaggle dataset, semester coursework, research findings, course reflection, and presentation walkthrough. The paper reports 81.55% internal and 40.46% external balanced accuracy for CBSE; external results remain conditional on inferred labels.", category: "assignment12"};
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(assignment 11|research paper|cross-dataset|phishing research|cbse)/i.test(query) && !/assignment 9/i.test(query) || query === "assignment 11") {
    return {answer: "Opening Assignment 11: Research Paper & Cross-Dataset Evaluation.", action: "navigate", actionData: {url: "assignment11.html", pageName: "Assignment 11"}, category: "navigation"};
  }
  if (/\b(assignment 11|research paper|cross-dataset|phishing research|cbse|stacking ensemble)\b/i.test(query) && !/assignment 9/i.test(query)) {
    return {answer: "Assignment 11 evaluates CBSE and ten baselines using domain-grouped PhiUSIIL URLs and an independent external cohort. CBSE reaches 81.55% internal balanced accuracy, comparable to LightGBM, but only 40.46% external balanced accuracy with 98.95% FPR under the inferred label mapping. No meaningful stacking advantage is established. The six-page paper and measured results are on Assignment 11.", category: "assignment11"};
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(assignment 9|phishing research|model comparison|cbse|stacking ensemble)/i.test(query) || query === "assignment 9") {
    return {
      answer: "Opening Jovens' **Assignment 9: Phishing Research & Model Comparison** page.",
      action: "navigate",
      actionData: { url: "assignment9.html", pageName: "Assignment 9" },
      category: "navigation"
    };
  }

  if (/\b(assignment 9|cbse|class-balanced stacking|10 models|model comparison|phishing research|robustness test)\b/i.test(query)) {
    return {
      answer: "Jovens' **Assignment 9** expands the phishing project into a real research experiment. Ten traditional classifiers were compared on the same stratified split, and a proposed **Class-Balanced Stacking Ensemble (CBSE)** combined Logistic Regression, Random Forest, and LightGBM. Eight baselines and CBSE scored perfectly on the full-feature test split, but the research found that the dataset is unusually separable. In a harder five-feature robustness test, CBSE achieved about **99.62% accuracy, 99.81% F1, and 0% false-positive rate**. The page explains why those results still require cross-dataset validation.",
      category: "assignment9"
    };
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(lab 6|steganography|easter eggs)/i.test(query) || query === "lab 6") {
    return { answer: "Opening Lab 6: Steganography and Easter Eggs.", action: "navigate", actionData: { url: "lab6-steganography-easter-eggs.html", pageName: "Lab 6: Steganography and Easter Eggs" }, category: "navigation" };
  }
  if (/\b(lab 6|steganography lab|easter eggs)\b/i.test(query)) {
    return { answer: "Lab 6 embedded a harmless test message, transferred the image through GitHub Pages and recovered the matching text. Defender reported zero threats in one file; no email warning was reported. Four Word commands and Edge Surf were also demonstrated.", category: "lab6" };
  }
  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(lab 5|password cracking)/i.test(query) || query === "lab 5") {
    return { answer: "Opening Lab 5: Password Cracking.", action: "navigate", actionData: { url: "lab5-password-cracking.html", pageName: "Lab 5: Password Cracking" }, category: "navigation" };
  }
  if (/\b(lab 5|password cracking lab)\b/i.test(query)) {
    return { answer: "Lab 5 reports three controlled experiments on four synthetic accounts. All four test passwords were recovered in each experiment in under one second. These results apply only to the small synthetic dataset, not real-world password recovery.", category: "lab5" };
  }
  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(lab 4|port scanning|vulnerability lab)/i.test(query) || query === "lab 4") {
    return { answer: "Opening Lab 4: Port Scanning & System Vulnerability.", action: "navigate", actionData: { url: "lab4-port-scanning-vulnerabilities.html", pageName: "Lab 4: Port Scanning & System Vulnerability" }, category: "navigation" };
  }
  if (/\b(lab 4|port scanning|nessus|tcp connect scan|syn scan|vulnerability lab)\b/i.test(query)) {
    return { answer: "Lab 4 documents six active hosts, seven open TCP ports, four filtered and 989 closed ports in both scans. The TCP Connect scan took 3.58 seconds and the SYN scan took 3.10 seconds. The Nessus report recorded 69 findings: one medium and 68 informational. Lab 4 also covers CVE research and Windows audit policy comparisons.", category: "lab4" };
  }
  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(lab 1|identity and security|identity security|ipconfig|traceroute|arp lab)/i.test(query) || query === "lab 1" || query === "identity and security") {
    return {
      answer: "Opening Jovens' **Lab 1: Identity & Security** page.",
      action: "navigate",
      actionData: { url: "lab1-identity-security.html", pageName: "Lab 1: Identity & Security" },
      category: "navigation"
    };
  }

  if (/\b(lab 1|identity and security|ipconfig|tracert|traceroute|arp cache|subnet mask|default gateway|dhcp)\b/i.test(query)) {
    return {
      answer: "Jovens' **Lab 1: Identity & Security** is a hands-on Windows networking lab using **ipconfig, ping, tracert, and ARP**. The page documents his IP configuration, DHCP settings, ping timing and TTL, Kean and Google traceroute observations, and ARP-cache results, then explains how these tools support troubleshooting and network security.",
      category: "lab1"
    };
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(lab 3|network transport|network applications|wireshark lab|transport lab)/i.test(query) || query === "lab 3") {
    return {
      answer: "Opening Jovens' **Lab 3: Network Transport & Applications** page.",
      action: "navigate",
      actionData: { url: "lab3-network-transport-applications.html", pageName: "Lab 3: Network Transport & Applications" },
      category: "navigation"
    };
  }

  if (/\b(lab 3|network transport|network applications|arp request|icmp echo|dns udp|telnet port|sftp timeout|tcp retransmission|tlsv1\.2)\b/i.test(query)) {
    return {
      answer: "Jovens' **Lab 3: Network Transport & Applications** uses Wireshark to analyze ARP and ICMP during a gateway ping, DNS over UDP, TCP and UDP header differences, Telnet and SSH/SFTP connection attempts, HTTPS/TLS traffic, and email-security risks. The lab also documents that the Kean obi2 Telnet/SSH/SFTP connections timed out, while Wireshark still captured useful TCP connection-attempt evidence.",
      category: "lab3"
    };
  }

  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(sql injection|sql lab|injection lab|assignment 5)/i.test(query) || query === "sql injection lab" || query === "assignment 5") {
    return {
      answer: "Opening Jovens' **SQL Injection Lab** page.",
      action: "navigate",
      actionData: { url: "sql-injection-lab.html", pageName: "SQL Injection Lab" },
      category: "navigation"
    };
  }

  if (/\b(sql injection|parameterized quer(y|ies)|prepared statement|secure database access|assignment 5)\b/i.test(query)) {
    return {
      answer: "Jovens' **SQL Injection Lab** compares a vulnerable query-building pattern with a secure implementation. The lab demonstrates input validation, parameterized queries, prepared statements, and least-privilege database access in a controlled simulation that does not connect to a real database.",
      category: "sql-injection-lab"
    };
  }

  // 2. Check for Theme Control Intents
  const themeMatches = [
    { pattern: /\b(theme.*(matrix|green|terminal|hacker)|(matrix|green).*theme)\b/i, theme: "matrix", name: "Matrix Hacker Green" },
    { pattern: /\b(theme.*(purple|neon purple|cyberpunk|synthwave)|(purple).*theme)\b/i, theme: "purple", name: "Cyberpunk Purple" },
    { pattern: /\b(theme.*(red|alert|crimson|danger)|(red|alert|crimson).*theme)\b/i, theme: "red-alert", name: "Red Alert Emergency" },
    { pattern: /\b(theme.*(ice|arctic|frost|cyan|light blue)|(ice|arctic|frost).*theme)\b/i, theme: "ice", name: "Arctic Ice Cyber" },
    { pattern: /\b(theme.*(gold|amber|yellow|batman gold)|(gold|amber).*theme)\b/i, theme: "gold", name: "Gotham Gold Luxury" },
    { pattern: /\b(theme.*(gotham|default|blue|original|reset|standard)|(gotham|default|blue).*theme)\b/i, theme: "gotham", name: "Gotham Night (Default)" }
  ];

  for (const tm of themeMatches) {
    if (tm.pattern.test(query) || query === `make it ${tm.theme}` || query === `set theme to ${tm.theme}`) {
      return {
        answer: `Applied the **${tm.name}** theme across the Batcomputer terminal. You can switch to any other theme anytime!`,
        action: "change_theme",
        actionData: { theme: tm.theme, name: tm.name },
        category: "theme"
      };
    }
  }

  // 3. Knowledge Matching: Identity & Background
  if (/\b(who (is|are)|tell me about (jovens|yourself|him)|who made this|who created|portfolio owner)\b/i.test(query)) {
    return {
      answer: `**${PORTFOLIO_KNOWLEDGE.profile.name}** is a senior undergraduate Information Technology student at **${PORTFOLIO_KNOWLEDGE.profile.university}** concentrating in **${PORTFOLIO_KNOWLEDGE.profile.concentration}**, based in ${PORTFOLIO_KNOWLEDGE.profile.location}.\n\nHe is building skills in cybersecurity, networking, Linux, programming, and user awareness through coursework and hands-on projects.`,
      category: "profile"
    };
  }

  // University & Education
  if (/\b(school|university|college|kean|degree|major|concentration|education|senior|graduation)\b/i.test(query)) {
    return {
      answer: `Jovens attends **${PORTFOLIO_KNOWLEDGE.profile.university}** as a **${PORTFOLIO_KNOWLEDGE.profile.status}** pursuing a **${PORTFOLIO_KNOWLEDGE.profile.degree}** with a concentration in **${PORTFOLIO_KNOWLEDGE.profile.concentration}**.\n\nHis academic curriculum blends hands-on networking, programming, data structures, and computer security principles.`,
      category: "education"
    };
  }

  // Coursework
  if (/\b(course|courses|class|classes|coursework|subjects|studies)\b/i.test(query)) {
    const list = PORTFOLIO_KNOWLEDGE.coursework.map(c => `• ${c}`).join("\n");
    return {
      answer: `Here is the relevant coursework completed & ongoing by Jovens Vilbrun at Kean University:\n\n${list}\n\nThese courses build a foundation spanning software engineering, system architecture, database security, and network administration.`,
      category: "coursework"
    };
  }

  // Career Goals & Aspirations
  if (/\b(career|job|goal|aspirations|future|work|role|soc|analyst|hire)\b/i.test(query)) {
    return {
      answer: `Jovens is targeting roles in **Cyber Defense**, specifically:\n\n• **Security Operations Center (SOC) Analyst** (Tier 1 / Tier 2)\n• **Incident Responder & Threat Triage Specialist**\n• **Information Security Associate / Defensive Engineer**\n\nHe is passionate about monitoring real-time telemetry, analyzing anomalous traffic, investigating security alerts, and hardening systems.`,
      category: "career"
    };
  }

  // Skills & Technologies
  if (/\b(skill|skills|technologies|tools|languages|python|javascript|linux|wireshark|sql|powershell|bash)\b/i.test(query)) {
    const secList = PORTFOLIO_KNOWLEDGE.skills.security.map(s => `• ${s}`).join("\n");
    const techList = PORTFOLIO_KNOWLEDGE.skills.technical.map(s => `• ${s}`).join("\n");
    const sysList = PORTFOLIO_KNOWLEDGE.skills.systems.map(s => `• ${s}`).join("\n");
    return {
      answer: `Here is a summary of Jovens' core skill sets:\n\n**Cybersecurity & Defense:**\n${secList}\n\n**Languages & Development:**\n${techList}\n\n**Systems & Networking:**\n${sysList}`,
      category: "skills"
    };
  }

  // Projects & Proposals
  if (/\b(travel|destination|travel guide|itinerary|trip|budget table)\b/i.test(query)) {
    const proj = PORTFOLIO_KNOWLEDGE.projects[0];
    return {
      answer: `**${proj.title}** is Jovens' HTML and CSS travel website.\n\n• **Purpose:** ${proj.objective}\n• **Features:** ${proj.deliverables.join(", ")}\n• **Technologies:** ${proj.technologies.join(", ")}`,
      category: "projects"
    };
  }

  if (/\b(project|projects|capstone|web app|application|game)\b/i.test(query)) {
    const items = PORTFOLIO_KNOWLEDGE.projects.map(p => `• **${p.title}** — ${p.objective}`).join("\n");
    return {
      answer: `Jovens' featured projects include:\n\n${items}`,
      category: "projects"
    };
  }

  // CIA Triad
  if (/\b(cia|triad|confidentiality|integrity|availability)\b/i.test(query)) {
    return {
      answer: `**${PORTFOLIO_KNOWLEDGE.cyberConcepts.ciaTriad.title}:**\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.ciaTriad.explanation}`,
      category: "concepts"
    };
  }

  // Phishing Recognition
  if (/\b(phishing|scam|suspicious email|fake link|social engineering|spoof)\b/i.test(query)) {
    return {
      answer: `**${PORTFOLIO_KNOWLEDGE.cyberConcepts.phishing.title}:**\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.phishing.explanation}`,
      category: "concepts"
    };
  }

  // Passwords & MFA
  if (/\b(password|passwords|mfa|2fa|authentication|credential)\b/i.test(query)) {
    return {
      answer: `**${PORTFOLIO_KNOWLEDGE.cyberConcepts.passwordsMfa.title}:**\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.passwordsMfa.explanation}`,
      category: "concepts"
    };
  }

  // Malware & Ransomware
  if (/\b(malware|virus|ransomware|trojan|worm|spyware)\b/i.test(query)) {
    return {
      answer: `**${PORTFOLIO_KNOWLEDGE.cyberConcepts.malware.title}:**\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.malware.explanation}`,
      category: "concepts"
    };
  }

  // Zero Trust & Network Security
  if (/\b(zero trust|network security|firewall|wireshark|defense in depth)\b/i.test(query)) {
    return {
      answer: `**${PORTFOLIO_KNOWLEDGE.cyberConcepts.zeroTrust.title}:**\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.zeroTrust.explanation}\n\nPaired with **${PORTFOLIO_KNOWLEDGE.cyberConcepts.defenseInDepth.title}**:\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.defenseInDepth.explanation}`,
      category: "concepts"
    };
  }

  // DoS / DDoS
  if (/\b(difference between dos and ddos|dos vs ddos|what is ddos|what is dos|denial[- ]of[- ]service|distributed denial[- ]of[- ]service)\b/i.test(query)) {
    return { answer: `**${PORTFOLIO_KNOWLEDGE.cyberConcepts.dosDdos.title}:**\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.dosDdos.explanation}`, category: "concepts" };
  }

  // SQL injection
  if (/\b(what is sql injection|sql injection|prepared statements?|parameterized quer(y|ies))\b/i.test(query)) {
    return { answer: `**${PORTFOLIO_KNOWLEDGE.cyberConcepts.sqlInjection.title}:**\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.sqlInjection.explanation}`, category: "concepts" };
  }

  // XSS
  if (/\b(what is xss|cross[- ]site scripting|xss attack|output encoding)\b/i.test(query)) {
    return { answer: `**${PORTFOLIO_KNOWLEDGE.cyberConcepts.xss.title}:**\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.xss.explanation}`, category: "concepts" };
  }

  // Incident response
  if (/\b(suspect.*(hacked|compromised)|computer.*hacked|account.*hacked|what should i do.*hacked|incident response)\b/i.test(query)) {
    return { answer: `**${PORTFOLIO_KNOWLEDGE.cyberConcepts.incidentResponse.title}:**\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.incidentResponse.explanation}`, category: "concepts" };
  }

  // Suspicious sites / personal information
  if (/\b(suspicious website|fake website|identify.*website|is a website safe|protect personal information|personal information online)\b/i.test(query)) {
    return { answer: `**${PORTFOLIO_KNOWLEDGE.cyberConcepts.suspiciousWebsite.title}:**\n${PORTFOLIO_KNOWLEDGE.cyberConcepts.suspiciousWebsite.explanation}\n\nAlso minimize the personal information you share publicly, use unique passwords and MFA, review privacy settings, and avoid sending sensitive information through unexpected links or messages.`, category: "concepts" };
  }

  // Contact Info
  if (/\b(contact|email|reach|hire|linkedin|github|location|address)\b/i.test(query)) {
    return {
      answer: `You can connect with Jovens Vilbrun through:\n\n• **Location:** ${PORTFOLIO_KNOWLEDGE.profile.location}\n• **Institution:** ${PORTFOLIO_KNOWLEDGE.profile.university}\n• **Quick Action:** Use the Contact form on the [Home](index.html) page or connect on [LinkedIn](https://linkedin.com) and [GitHub](https://github.com).`,
      category: "contact"
    };
  }

  // Batman / Gotham Theme inquiries
  if (/\b(batman|gotham|dark knight|batcomputer|theme)\b/i.test(query)) {
    return {
      answer: `This website features a high-tech Cyber-Gotham Operations aesthetic inspired by the Batcomputer and modern defensive SOCs. It provides 6 responsive theme colorways! Try telling me:\n\n• *"Change theme to Matrix"*\n• *"Make it Purple"*\n• *"Set theme to Red Alert"*\n• *"Switch to Ice theme"*\n• *"Use Gold theme"*\n• *"Reset to Gotham default"*`,
      category: "theme"
    };
  }


  // AI Digital Person
  if (/\b(go to|take me to|navigate to|open|show me|visit|switch to)\b.*(digital person|ai avatar|avatar generator|part 3)/i.test(query) || query === "digital person" || query === "ai digital person") {
    return {
      answer: "Opening the AI Digital Person page, where you can upload a photo, generate an avatar, talk to it, ask questions, and receive spoken answers.",
      action: "navigate",
      actionData: { url: "digital-person.html", pageName: "AI Digital Person" },
      category: "digital-person"
    };
  }

  if (/\b(ai digital person|digital person|avatar generator|upload photo|generate avatar|part 3)\b/i.test(query)) {
    return {
      answer: "The **AI Digital Person** page demonstrates the required workflow: **Upload Photo → Generate Digital Person → Talk → Ask Questions → Receive Answers**. It supports photo upload, AI-avatar generation when the secure image endpoint is configured, speech-to-text, local/Gemini question answering, and spoken responses.",
      category: "digital-person"
    };
  }
  // 4. Default Local Knowledge Fallback
  return {
    answer: `I don't have that specific detail in Jovens' local portfolio knowledge base yet, but I can help you with:\n\n• **Jovens' Background & Career Goals** (Senior at Kean University concentrating in Cybersecurity)\n• **Relevant Coursework & Skills** (Networking, Python, Security Labs)\n• **Featured Projects** (Travel Destination Guide, Budget Buddy, and Lava Leap)\n• **Cybersecurity Fundamentals** (CIA Triad, Zero Trust, Malware prevention)\n• **Website Control** (Change themes or navigate to any page)\n\n*(Tip: If an external AI endpoint is connected, general web and threat intelligence queries can also be routed!)*`,
    category: "fallback"
  };
}

// Export for module or browser environments
if (typeof module !== "undefined" && module.exports) {
  module.exports = { PORTFOLIO_KNOWLEDGE, findPortfolioAnswer };
}


// Browser globals for Jovens AI integration
if (typeof window !== "undefined") {
  window.PORTFOLIO_KNOWLEDGE = PORTFOLIO_KNOWLEDGE;
  window.findPortfolioAnswer = findPortfolioAnswer;
}


// Login page knowledge
window.PORTFOLIO_LOGIN_INFO = {
  page: "login.html",
  purpose: "A secure authentication demo page showing how login would fit into the portfolio's proposed web architecture.",
  note: "The current static portfolio does not use a real authentication backend or store passwords."
};
