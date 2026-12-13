/** Everything here comes from the resume. Edit this file to update the site. */
export const PROFILE = {
  name: "Harsh Singh",
  email: "harsh.singh5722@gmail.com",
  github: "https://github.com/theharsh88",
  linkedin: "https://www.linkedin.com/in/harsh-singh-862b862a7",
  location: "Bhubaneswar, Odisha, India",
  summary:
    "B.Tech Computer Science student (2023–2027) with expertise in Python, machine learning and SQL analytics. I work on full-stack development, CI/CD automation, REST API design and containerised deployments.",
}

export const SKILLS = [
  ["Languages", "Python, SQL, JavaScript, C"],
  ["Backend", "FastAPI, SQLAlchemy, REST API design"],
  ["Databases", "MySQL, SQLite, relational design, query optimisation"],
  ["Data & ML", "Pandas, NumPy, Scikit-learn, statistics, EDA"],
  ["DevOps", "Git, GitHub Actions, Docker, Docker Compose, GHCR, CI/CD"],
  ["Testing & quality", "Pytest, pytest-cov, Ruff, Black, MyPy, Trivy, pip-audit"],
  ["Frontend & viz", "HTML5, CSS3, JavaScript, Matplotlib, Seaborn, Prometheus metrics"],
]

export const PROJECTS = [
  {
    title: "TaskFlow: CI/CD pipeline with automated rollback",
    stack: ["Python", "FastAPI", "Docker", "GitHub Actions", "GHCR", "Trivy"],
    points: [
      "Dockerised FastAPI REST API with SQLAlchemy, SQLite, input validation, structured logging and health checks.",
      "Pipeline with linting, MyPy, tests at 80% enforced coverage, dependency audits and container scanning.",
      "Digest-based deploys with manual approval, smoke tests and automatic rollback on high error rates.",
    ],
    note: "Developed in collaboration with AI assistance",
  },
  {
    title: "Product funnel and retention analysis",
    stack: ["Python", "SQL", "Statistics", "Dashboard"],
    points: [
      "SQL CTEs and window functions over 8,724 events from 1,800 users to find conversion drop-offs.",
      "Month-1 cohort retention by acquisition channel and device type.",
      "Interactive dashboard with channel, device and date filters, plus A/B test hypotheses.",
    ],
    note: "Developed in collaboration with AI assistance",
  },
  {
    title: "House price prediction",
    stack: ["Scikit-learn", "Pandas", "NumPy", "Seaborn"],
    points: [
      "Compared SVM, Random Forest and Linear Regression on 2,919 records with 13 features.",
      "EDA, null handling, one-hot encoding and feature engineering.",
      "Best result from the SVM, with a MAPE of about 0.187.",
    ],
  },
  {
    title: "Personal finance tracker",
    stack: ["HTML5", "CSS3", "JavaScript", "MySQL"],
    points: [
      "Full-stack app to track income, expenses and spending patterns by category.",
      "Responsive interface with chart-based spending analysis.",
      "MySQL schema for transactions, categories and user data.",
    ],
  },
]

export const EDUCATION = [
  ["2023 – 2027", "B.Tech, Computer Science and Engineering", "Institute of Technical Education and Research"],
  ["2023", "Class 12 (CBSE)", "DAV Public School, Bistupur, Jamshedpur"],
  ["2021", "Class 10 (CBSE)", "DAV Public School, Bistupur, Jamshedpur"],
]

export const CERTS = [
  ["Jun 2025", "Developing Sites for the Web (MDL-262)", "IBM SkillsBuild"],
  ["Jun 2025", "Software Engineering Job Simulation", "Accenture, via Forage"],
  ["Jun 2025", "Software Engineering Job Simulation", "JPMorgan Chase & Co., via Forage"],
  ["Dec 2025", "Expert Talk: SQL vs NoSQL Databases", "Pod.ai"],
  ["Nov 2025", "Campus Quiz, Prelims Level 1 (participant)", "Tata Crucible"],
  ["5th sem", "Outstanding grade in Machine Learning", "University coursework"],
]
