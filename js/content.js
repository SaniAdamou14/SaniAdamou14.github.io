/* Single source of truth for all portfolio copy, bilingual FR/EN. */
const CONTENT = {
  en: {
    meta: {
      title: "Mahamane Sani Adamou Mahamane - Software Developer & CS Candidate",
      description: "Full-stack developer and Computer Science candidate (3.97/4.00 GPA) specializing in secure software, AI/ML and identity & access management. Seeking a funded master's or PhD starting in 2027."
    },
    nav: { about: "About", experience: "Experience", education: "Education", skills: "Skills", projects: "Projects", research: "Research", certifications: "Certifications", contact: "Contact" },
    hero: {
      kicker: "Niamey, Niger",
      name: "Mahamane Sani Adamou Mahamane",
      role: "Junior Full-Stack Software Developer · B.S. Computer Science Candidate",
      tagline: "Building secure, production software - and researching AI, cybersecurity and distributed systems along the way.",
      badges: ["3.97/4.00 GPA", "Cisco Ethical Hacker", "RAG · RL · ML"],
      ctaProjects: "View Projects",
      ctaContact: "Get in Touch",
      scroll: "Scroll"
    },
    about: {
      heading: "About",
      kicker: "Profile",
      paragraphs: [
        "Computer Science candidate with a 3.97/4.00 GPA and two years of continuous full-stack development experience. Progressed from Full-Stack Developer Intern at Gabera Foundation to Junior Full-Stack Software Developer at Gabera Software Solutions SARL.",
        "Combines production software engineering, cybersecurity training, identity and access management experience, and applied projects in retrieval-augmented generation, reinforcement learning and machine learning.",
        "Currently seeking a fully or substantially funded, research-oriented master's or PhD program beginning in 2027 - in cybersecurity, artificial intelligence, software engineering, data science, or distributed/cloud systems."
      ],
      facts: [
        { label: "Nationality", value: "Nigerien" },
        { label: "Based in", value: "Niamey, Niger" },
        { label: "Languages", value: "French & Zarma (native) · English C1 · Hausa (basic)" },
        { label: "Interests", value: "Secure systems · AI security · RAG · distributed systems · African tech" }
      ]
    },
    experience: {
      heading: "Experience",
      kicker: "Career",
      items: [
        {
          role: "Junior Full-Stack Software Developer",
          org: "Gabera Software Solutions SARL",
          period: "Feb 2026 - Present",
          bullets: [
            "Develop and maintain business applications using C#, .NET, Angular, TypeScript, SQL and Azure-related technologies.",
            "Contribute to identity and access management using Microsoft Entra ID, SSO, claims and role-based authorization.",
            "Designed and built an HR and RFID attendance platform covering employee records, leave, payroll, performance and support tickets.",
            "Delivered API, desktop and mobile components for a live passenger-processing platform with QR-code verification and offline continuity."
          ]
        },
        {
          role: "Full-Stack Developer Intern",
          org: "Gabera Foundation",
          period: "Aug 2024 - Jan 2026",
          bullets: [
            "Developed frontend and backend features, integrated APIs, fixed defects, tested releases and supported deployments."
          ]
        },
        {
          role: "Volunteer Peer Mentor",
          org: "Samaria Digital Center",
          period: "Feb 2025 - May 2025",
          bullets: [
            "Supported two learners in PHP, MySQL and debugging, helping them approach technical problems more independently."
          ]
        },
        {
          role: "Technology Intern",
          org: "ADN",
          period: "~3 months",
          bullets: []
        }
      ]
    },
    education: {
      heading: "Education",
      kicker: "Academics",
      items: [
        {
          degree: "Bachelor of Science, Computer Science",
          school: "University of the People - Online, USA",
          period: "Nov 2025 - Expected Jan 2027",
          detail: "Cumulative GPA 3.97/4.00. English-medium program. Coursework: data structures & algorithms, operating systems, databases, networking, web development, software engineering, cybersecurity, artificial intelligence, discrete mathematics, calculus, statistics."
        },
        {
          degree: "Scientific Baccalaureate, Series D",
          school: "CSP Mission Catholique CLAB - Niamey, Niger",
          period: "2024",
          detail: ""
        }
      ]
    },
    skills: {
      heading: "Skills",
      kicker: "Toolbox",
      groups: [
        { name: "Programming", items: ["C#", "Python", "JavaScript", "TypeScript", "PHP", "SQL", "C++", "Java", "HTML/CSS"] },
        { name: "Frameworks & UI", items: [".NET", "ASP.NET Core", "Angular", "WPF", ".NET MAUI", "Entity Framework"] },
        { name: "AI & Data", items: ["PyTorch", "Scikit-learn", "LangChain", "FAISS", "Sentence Transformers", "Pandas", "NumPy", "Matplotlib", "RAG", "Reinforcement Learning"] },
        { name: "Security & Identity", items: ["Microsoft Entra ID", "Microsoft Graph", "SSO", "IAM", "RBAC", "JWT", "Argon2id", "Claims & Roles", "Endpoint Security", "Network Defense", "Threat Management"] },
        { name: "Databases", items: ["PostgreSQL", "MySQL", "Relational Modeling"] },
        { name: "Cloud & DevOps", items: ["Azure Fundamentals", "Git", "GitHub", "GitLab", "Azure DevOps", "Docker Fundamentals", "Linux"] }
      ]
    },
    projects: {
      heading: "Projects",
      kicker: "Selected Work",
      filters: { all: "All", professional: "Professional", ai: "AI & ML", security: "Security" },
      items: [
        {
          title: "AuthGuard",
          category: "security",
          tags: ["C#", "ASP.NET Core", "Angular", "JWT", "Argon2id"],
          desc: "A from-scratch authentication API and Angular client: Argon2id password hashing with a Have I Been Pwned breach check, JWT access tokens with rotating refresh tokens and reuse detection, role-based authorization with self-service first-admin setup, account lockout, rate limiting, TOTP multi-factor authentication with recovery codes, and a full security audit log. 137 automated tests: 105 unit tests (service layer, configuration, health checks) and 32 integration tests driving the real API over HTTP. Built to demonstrate real security engineering decisions, not just framework defaults - every choice is documented and defensible.",
          link: "https://github.com/SaniAdamou14/AuthGuard"
        },
        {
          title: "AuthBench",
          category: "security",
          tags: ["Python", "PyTorch", "Machine Learning", "Statistics", "LANL", "Anomaly Detection"],
          desc: "An open harness that evaluates authentication anomaly detectors the way a SOC consumes them: under daily alert budgets and a temporally leak-free protocol, with every red-team campaign given the budget at which it is first detected and every result set against a random ranking and a label-free baseline. Run on the full LANL dataset (1.05B events over 58 days) under the harmonised protocol of Larroche (2026), whose event set it reproduces exactly (369.6M events, 162 red-team campaigns), with ten detectors (eleven configurations) and two baselines, from rules and outlier detectors to autoencoders and a reimplementation of the graph detector Euler. 622 automated tests, and CI regenerates every number of the report from the committed run outputs.",
          link: "https://github.com/SaniAdamou14/AuthBench"
        },
        {
          title: "Aegis-ID",
          category: "security",
          tags: ["C#", ".NET", "Angular", "Microsoft Graph", "Entra ID", "CIS Benchmark"],
          desc: "A read-only security posture auditor for Microsoft Entra ID tenants: 15 identity misconfiguration controls - privileged accounts without strong MFA, excessive Global Administrators, high-risk Graph API permissions, legacy authentication not blocked, expiring application credentials, unrestricted guest invites, and more - each mapped to the CIS Microsoft 365 Benchmark and MITRE ATT&CK. Six-project .NET solution (domain model, controls engine with reflection-based auto-discovery, Microsoft Graph collector, CLI, REST API, Angular dashboard) covered by 94 automated tests, with CI enforcing build, formatting, the full test suite and a gitleaks secret scan on every push. Console, JSON, CSV and white-labeled PDF reports, plus SQLite-backed scan history and scan-to-scan diffing. Requests exactly six read-only Graph permissions and never a write scope, by design.",
          link: "https://github.com/SaniAdamou14/Aegis-ID"
        },
        {
          title: "Tontine",
          category: "professional",
          tags: ["Ionic", "Angular", "Firebase"],
          desc: "A complete rotating-savings (tontine) management app for community savings groups: client accounts, tontine/savings/credit tracking, deposits and withdrawals, PDF statement generation, and a granular 17-resource permission system.",
          link: "https://github.com/SaniAdamou14/Tontine"
        },
        {
          title: "Integrated HR & RFID Attendance Platform",
          category: "professional",
          tags: ["Angular", "C#", ".NET", "RFID"],
          desc: "Independently designed the frontend, backend and architecture for a production HR platform covering attendance, employees, leave, payroll documents, reviews, competencies, equipment and tickets.",
          note: "Source confidential - employer-owned production system."
        },
        {
          title: "Travel Hajj Passenger Processing",
          category: "professional",
          tags: ["C#", "API", "QR Code"],
          desc: "Delivered API endpoints and mobile/desktop integration for real Hajj travel operations in Niger, with QR-code verification, passport-number fallback and temporary offline continuity.",
          note: "Confidential - organizational data."
        },
        {
          title: "Identity & Access Management Platform",
          category: "security",
          tags: ["C#", "Microsoft Entra ID", "SSO"],
          desc: "Contributed to claims and role management, business-role modeling, single sign-on and security fixes within a three-person enterprise IAM team.",
          note: "Confidential - enterprise project."
        },
        {
          title: "MatchUp Client Application",
          category: "professional",
          tags: ["C#", ".NET MAUI", "Unit Testing"],
          desc: "Owned the backend workstream and comprehensive unit tests for a confidential client application, while a separate team built the frontend.",
          note: "Confidential - external client."
        },
        {
          title: "StreamHelp AI",
          category: "ai",
          tags: ["Python", "LangChain", "FAISS", "Groq"],
          desc: "A source-grounded RAG assistant over 50 curated FAQ records in 10 categories, using local MiniLM embeddings, semantic retrieval, source attribution and safety constraints. Reached 17/17 satisfactory behaviors on the defined test suite.",
          link: "https://github.com/SaniAdamou14/StreamHelp_AI"
        },
        {
          title: "PoleMaster DQN",
          category: "ai",
          tags: ["Python", "PyTorch", "Gymnasium"],
          desc: "A Deep Q-Network built from first principles - replay memory, target network, epsilon-greedy exploration, Bellman updates. Reached CartPole-v1's max training reward of 500; evaluation mean 233.75 vs 18.85 for a random policy.",
          link: "https://github.com/SaniAdamou14/PoleMaster_DQN"
        },
        {
          title: "Gold Price Forecasting",
          category: "ai",
          tags: ["Python", "Scikit-learn", "Pandas"],
          desc: "21 engineered features from 20+ years of XAU/USD data, comparing Random Forest and Linear Regression against a naive chronological baseline - with an honest report on when the naive baseline actually won.",
          link: "https://github.com/SaniAdamou14/Gold_Price"
        },
        {
          title: "Serina - Evolutionary Ecosystem Simulator",
          category: "ai",
          tags: ["C++", "Python", "Node.js", "React", "MySQL"],
          desc: "An evolutionary ecosystem simulator built around the speculative-evolution premise of Serina: A World Without Humans - a C++20 engine, a Node.js/MySQL API and a React dashboard, wired end-to-end and verified live via Playwright screenshots against a running simulation, not just typechecked. CI runs 8 Catch2 and 21 pytest cases on every push, including a real pybind11 mutation bug the test suite caught on its first run. Documented honestly: a full NEAT/advanced-genetics system exists in the codebase but isn't yet wired into the live loop, so per-species genetic diversity is currently a placeholder, not a measured distance.",
          note: "Public, actively developed - core pipeline verified end-to-end; advanced genetics not yet connected to the live simulation.",
          link: "https://github.com/SaniAdamou14/Serina"
        }
      ],
      confidentialNote: "Confidential"
    },
    research: {
      heading: "Research",
      kicker: "Independent Research",
      intro: "An independent technical report, published as a preprint. Version 3 (December 2026) adds a plan made public before the run, fitting-seed variance and a rerun of the Euler authors' own code; version 2 (October 2026) stays available. The arXiv submission (cs.CR) awaits the endorsement a first-time submitter needs.",
      items: [
        {
          title: "AuthBench: Temporally Leak-Free, Alert-Budget Evaluation of Authentication Anomaly Detectors",
          subtitle: "With a LANL Case Study",
          status: "Preprint, version 3 (December 2026) - all versions and the code archived on Zenodo (DOI)",
          desc: "Security operations centres investigate a bounded number of alerts per day, yet anomaly detectors for authentication logs are mostly compared by threshold-free metrics. Under a protocol that reads no label, no detector places an event of any of the 162 red-team campaigns within 10 alerts per day, and the best detects 6 within 500 (seed 42); over five seeds, two fits (the variational autoencoder and the Euler reimplementation) detect a campaign within 10, at 6 and 9 alerts per day. Ranked by user-day, source rarity reaches 50.6% of the campaigns at 500 per day - but simply counting how many computers each user touched that day, with no detector at all, reaches 56.8%: the coarser unit measures the fan-out of the compromised accounts. Daily thresholds set from earlier days keep the alerts within budget for few detectors and policies (at best 4 of 16 policies for one detector). Among these ten detectors there is no evidence that ROC-AUC orders them by their campaign budgets, while a campaign-weighted average precision does. The Euler authors' own code, rerun on the same data, stays near its published AUC but reaches an average precision of 0.0079 and 0.0074 against the published 0.0155: not reproduced under the rule fixed in advance. A case study of one intrusion, reported with its limits.",
          stats: [
            { label: "Campaigns detected within 10 alerts/day (seed 42)", value: "0 / 162" },
            { label: "Best detector within 500 events/day (seed 42)", value: "6 / 162" },
            { label: "User-days at 500/day: activity count vs best detector (source rarity)", value: "56.8% vs 50.6%" }
          ],
          links: [
            { label: "Read version 3 (PDF)", href: "assets/authbench-paper.pdf" },
            { label: "Version 3 (DOI)", href: "https://doi.org/10.5281/zenodo.25190954" },
            { label: "Version 2 (DOI)", href: "https://doi.org/10.5281/zenodo.23687498" },
            { label: "Version 1 (DOI)", href: "https://doi.org/10.5281/zenodo.23159768" },
            { label: "Code v3.0.0 (DOI)", href: "https://doi.org/10.5281/zenodo.25190620" },
            { label: "Code & full results", href: "https://github.com/SaniAdamou14/AuthBench" }
          ]
        }
      ]
    },
    certifications: {
      heading: "Certifications",
      kicker: "Credentials",
      groups: [
        {
          platform: "Cisco Networking Academy",
          summary: "7 credentials - cybersecurity & networking",
          viewAllLabel: "View all badges on Credly",
          viewAllLink: "credly",
          items: [
            { name: "Cisco Ethical Hacker", date: "Jan 2025" },
            { name: "Cisco Junior Cybersecurity Analyst Career Path", date: "Dec 2024" },
            { name: "Cisco Cyber Threat Management", date: "Jan 2025" },
            { name: "Cisco Network Defense", date: "Jan 2025" },
            { name: "Cisco Endpoint Security", date: "Jan 2025" },
            { name: "Cisco Networking Devices and Initial Configuration", date: "Jan 2025" },
            { name: "Cisco Networking Basics", date: "Dec 2024" }
          ]
        },
        {
          platform: "Microsoft Learn",
          summary: "Level 10 - 92 modules - 17 learning paths - 66 hours",
          viewAllLabel: "View full transcript",
          viewAllLink: "https://learn.microsoft.com/users/saniadamou-2420/transcript",
          items: [
            { name: "Manage identities in Microsoft Entra ID", date: "Feb 2025" },
            { name: "AZ-204: Implement Azure Functions", date: "Nov 2024" },
            { name: "AZ-204: Develop solutions that use Blob storage", date: "Nov 2024" },
            { name: "AZ-204: Create Azure App Service web apps", date: "Nov 2024" },
            { name: "Explore Microsoft Graph scenarios for ASP.NET Core", date: "Nov 2024" },
            { name: "Build mobile and desktop apps with .NET MAUI", date: "Nov 2024" },
            { name: "Build microservices with .NET and ASP.NET Core", date: "Oct 2024" },
            { name: "Build web apps and services with ASP.NET Core & minimal APIs", date: "Oct 2024" },
            { name: "Create .NET applications with C#", date: "Oct 2024" }
          ],
          note: "+ 8 more foundational C# learning paths (Aug 2024)"
        },
        {
          platform: "freeCodeCamp",
          summary: "11 certifications - JavaScript, Python, SQL, Machine Learning, C#",
          viewAllLabel: "View credentials",
          viewAllLink: null,
          items: [
            { name: "Foundational C# with Microsoft", date: "Aug 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/foundational-c-sharp-with-microsoft" },
            { name: "Machine Learning with Python", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/machine-learning-with-python-v7" },
            { name: "College Algebra with Python", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/college-algebra-with-python-v8" },
            { name: "JavaScript Algorithms and Data Structures", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/javascript-algorithms-and-data-structures-v8" },
            { name: "Front End Development Libraries", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/front-end-development-libraries" },
            { name: "Data Visualization", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/data-visualization" },
            { name: "Responsive Web Design", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/responsive-web-design" },
            { name: "Legacy JavaScript Algorithms and Data Structures", date: "Oct 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/javascript-algorithms-and-data-structures" },
            { name: "Scientific Computing with Python", date: "Oct 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/scientific-computing-with-python-v7" },
            { name: "Data Analysis with Python", date: "Oct 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/data-analysis-with-python-v7" },
            { name: "Relational Database", date: "Oct 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/relational-database-v8" }
          ]
        }
      ]
    },
    leadership: {
      heading: "Leadership & Languages",
      kicker: "Beyond code",
      text: "Technical mentor to four vocational interns in Microsoft Access and relational database logic (Mar-Apr 2026) and volunteer peer mentor to two learners in PHP and MySQL (Samaria Digital Center, Feb-May 2025). Completed the Next Leadership Youth Leadership Class, second cohort (August 2023; communication, teamwork, personal development, community engagement).",
      languages: [
        { lang: "French", level: "Native" },
        { lang: "Zarma", level: "Native" },
        { lang: "English", level: "Professional - EF SET 62/100, CEFR C1" },
        { lang: "Hausa", level: "Basic" }
      ]
    },
    contact: {
      heading: "Get in Touch",
      kicker: "Contact",
      text: "Open to fully or substantially funded master's and PhD programs for 2027, and to software development / cybersecurity / AI opportunities. Reach out - I reply promptly.",
      emailCta: "Send an email",
      links: "Find me elsewhere"
    },
    footer: {
      text: "Designed & built by Mahamane Sani Adamou Mahamane.",
      source: "View source on GitHub"
    },
    themeToggle: { toDark: "Dark", toLight: "Light" }
  },

  fr: {
    meta: {
      title: "Mahamane Sani Adamou Mahamane - Développeur Full-Stack & Candidat CS",
      description: "Développeur full-stack et candidat en informatique (GPA 3.97/4.00), spécialisé en logiciels sécurisés, IA/ML et gestion des identités et accès. À la recherche d'un master ou d'un doctorat financé pour 2027."
    },
    nav: { about: "Profil", experience: "Expérience", education: "Formation", skills: "Compétences", projects: "Projets", research: "Recherche", certifications: "Certifications", contact: "Contact" },
    hero: {
      kicker: "Niamey, Niger",
      name: "Mahamane Sani Adamou Mahamane",
      role: "Développeur Full-Stack Junior · Candidat B.S. en Informatique",
      tagline: "Je construis des logiciels sécurisés et en production - tout en explorant l'IA, la cybersécurité et les systèmes distribués.",
      badges: ["GPA 3.97/4.00", "Cisco Ethical Hacker", "RAG · RL · ML"],
      ctaProjects: "Voir les projets",
      ctaContact: "Me contacter",
      scroll: "Défiler"
    },
    about: {
      heading: "Profil",
      kicker: "À propos",
      paragraphs: [
        "Candidat en informatique avec un GPA de 3.97/4.00 et deux ans d'expérience continue en développement full-stack. Passé de stagiaire développeur full-stack chez Gabera Foundation à développeur full-stack junior chez Gabera Software Solutions SARL.",
        "Combine ingénierie logicielle en production, formation en cybersécurité, expérience en gestion des identités et des accès, et projets appliqués en génération augmentée par récupération (RAG), apprentissage par renforcement et machine learning.",
        "Recherche actuellement un master ou un doctorat à orientation recherche, entièrement ou substantiellement financé, débutant en 2027 - en cybersécurité, intelligence artificielle, génie logiciel, science des données ou systèmes distribués/cloud."
      ],
      facts: [
        { label: "Nationalité", value: "Nigérienne" },
        { label: "Basé à", value: "Niamey, Niger" },
        { label: "Langues", value: "Français & Zarma (natif) · Anglais C1 · Haoussa (basique)" },
        { label: "Intérêts", value: "Systèmes sécurisés · sécurité de l'IA · RAG · systèmes distribués · tech africaine" }
      ]
    },
    experience: {
      heading: "Expérience",
      kicker: "Parcours",
      items: [
        {
          role: "Développeur Full-Stack Junior",
          org: "Gabera Software Solutions SARL",
          period: "Févr 2026 - Présent",
          bullets: [
            "Développe et maintient des applications métier avec C#, .NET, Angular, TypeScript, SQL et technologies Azure.",
            "Contribue à la gestion des identités et des accès avec Microsoft Entra ID, SSO, claims et autorisation par rôles.",
            "A conçu et développé une plateforme de gestion RH et de pointage RFID couvrant dossiers employés, congés, paie, performance et tickets de support.",
            "A livré des composants API, desktop et mobile pour une plateforme de traitement des passagers en direct, avec vérification QR et continuité hors ligne."
          ]
        },
        {
          role: "Stagiaire Développeur Full-Stack",
          org: "Gabera Foundation",
          period: "Août 2024 - Janv 2026",
          bullets: [
            "Développement de fonctionnalités frontend et backend, intégration d'API, correction d'anomalies, tests de mise en production et support au déploiement."
          ]
        },
        {
          role: "Mentor bénévole",
          org: "Samaria Digital Center",
          period: "Fév 2025 - Mai 2025",
          bullets: [
            "A accompagné deux apprenants en PHP, MySQL et débogage, les aidant à aborder les problèmes techniques avec plus d'autonomie."
          ]
        },
        {
          role: "Stagiaire Technologie",
          org: "ADN",
          period: "~3 mois",
          bullets: []
        }
      ]
    },
    education: {
      heading: "Formation",
      kicker: "Études",
      items: [
        {
          degree: "Bachelor of Science, Informatique",
          school: "University of the People - En ligne, États-Unis",
          period: "Nov 2025 - Prévu Jan 2027",
          detail: "GPA cumulatif 3.97/4.00. Programme en anglais. Cours : structures de données et algorithmes, systèmes d'exploitation, bases de données, réseaux, développement web, génie logiciel, cybersécurité, intelligence artificielle, mathématiques discrètes, calcul, statistiques."
        },
        {
          degree: "Baccalauréat Scientifique, Série D",
          school: "CSP Mission Catholique CLAB - Niamey, Niger",
          period: "2024",
          detail: ""
        }
      ]
    },
    skills: {
      heading: "Compétences",
      kicker: "Boîte à outils",
      groups: [
        { name: "Programmation", items: ["C#", "Python", "JavaScript", "TypeScript", "PHP", "SQL", "C++", "Java", "HTML/CSS"] },
        { name: "Frameworks & UI", items: [".NET", "ASP.NET Core", "Angular", "WPF", ".NET MAUI", "Entity Framework"] },
        { name: "IA & Données", items: ["PyTorch", "Scikit-learn", "LangChain", "FAISS", "Sentence Transformers", "Pandas", "NumPy", "Matplotlib", "RAG", "Apprentissage par renforcement"] },
        { name: "Sécurité & Identité", items: ["Microsoft Entra ID", "Microsoft Graph", "SSO", "IAM", "RBAC", "JWT", "Argon2id", "Claims & Rôles", "Sécurité des postes", "Défense réseau", "Gestion des menaces"] },
        { name: "Bases de données", items: ["PostgreSQL", "MySQL", "Modélisation relationnelle"] },
        { name: "Cloud & DevOps", items: ["Azure Fundamentals", "Git", "GitHub", "GitLab", "Azure DevOps", "Docker (bases)", "Linux"] }
      ]
    },
    projects: {
      heading: "Projets",
      kicker: "Réalisations",
      filters: { all: "Tous", professional: "Professionnels", ai: "IA & ML", security: "Sécurité" },
      items: [
        {
          title: "AuthGuard",
          category: "security",
          tags: ["C#", "ASP.NET Core", "Angular", "JWT", "Argon2id"],
          desc: "Une API d'authentification et un client Angular conçus de zéro : hachage des mots de passe en Argon2id avec vérification contre les fuites Have I Been Pwned, tokens JWT avec refresh tokens rotatifs et détection de rejeu, autorisation par rôles avec initialisation du premier compte admin en self-service, verrouillage de compte, limitation de débit, authentification multifacteur TOTP avec codes de récupération, et un journal d'audit complet. 137 tests automatisés : 105 tests unitaires (couche service, configuration, contrôles de santé) et 32 tests d'intégration pilotant l'API réelle en HTTP. Conçu pour démontrer de vraies décisions d'ingénierie sécurité, pas juste les réglages par défaut d'un framework - chaque choix est documenté et défendable.",
          link: "https://github.com/SaniAdamou14/AuthGuard"
        },
        {
          title: "AuthBench",
          category: "security",
          tags: ["Python", "PyTorch", "Machine Learning", "Statistiques", "LANL", "Détection d'anomalies"],
          desc: "Un banc d'évaluation ouvert qui juge les détecteurs d'anomalies d'authentification comme un SOC les utilise : sous un budget d'alertes quotidien et un protocole sans fuite temporelle, en donnant à chaque campagne red-team le budget auquel elle est détectée pour la première fois, et en confrontant chaque résultat à un classement aléatoire et à une référence sans étiquettes. Exécuté sur le jeu de données LANL complet (1,05 milliard d'événements sur 58 jours) selon le protocole harmonisé de Larroche (2026), dont il reproduit exactement l'ensemble d'événements (369,6 M d'événements, 162 campagnes red-team), avec dix détecteurs (onze configurations) et deux références, des règles et détecteurs d'anomalies jusqu'aux autoencodeurs et à une réimplémentation du détecteur sur graphe Euler. 622 tests automatisés, et l'intégration continue régénère chaque chiffre du rapport à partir des sorties du run.",
          link: "https://github.com/SaniAdamou14/AuthBench"
        },
        {
          title: "Aegis-ID",
          category: "security",
          tags: ["C#", ".NET", "Angular", "Microsoft Graph", "Entra ID", "CIS Benchmark"],
          desc: "Un auditeur de posture de sécurité en lecture seule pour les tenants Microsoft Entra ID : 15 contrôles de mauvaise configuration d'identité - comptes privilégiés sans MFA forte, trop d'administrateurs globaux, permissions Graph à haut risque, authentification legacy non bloquée, identifiants d'application expirants, invitations d'invités non restreintes, et plus - chacun rattaché au CIS Microsoft 365 Benchmark et à MITRE ATT&CK. Solution .NET en six projets (modèle de domaine, moteur de contrôles à découverte automatique par réflexion, collecteur Microsoft Graph, CLI, API REST, tableau de bord Angular) couverte par 94 tests automatisés, avec une CI qui impose build, formatage, suite de tests complète et scan de secrets gitleaks à chaque push. Rapports console, JSON, CSV et PDF personnalisables en marque blanche, plus un historique de scans SQLite avec comparaison scan-à-scan. Ne demande que six permissions Graph en lecture seule, jamais d'accès en écriture, par conception.",
          link: "https://github.com/SaniAdamou14/Aegis-ID"
        },
        {
          title: "Tontine",
          category: "professional",
          tags: ["Ionic", "Angular", "Firebase"],
          desc: "Une application complète de gestion de tontine pour des groupes d'épargne communautaire : comptes clients, suivi tontine/épargne/crédit, dépôts et retraits, génération de relevés PDF, et un système de permissions granulaire à 17 ressources.",
          link: "https://github.com/SaniAdamou14/Tontine"
        },
        {
          title: "Plateforme RH & Pointage RFID intégrée",
          category: "professional",
          tags: ["Angular", "C#", ".NET", "RFID"],
          desc: "Conception et développement autonome du frontend, backend et de l'architecture d'une plateforme RH en production : pointage, employés, congés, documents de paie, évaluations, compétences, équipements et tickets.",
          note: "Code source confidentiel - système appartenant à l'employeur."
        },
        {
          title: "Travel Hajj - Traitement des passagers",
          category: "professional",
          tags: ["C#", "API", "QR Code"],
          desc: "Développement d'endpoints API et intégration mobile/desktop pour des opérations réelles du Hajj au Niger, avec vérification par QR code, repli sur numéro de passeport et continuité hors ligne temporaire.",
          note: "Confidentiel - données organisationnelles."
        },
        {
          title: "Plateforme de gestion des identités et des accès (IAM)",
          category: "security",
          tags: ["C#", "Microsoft Entra ID", "SSO"],
          desc: "Contribution à la gestion des claims et des rôles, à la modélisation des rôles métier, au SSO et à des correctifs de sécurité au sein d'une équipe IAM de trois personnes.",
          note: "Confidentiel - projet d'entreprise."
        },
        {
          title: "Application cliente MatchUp",
          category: "professional",
          tags: ["C#", ".NET MAUI", "Tests unitaires"],
          desc: "Responsable du backend et des tests unitaires complets d'une application cliente confidentielle, pendant qu'une équipe distincte développait le frontend.",
          note: "Confidentiel - client externe."
        },
        {
          title: "StreamHelp AI",
          category: "ai",
          tags: ["Python", "LangChain", "FAISS", "Groq"],
          desc: "Assistant RAG ancré dans les sources, basé sur 50 questions-réponses réparties en 10 catégories, avec embeddings MiniLM locaux, recherche sémantique, attribution des sources et garde-fous de sécurité. 17/17 comportements satisfaisants sur le jeu de tests défini.",
          link: "https://github.com/SaniAdamou14/StreamHelp_AI"
        },
        {
          title: "PoleMaster DQN",
          category: "ai",
          tags: ["Python", "PyTorch", "Gymnasium"],
          desc: "Un Deep Q-Network implémenté à partir des principes fondamentaux - mémoire de replay, réseau cible, exploration epsilon-greedy, mises à jour de Bellman. Récompense maximale de 500 atteinte sur CartPole-v1 ; moyenne d'évaluation 233,75 contre 18,85 pour une politique aléatoire.",
          link: "https://github.com/SaniAdamou14/PoleMaster_DQN"
        },
        {
          title: "Prévision du prix de l'or",
          category: "ai",
          tags: ["Python", "Scikit-learn", "Pandas"],
          desc: "21 variables construites à partir de plus de 20 ans de données XAU/USD, comparant Random Forest et régression linéaire à une base de référence naïve - avec une analyse honnête des cas où cette dernière l'emporte.",
          link: "https://github.com/SaniAdamou14/Gold_Price"
        },
        {
          title: "Serina - Simulateur d'écosystème évolutif",
          category: "ai",
          tags: ["C++", "Python", "Node.js", "React", "MySQL"],
          desc: "Un simulateur d'écosystème évolutif construit autour de la prémisse de spéculation évolutive de Serina : A World Without Humans - un moteur C++20, une API Node.js/MySQL et un tableau de bord React, reliés de bout en bout et vérifiés en direct par des captures Playwright contre une simulation réellement en cours d'exécution, pas seulement typé statiquement. La CI exécute 8 cas Catch2 et 21 cas pytest à chaque push, dont un vrai bug de mutation pybind11 trouvé par la suite de tests dès sa première exécution. Documenté honnêtement : un système complet NEAT/génétique avancée existe dans le code mais n'est pas encore branché à la boucle réelle - la diversité génétique par espèce affichée est donc pour l'instant un espace réservé, pas une distance mesurée.",
          note: "Public, en développement actif - le pipeline central est vérifié de bout en bout ; la génétique avancée n'est pas encore connectée à la simulation réelle.",
          link: "https://github.com/SaniAdamou14/Serina"
        }
      ],
      confidentialNote: "Confidentiel"
    },
    research: {
      heading: "Recherche",
      kicker: "Recherche indépendante",
      intro: "Un rapport technique indépendant, publié comme preprint. La version 3 (décembre 2026) ajoute un plan rendu public avant le run, la variance selon la graine d'ajustement et une relance du code des auteurs d'Euler ; la version 2 (octobre 2026) reste consultable. La soumission arXiv (cs.CR) attend le parrainage (endorsement) exigé d'un premier soumissionnaire.",
      items: [
        {
          title: "AuthBench: Temporally Leak-Free, Alert-Budget Evaluation of Authentication Anomaly Detectors",
          subtitle: "Avec une étude de cas sur LANL",
          status: "Preprint, version 3 (décembre 2026) - toutes les versions et le code sont archivés sur Zenodo (DOI)",
          desc: "Les centres opérationnels de sécurité (SOC) n'examinent qu'un nombre limité d'alertes par jour, alors que les détecteurs d'anomalies d'authentification sont surtout comparés par des métriques sans seuil. Avec un protocole qui ne lit aucune étiquette, aucun détecteur ne place un événement de l'une des 162 campagnes red-team dans les 10 premières alertes d'une journée, et le meilleur en détecte 6 dans les 500 (graine 42) ; sur cinq graines, deux ajustements (l'autoencodeur variationnel et la réimplémentation d'Euler) détectent une campagne dans les 10, à 6 et 9 alertes par jour. Classée par utilisateur-jour, la rareté de la source atteint 50,6 % des campagnes à 500 par jour - mais compter simplement le nombre de machines touchées par chaque utilisateur ce jour-là, sans aucun détecteur, atteint 56,8 % : l'unité plus grossière mesure l'étendue de l'activité des comptes compromis. Des seuils fixés chaque jour à partir des jours précédents maintiennent les alertes dans le budget pour peu de détecteurs et de politiques (au mieux 4 politiques sur 16 pour un détecteur). Parmi ces dix détecteurs, rien n'indique que le ROC-AUC les ordonne selon leurs budgets de détection, alors qu'une précision moyenne pondérée par campagne le fait. Le code des auteurs d'Euler, relancé sur les mêmes données, reste proche de son AUC publiée mais atteint une précision moyenne de 0,0079 et 0,0074 contre 0,0155 publiée : non reproduit selon la règle fixée à l'avance. Une étude de cas d'une seule intrusion, présentée avec ses limites.",
          stats: [
            { label: "Campagnes détectées dans 10 alertes/jour (graine 42)", value: "0 / 162" },
            { label: "Meilleur détecteur dans 500 événements/jour (graine 42)", value: "6 / 162" },
            { label: "Utilisateurs-jours à 500/jour : comptage d'activité vs meilleur détecteur (rareté de la source)", value: "56,8 % vs 50,6 %" }
          ],
          links: [
            { label: "Lire la version 3 (PDF)", href: "assets/authbench-paper.pdf" },
            { label: "Version 3 (DOI)", href: "https://doi.org/10.5281/zenodo.25190954" },
            { label: "Version 2 (DOI)", href: "https://doi.org/10.5281/zenodo.23687498" },
            { label: "Version 1 (DOI)", href: "https://doi.org/10.5281/zenodo.23159768" },
            { label: "Code v3.0.0 (DOI)", href: "https://doi.org/10.5281/zenodo.25190620" },
            { label: "Code et résultats complets", href: "https://github.com/SaniAdamou14/AuthBench" }
          ]
        }
      ]
    },
    certifications: {
      heading: "Certifications",
      kicker: "Diplômes & badges",
      groups: [
        {
          platform: "Cisco Networking Academy",
          summary: "7 certifications - cybersécurité & réseaux",
          viewAllLabel: "Voir tous les badges sur Credly",
          viewAllLink: "credly",
          items: [
            { name: "Cisco Ethical Hacker", date: "Jan 2025" },
            { name: "Cisco Junior Cybersecurity Analyst Career Path", date: "Déc 2024" },
            { name: "Cisco Cyber Threat Management", date: "Jan 2025" },
            { name: "Cisco Network Defense", date: "Jan 2025" },
            { name: "Cisco Endpoint Security", date: "Jan 2025" },
            { name: "Cisco Networking Devices and Initial Configuration", date: "Jan 2025" },
            { name: "Cisco Networking Basics", date: "Déc 2024" }
          ]
        },
        {
          platform: "Microsoft Learn",
          summary: "Niveau 10 - 92 modules - 17 parcours d'apprentissage - 66 heures",
          viewAllLabel: "Voir le transcript complet",
          viewAllLink: "https://learn.microsoft.com/fr-fr/users/saniadamou-2420/transcript",
          items: [
            { name: "Gérer les identités dans Microsoft Entra ID", date: "Fév 2025" },
            { name: "AZ-204 : Implémenter des fonctions Azure", date: "Nov 2024" },
            { name: "AZ-204 : Développer des solutions qui utilisent le stockage Blob", date: "Nov 2024" },
            { name: "AZ-204 : Créer des applications web Azure App Service", date: "Nov 2024" },
            { name: "Explorer les scénarios Microsoft Graph pour ASP.NET Core", date: "Nov 2024" },
            { name: "Créer des applications mobiles et de bureau avec .NET MAUI", date: "Nov 2024" },
            { name: "Créer des microservices avec .NET et ASP.NET Core", date: "Oct 2024" },
            { name: "Créer des applications et services web avec ASP.NET Core & API minimale", date: "Oct 2024" },
            { name: "Créer des applications .NET avec C#", date: "Oct 2024" }
          ],
          note: "+ 8 autres parcours C# fondamentaux (Août 2024)"
        },
        {
          platform: "freeCodeCamp",
          summary: "11 certifications - JavaScript, Python, SQL, Machine Learning, C#",
          viewAllLabel: "Voir les certifications",
          viewAllLink: null,
          items: [
            { name: "Foundational C# with Microsoft", date: "Août 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/foundational-c-sharp-with-microsoft" },
            { name: "Machine Learning with Python", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/machine-learning-with-python-v7" },
            { name: "College Algebra with Python", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/college-algebra-with-python-v8" },
            { name: "JavaScript Algorithms and Data Structures", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/javascript-algorithms-and-data-structures-v8" },
            { name: "Front End Development Libraries", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/front-end-development-libraries" },
            { name: "Data Visualization", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/data-visualization" },
            { name: "Responsive Web Design", date: "Sep 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/responsive-web-design" },
            { name: "Legacy JavaScript Algorithms and Data Structures", date: "Oct 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/javascript-algorithms-and-data-structures" },
            { name: "Scientific Computing with Python", date: "Oct 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/scientific-computing-with-python-v7" },
            { name: "Data Analysis with Python", date: "Oct 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/data-analysis-with-python-v7" },
            { name: "Relational Database", date: "Oct 2024", link: "https://www.freecodecamp.org/certification/Sani_Adamou/relational-database-v8" }
          ]
        }
      ]
    },
    leadership: {
      heading: "Leadership & Langues",
      kicker: "Au-delà du code",
      text: "Mentor technique de quatre stagiaires en formation professionnelle sur Microsoft Access et la logique des bases de données relationnelles (mars-avr. 2026) et mentor bénévole de deux apprenants en PHP et MySQL (Samaria Digital Center, févr.-mai 2025). A suivi avec succès la Youth Leadership Class de Next Leadership, 2ème cohorte (août 2023 ; communication, travail d'équipe, développement personnel, engagement communautaire).",
      languages: [
        { lang: "Français", level: "Natif" },
        { lang: "Zarma", level: "Natif" },
        { lang: "Anglais", level: "Professionnel - EF SET 62/100, CECR C1" },
        { lang: "Haoussa", level: "Basique" }
      ]
    },
    contact: {
      heading: "Me contacter",
      kicker: "Contact",
      text: "Ouvert aux masters et doctorats entièrement ou substantiellement financés pour 2027, ainsi qu'aux opportunités en développement logiciel, cybersécurité et IA. N'hésitez pas à me contacter - je réponds rapidement.",
      emailCta: "Envoyer un email",
      links: "Me retrouver ailleurs"
    },
    footer: {
      text: "Conçu et développé par Mahamane Sani Adamou Mahamane.",
      source: "Voir le code source sur GitHub"
    },
    themeToggle: { toDark: "Sombre", toLight: "Clair" }
  }
};

const PROFILE_LINKS = {
  email: "saniadamou778@gmail.com",
  github: "https://github.com/SaniAdamou14",
  linkedin: "https://www.linkedin.com/in/sani-adamou/",
  credly: "https://www.credly.com/users/sani-adamou",
  efset: "https://cert.efset.org/fr/uX2BRC"
};
