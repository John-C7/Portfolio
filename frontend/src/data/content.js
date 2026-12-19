// Single source of truth for everything the site says.
// Edit this file to update the portfolio — components only render it.

export const profile = {
  name: "John Charles JT",
  shortName: "John Charles",
  roles: ["Backend Developer", "Platform Enablement Engineer", "AI Agent Builder"],
  headline:
    "I build Java services, AWS platforms and AI agents that ship real fixes — not demos.",
  summary:
    "Graduate engineer at IG Group in Digital Servicing Tech. I modernise legacy Spring estates, design event-driven systems on Kafka and SQS, write the Terraform and GitLab CI that the rest of the team builds on, and build agents that turn security findings and incidents into reviewed merge requests and evidenced hypotheses.",
  location: "Bangalore, India",
  email: "johncharlesjt2003@gmail.com",
  status: "Graduate Trainee — Backend Developer @ IG Group",
  // Set to a path in /public (e.g. "/resume/John-Charles-JT-Platform-Enablement-Engineer.pdf") once the PDFs are added.
  resumeUrl: null,
};

export const links = {
  github: "https://github.com/John-C7",
  linkedin: "https://linkedin.com/in/john-charles-jt",
  leetcode: "https://leetcode.com/johnc8",
  kaggle: "https://www.kaggle.com/johnc710",
  codepen: "https://codepen.io/John-Charles-the-scripter",
};

export const experience = [
  {
    company: "IG Group",
    role: "Graduate Trainee — Backend Developer",
    team: "Digital Servicing Tech",
    period: "Sep 2025 — Present",
    location: "Bangalore",
    current: true,
    highlights: [
      {
        title: "Legacy Spring modernisation",
        body: "Took three business-critical Java services through framework upgrades — a ledger-adjustments service to Spring 5 then Spring 6, a P&L reporting service to Spring 5, and an investments analytics service from Boot 1 to Boot 2 — across javax → jakarta moves, deprecated-API replacement and JUnit/Mockito repair.",
      },
      {
        title: "Event-driven architecture",
        body: "Split a Kafka consumer streaming client records to live chat into consumer + queue-triggered processor so slow downstream calls stop stalling offset commits. Designed the API Gateway → validate-only Lambda → SQS → processor backfill path so large replays finish instead of timing out.",
      },
      {
        title: "Customer-facing APIs",
        body: "Built the Spring Boot Intercom deflection APIs behind IG Help & Support — payment gateway status, onboarding status and email verification — with the Oracle SQL + Spring Data JPA projections that keep chat lookups inside their latency budget.",
      },
      {
        title: "Platform & infrastructure as code",
        body: "Shared, versioned Terraform modules for Lambda, API Gateway, SQS, IAM and CloudWatch; reusable GitLab CI templates with plan/apply gates, canary shifts and alarm-driven rollback; Optimizely flags in the config service so features roll out per environment without a redeploy.",
      },
      {
        title: "Performance",
        body: "Profiled a chat auth token generator paying full JVM cold-start cost and rewrote it from Java 21 to Node.js 22 — P95 from ~165 ms to ~12 ms, and no more always-warm provisioned concurrency.",
      },
      {
        title: "Agentic tooling & ownership",
        body: "Built the remediation agent (Snyk/Wiz → reviewed MR) running unattended on HashiCorp Nomad with Vault secrets, a terraform-plan review agent, MCP-backed on-call routines over Honeycomb, CloudWatch and CloudTrail, a PagerDuty auto-triage agent, and Playwright MCP agentic browser tests. Led a legacy AWS account decommission with zero interruption.",
      },
    ],
    tags: ["Java 8–21", "Spring Boot", "Kafka", "AWS", "Terraform", "Oracle SQL", "GitLab CI", "Nomad", "MCP"],
  },
  {
    company: "Altima Solutions",
    role: "Backend & API Development Intern",
    period: "Jan 2025",
    location: "Bangalore",
    highlights: [
      {
        title: "Backend & APIs",
        body: "Built and extended REST endpoints across validation, service-layer logic and persistence, from written requirements through code review to release — with unit and integration tests and defect diagnosis on the API layer.",
      },
    ],
    tags: ["REST", "Testing", "Code review"],
  },
  {
    company: "Abhiyanta Arka LLP",
    role: "Software Intern",
    period: "Mar 2024 — Sep 2024",
    location: "Bangalore",
    highlights: [
      {
        title: "Full-stack & automation",
        body: "Java + Spring Boot services with a React front end; browser-driven regression checks with the Playwright API for Java on every build; scripted SolidWorks via its API to automate repetitive tasks; first hands-on Docker and cloud deployment.",
      },
    ],
    tags: ["Java", "Spring Boot", "React", "Playwright", "Docker"],
  },
];

export const education = {
  school: "Dayananda Sagar Academy of Technology and Management",
  degree: "B.E. Computer Science and Engineering",
  period: "2021 — 2025",
  score: "CGPA 9.0",
};

// Shown in the Education section under the degree.
export const schooling = [
  { level: "Class 12", school: "Christ Junior College", board: "Karnataka Pre-University Board", period: "2019 — 2021", score: "94.16%" },
  { level: "Class 10", school: "Christ ICSE School", board: "ICSE Board", score: "93.83%" },
];

// Résumé PDFs in public/resume. The first one is the default (hero button, `download` command).
// Restore these entries once the PDFs are placed in public/resume/.
export const resumes = [
  // { key: "platform", label: "Platform Enablement Engineer", file: "John-Charles-JT-Platform-Enablement-Engineer.pdf", href: "/resume/John-Charles-JT-Platform-Enablement-Engineer.pdf" },
  // { key: "java", label: "Java Developer", file: "John-Charles-JT-Java-Developer.pdf", href: "/resume/John-Charles-JT-Java-Developer.pdf" },
];

// cover: hue drives the generated SVG cover art for each card.
export const featured = [
  {
    id: "remediation-agent",
    title: "remediation-agent",
    hue: 262,
    glyph: "agent",
    summary:
      "An AI coding agent that takes a repository's Snyk and Wiz findings, plans a fix set, applies dependency and source changes, runs the Maven build and tests, and opens a merge request with a full evidence trail for human review.",
    points: [
      "~86% reduction in open Snyk & Wiz vulnerabilities across the team's workspace",
      "Adopted by various teams for their vulnerability backlogs and Spring 5/6 migrations",
      "Spec-driven lane: ticket → spec → tests first → implementation → independent holdout review",
      "Runs unattended on HashiCorp Nomad with Vault-templated secrets and a Jib container build",
    ],
    stack: ["Java", "Spring", "Python", "Nomad", "Vault", "GitLab CI"],
    links: [],
  },
  {
    id: "ocr-llm",
    title: "Handwritten Document Digitization",
    kicker: "Final-year project · 2 papers",
    hue: 190,
    glyph: "ocr",
    summary:
      "An ensemble OCR pipeline for handwritten documents: a custom CRNN-CTC model trained on IAM and exported to ONNX, voting alongside EasyOCR, PaddleOCR and Tesseract via weighted ROVER, then contextual correction with Gemini.",
    points: [
      "Character error rate 15% → 7% with the ensemble, 5% with LLM correction",
      "Word error rate 25% → 8% after enhancement",
      "Flask REST API + React/Vite studio with annotated images and PDF export",
    ],
    stack: ["Python", "TensorFlow", "ONNX", "PaddleOCR", "Gemini", "Flask", "React"],
    links: [
      { label: "Code", href: "https://github.com/John-C7/Document-Digitization-OCR-LLM", kind: "github" },
      { label: "JOITS paper", href: "https://matjournals.net/engineering/index.php/JOITS/article/view/1367", kind: "paper" },
      { label: "ACN paper", href: "https://digitalxplore.org/proceeding.php?pid=3076", kind: "paper" },
    ],
    pipeline: true,
  },
  {
    id: "forensiclens",
    title: "ForensicLens",
    kicker: "🥈 2nd Place · TechTonic 2024",
    hue: 32,
    glyph: "forensics",
    summary:
      "A friendly web UI for the Volatility 3 memory-forensics framework. A Django REST backend runs Volatility plugins against memory dumps, stores analysis history, and serves results to a TypeScript front end — no CLI wrangling required.",
    points: [
      "Won 2nd Place in Web Development at TechTonic, a national-level hackathon at DSATM (Jul 2024)",
      "Custom plugins for process listing, deep malfind and VirusTotal reputation lookups",
      "REST API split keeps the analysis engine and UI independently scalable",
    ],
    stack: ["Python", "Django REST", "Volatility 3", "TypeScript"],
    links: [{ label: "Code", href: "https://github.com/John-C7/TechTonic-2B", kind: "github" }],
  },
  {
    id: "asl",
    title: "ASL Recognition",
    kicker: "🥇 1st Place · Hack-A-League 2024",
    hue: 145,
    glyph: "hand",
    summary:
      "Real-time American Sign Language recognition in the browser: MediaPipe hand-landmark tracking feeds a TensorFlow gesture classifier behind a FastAPI inference backend, with a React front end.",
    points: [
      "Won 1st Place at Hack-A-League, a 24-hour hackathon at Global Academy of Technology",
      "Landmark coordinates instead of raw frames keep inference fast and light",
    ],
    stack: ["Python", "MediaPipe", "TensorFlow", "FastAPI", "React"],
    links: [{ label: "Code", href: "https://github.com/H4cktivists/asl-web", kind: "github" }],
  },
];

export const projects = [
  {
    title: "Verbacity",
    blurb: "Smart-city compass: EV charger finder, bill OCR, Gemini chatbot, parking booking, local news and issue reporting.",
    tags: ["web", "ai"],
    stack: ["React", "Flask", "Gemini"],
    hue: 210,
    code: "https://github.com/John-C7/ECE-Hackathon",
    live: "https://verbacity.vercel.app/",
  },
  {
    title: "No-Rage-Quit Dashboard",
    blurb: "Live tournament dashboard for the 24-hour Game-A-Thon I co-organised at DSATM.",
    tags: ["web"],
    stack: ["React", "CSS"],
    hue: 330,
    code: "https://github.com/John-C7/Hackathon-Dashboard",
    live: "https://noragequit.vercel.app/",
  },
  {
    title: "Web-Tutor",
    blurb: "One-on-one tutoring platform — won Best Report Generation at the Enigma hackathon, JIT.",
    tags: ["web", "backend"],
    stack: ["React", "Node.js", "Docker"],
    hue: 48,
    code: "https://github.com/John-C7/Web-Tutor",
    live: "https://webtutorapp.onrender.com/",
  },
  {
    title: "Automated Attendance",
    blurb: "Face-recognition attendance with face-api.js, a Node.js API and MySQL on AWS RDS.",
    tags: ["backend", "ai"],
    stack: ["React", "Node.js", "MySQL", "AWS RDS"],
    hue: 170,
    code: "https://github.com/John-C7/Automated-Attendance",
  },
  {
    title: "Multiplayer Tic-Tac-Toe",
    blurb: "Real-time two-player game over Socket.IO rooms with a TypeScript React client.",
    tags: ["web", "backend"],
    stack: ["TypeScript", "React", "Socket.IO"],
    hue: 280,
    code: "https://github.com/John-C7/Multiplayer-React-Game-1",
  },
  {
    title: "EV Charging Stations",
    blurb: "R Shiny app mapping EV chargers across India from a Kaggle dataset of station coordinates.",
    tags: ["ai"],
    stack: ["R", "Shiny", "Leaflet"],
    hue: 100,
    code: "https://github.com/John-C7/EV-Charging-Stations",
  },
  {
    title: "Grama Yojane Suchana",
    blurb: "Contributed to a portal keeping farmers updated on Gram Panchayat schemes and news.",
    tags: ["web"],
    stack: ["JavaScript"],
    hue: 20,
    code: "https://github.com/John-C7/grama-yojane-suchana",
  },
];

export const projectFilters = [
  { key: "all", label: "All" },
  { key: "web", label: "Web" },
  { key: "backend", label: "Backend" },
  { key: "ai", label: "AI & Data" },
];

export const research = [
  {
    title: "Comprehensive Study on Digitization of Handwritten Documents using OCR and LLM",
    venue: "Journal of Information Technology and Sciences (JOITS), MAT Journals",
    detail: "Vol. 11, Issue 1",
    date: "Jan 2025",
    authors: "Priya Nandihal, John Charles JT, Alan Albuquerque, Akhil Pendyala, Chathur B R",
    abstract:
      "A framework that combines CNN-based image restoration, OCR and large language models to recover degraded, fragmented historical documents — denoising the scan, extracting text, then using LLMs to rebuild damaged or missing passages.",
    links: [
      { label: "Read paper", href: "https://matjournals.net/engineering/index.php/JOITS/article/view/1367" },
      { label: "PDF", href: "https://matjournals.net/engineering/index.php/JOITS/article/download/1367/2082" },
    ],
  },
  {
    title: "Implementation of a Handwritten Document Digitization System Using Ensemble OCR and LLM Enhancement",
    venue: "ACN International Conference — DigitalXplore Proceedings",
    detail: "Pondicherry, India · pp. 11–19",
    date: "May 2025",
    authors: "Dr. Priya Nandihal, John Charles JT, Alan Albuquerque, Akhil Pendyala, Chathur B R",
    abstract:
      "The system itself: a custom RCNN-CTC model trained on IAM, ensembled with EasyOCR, PaddleOCR and Tesseract, then refined by Gemini. CER falls from 15% to 5% and WER from 25% to 8%.",
    links: [
      { label: "Proceedings", href: "https://digitalxplore.org/proceeding.php?pid=3076" },
      { label: "Abstract", href: "https://digitalxplore.org/abstract.php?pdf_id=11461" },
    ],
  },
];

// tier: gold | silver | bronze | award | org — drives the badge colour.
export const achievements = [
  { date: "Mar 2026", tier: "award", title: "DST Team Individual Performance Award", org: "IG Group · Q3 FY26", body: "For delivery across the Digital Servicing middleware estate." },
  { date: "Jul 2024", tier: "silver", title: "2nd Place — Web Development", org: "TechTonic National Level Hackathon · DSATM", body: "Built ForensicLens, a web UI and plugin suite for the Volatility 3 memory-forensics framework.", highlight: true },
  { date: "Jun 2024", tier: "org", title: "Organiser — 24-hour Game Dev Hackathon", org: "No-Rage-Quit · DSATM", body: "Co-organised the Game-A-Thon and built its live dashboard." },
  { date: "Feb 2024", tier: "gold", title: "1st Place — Hack-A-League", org: "Global Academy of Technology", body: "24-hour hackathon win with the real-time ASL recognition app." },
  { date: "Feb 2024", tier: "bronze", title: "3rd Place — OpenTechHunt", org: "IISc Bangalore", body: "Cybersecurity and encryption challenge." },
  { date: "Feb 2024", tier: "org", title: "Organiser — Capture the Flag", org: "DSATM", body: "Co-organised and hosted a CTF with 50+ participants." },
  { date: "Dec 2023", tier: "award", title: "Best Report Generation", org: "Enigma Web Dev Hackathon · JIT", body: "Prize for Web-Tutor, a one-on-one tutoring platform." },
];

export const certifications = [
  "AWS Certified Cloud Practitioner",
  "Microsoft Certified: Azure AI Fundamentals",
  "AI Fluency: Frameworks & Foundations — Anthropic",
  "Node.js and MongoDB — Udemy",
  "Python for Data Science — IBM SkillsBuild",
];

export const skills = [
  {
    group: "Languages & Frameworks",
    items: ["Java 8 / 11 / 17 / 21", "Spring Boot", "Spring MVC", "Spring Data JPA", "Hibernate", "Node.js", "JavaScript", "TypeScript", "Python", "FastAPI", "Express", "React"],
  },
  {
    group: "Data & Messaging",
    items: ["Oracle SQL", "PL/SQL", "PostgreSQL", "MySQL", "MongoDB", "Apache Kafka", "Amazon SQS", "Amazon SNS", "Query tuning"],
  },
  {
    group: "Cloud & Platform",
    items: ["AWS Lambda", "API Gateway", "S3", "IAM", "RDS", "EventBridge", "CloudWatch", "CloudTrail", "HashiCorp Nomad", "HashiCorp Vault", "Akamai", "Docker"],
  },
  {
    group: "IaC & Delivery",
    items: ["Terraform", "GitLab CI/CD", "Canary & alias deploys", "Alarm-driven rollback", "Optimizely flags", "Maven", "Jib", "Git"],
  },
  {
    group: "Testing & Quality",
    items: ["JUnit", "Mockito", "Playwright", "Playwright MCP", "Contract tests", "Postman", "Snyk", "Wiz"],
  },
  {
    group: "Observability & AI Engineering",
    items: ["Honeycomb", "OpenTelemetry", "PagerDuty", "Claude Code", "MCP servers", "Agent & skill authoring", "Spec-driven development", "TensorFlow", "OpenCV"],
  },
];

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "work", label: "Work" },
  { id: "research", label: "Research" },
  { id: "awards", label: "Awards" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];
