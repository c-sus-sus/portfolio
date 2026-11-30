// All portfolio copy lives here. The scene and UI read from this file only.
// Wrap a phrase in **double asterisks** to highlight it as a keyword in the reports and dossier.
// The phone number is not in the site text; it appears only in the résumé PDF, at the owner's request.

export const profile = {
  name: 'Chaitanya Medidar',
  firstName: 'Chaitanya',
  callsign: 'PIONEER-01',
  role: 'Software and AI Engineer',
  location: 'Mumbai, India',
  tagline: 'Software and AI Engineer · Linux Foundation Mentee, CNCF Meshery · 4x Hackathon Winner',
  headline: 'I build ML systems that ship.',
  intro:
    'Open source contributor across Meshery, Hiero Ledger, VS Code and AnkiDroid. Lead author of STAR, a fine-tuning method for LLM coding agents. This portfolio is a short flight through my work: press Go, then take the guided tour or fly yourself.',
  // Paragraphs are separated by a blank line; the About panel and the dossier render each one.
  about: [
    "I like figuring out how things work, and then making them work better. What I care about most is building things that make people's lives better.",
    "That pulled me into open source. I started with a small fix to VS Code, kept going, and ended up a **Linux Foundation mentee on CNCF Meshery**, working on software engineers rely on every day. It's also why I keep showing up at hackathons to build for people with real problems, like a navigation app for visually impaired users on Indian streets.",
    "Right now I'm most curious about how AI models learn. My research project, **STAR**, asks whether a coding agent can get better by studying its own mistakes.",
    "The long game is space. I'm fascinated by space settlement and propulsion, and I want to bring what I learn in AI to that field.",
    "I'm in my final year of AI and Data Science at VESIT, Mumbai (**CGPA 8.8/10**), and looking for **software or AI/ML roles from January 2027**. If you're building something hard, I'd like to hear about it.",
  ].join('\n\n'),
  email: 'chaitanya.medidar@gmail.com',
  links: {
    linkedin: 'https://linkedin.com/in/chaitanya-medidar',
    github: 'https://github.com/chaitanyamedidar',
    resume: '/Chaitanya_Medidar_Resume.pdf',
  },
};

export const education = {
  school: "Vivekanand Education Society's Institute of Technology",
  degree: 'B.E. in Artificial Intelligence & Data Science',
  period: 'Aug 2023 – May 2027',
  detail: 'CGPA 8.8/10 · Mumbai, India',
};

export const experience = [
  {
    role: 'Software Intern, Linux Foundation Mentee',
    org: 'Cloud Native Computing Foundation · CNCF Meshery',
    period: 'Jun 2026 – Aug 2026',
    location: 'Remote',
    points: [
      'Replaced the kubeconfig upload modal and link-only telemetry empty states with **one Create Connection wizard that opens in place from three entry points**, written in **React and TypeScript**.',
      'Stopped **duplicate MeshSync events under concurrent handler registration** with a **Go atomic CompareAndSwap** flag.',
      'Fixed the Go SaveConnection path that **always stored a zero credential ID**, which had blocked model-provider connections from linking to their credentials.',
      'Fixed **Invalid Date across the Connections table** by mapping camelCase API fields to the snake_case keys the columns read.',
    ],
  },
  {
    role: 'AI Model Evaluator, Contract',
    org: 'Outlier',
    period: 'Sep 2026 – Present',
    location: 'Remote',
    points: [
      "Review AI coding-agent output against task criteria, **reading the prompt and the agent's code to judge whether each stated criterion was met**.",
    ],
  },
  {
    role: 'Open Source Contributor',
    org: 'Hiero Ledger · CNCF Meshery · AnkiDroid · Microsoft VS Code · Falling Fruit',
    period: 'Dec 2025 – Jun 2026',
    location: 'Remote',
    points: [
      'Built a **GitHub Actions workflow for the Hiero C++ SDK that classifies each failed CI run as lint, build or test**, moves the pull request to needs revision and notifies the contributor once.',
      "Closed a **secret leak in two Meshery CI workflows** that printed provider auth tokens to logs, by masking the token and restricting the auth file's permissions.",
      'Blocked **blank note type names in AnkiDroid** by trimming input before validation.',
      'Kept the **Falling Fruit activity page header and filters visible while loading**, and corrected a settings description in **VS Code**.',
    ],
  },
];

// `link` is optional; when present the project card shows a "View code" link.
export const projects = [
  {
    name: 'STAR: Typed Recovery Supervision for Coding-Agent Fine-Tuning',
    stack: 'Python · PyTorch · LoRA',
    period: 'Oct 2026',
    link: 'https://github.com/chaitanyamedidar/STAR',
    points: [
      'Lead author of a selective fine-tuning method that **trains a coding agent on its own failure recoveries**.',
      'Trained **Qwen3-8B with LoRA on 2,480 agent trajectories**, supervising **48.5% fewer tokens** than all-token training at equal wall-clock.',
      'Built 6 deterministic failure detectors behind a pre-set precision gate, the test-regression detector reaching **0.966 precision on 145 hand-labelled events**.',
    ],
  },
  {
    name: 'NaviSense, Assistive Navigation App',
    stack: 'Flutter · YOLOv8n TFLite · ML Kit · Gemini · Firebase',
    period: 'Mar 2026',
    points: [
      '**Won 1st place at Hack4Innovation 2026** with an Android app for visually impaired users, built with a three-person team.',
      'Detects **15 street hazard classes on device** with YOLOv8n on TFLite and reads signs in **more than 15 Indian scripts** through ML Kit, speaking every result aloud.',
    ],
  },
  {
    name: 'Sentinel, Pull Request Security Agent',
    stack: 'Python · FastAPI · DuckDB',
    period: 'May 2026',
    points: [
      'Async agent that ingests **signed GitHub webhooks** and checks each pull request through the OSV.dev, npm, PyPI and Socket.dev APIs to flag leaked credentials and risky dependencies.',
      'External lookups **fail open**, so deterministic findings still alert when a third-party API is down.',
    ],
  },
  {
    name: 'AI Mock Interview Platform',
    stack: 'Next.js · React · TypeScript · FastAPI · SQLite',
    period: 'Nov 2025',
    link: 'https://github.com/chaitanyamedidar/Mock-Interview',
    points: [
      'Two-round interview platform used by my college department, with a **voice behavioral round through VAPI** and a **coding round in a Monaco editor**.',
      '**Gemini 2.5 Flash scores submitted code** on correctness, complexity and practices, and grades uploaded resumes against a six-parameter rubric.',
    ],
  },
  {
    name: 'MLOps Car Price Predictor',
    stack: 'MLflow · Databricks · Docker · Kubernetes',
    period: 'Oct 2025',
    link: 'https://github.com/chaitanyamedidar/ML-Ops',
    points: [
      'Trained and compared four regression models on **8,128 CarDekho listings** with MLflow tracking, the Random Forest model reaching **0.966 test R²**.',
      'Served the model through **Databricks Model Serving** behind a Node.js proxy and a React frontend, with Docker Compose, Kubernetes manifests and GitHub Actions CI/CD.',
    ],
  },
  {
    name: 'AI Student Query Assistant',
    stack: 'n8n · Claude API · Gemini · Telegram',
    period: 'Nov 2026',
    points: [
      '**45-node multi-agent Telegram assistant** where a Gemini planning agent classifies each query into 6 categories as structured JSON and routes it to Claude specialist agents.',
    ],
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Go', 'C++', 'Java', 'SQL'] },
  { group: 'AI engineering', items: ['Gemini API', 'Claude API', 'AI agents', 'RAG', 'Embeddings', 'Vector databases', 'Prompt design', 'Model evaluation', 'n8n', 'Ollama'] },
  { group: 'Machine learning', items: ['PyTorch', 'HuggingFace Transformers', 'LoRA / QLoRA fine-tuning', 'scikit-learn', 'XGBoost', 'LightGBM', 'MLflow', 'Databricks', 'TFLite'] },
  { group: 'Web & APIs', items: ['React', 'Next.js', 'Three.js', 'GLSL', 'Tailwind CSS', 'RTK Query', 'FastAPI', 'Node.js', 'REST APIs', 'SQLite'] },
  { group: 'Cloud & DevOps', items: ['Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD', 'Linux', 'Prometheus', 'Grafana', 'Google Cloud', 'Vercel'] },
];

export const achievements = [
  '**1st Place**: Hackquinox 2.0, Hack4Innovation 2026, GDG VESIT TechSprint, Ideathon 2025. Two of them national-level hackathons.',
  '**Top 125 of 800+** at Cardano Asia IBW 2025.',
  '**3rd Place**, Kewalramani Public Speaking, Jai Hind College.',
  '**Head of Design**, VESLit Circle, VESIT. **Software Lead**, MBFTL, VESIT.',
];

export const certifications = [
  '**Google Cloud**: Basics of Google Cloud Compute, Set Up a Google Cloud Network, Monitoring in Google Cloud',
  '**AWS Academy**: Cloud Foundations, Generative AI Foundations',
  '**Microsoft Certified**: Azure AI Fundamentals',
  '**NVIDIA**: Fundamentals of Deep Learning, Applications of AI for Anomaly Detection',
];

// Stations in flight order. `position` is world space in the 3D route (the ship starts near the
// origin and flies toward +Z); `radius` is the body's visual size in scene units.
// Models are the Sketchfab planets packed into public/models/planets/.
export const stations = [
  {
    id: 'about',
    index: '01',
    label: 'About',
    title: 'Home star',
    blurb: 'Who I am, where I study, and what I am looking for.',
    color: '#ffd28a',
    kind: 'star',
    model: null,
    radius: 11,
    position: [46, 16, 96],
    spin: 0.03,
    tilt: 0,
    animate: true,
  },
  {
    id: 'experience',
    index: '02',
    label: 'Experience',
    title: 'Flight records',
    blurb: 'Mentorship at CNCF Meshery, AI model evaluation, and merged contributions across major open source projects.',
    color: '#7dd3fc',
    kind: 'planet',
    model: '/models/planets/betahydri.glb',
    exposure: 1.35,
    radius: 4.6,
    position: [-42, -3, 150],
    spin: 0.05,
    tilt: 0.25,
  },
  {
    id: 'projects',
    index: '03',
    label: 'Projects',
    title: 'Build archives',
    blurb: 'LLM fine-tuning research, on-device vision, security tooling, MLOps and AI agents.',
    color: '#c084fc',
    kind: 'planet',
    model: '/models/planets/purple.glb',
    emissive: 0.12,
    exposure: 0.82,
    radius: 5.2,
    position: [56, 10, 214],
    spin: 0.04,
    tilt: -0.2,
    animate: true,
  },
  {
    id: 'skills',
    index: '04',
    label: 'Skills & awards',
    title: 'Systems matrix',
    blurb: 'What I work with, then the wins and certifications that back it up.',
    color: '#34d399',
    kind: 'planet',
    model: '/models/planets/serendip.glb',
    radius: 4.0,
    position: [-26, 20, 278],
    spin: 0.07,
    tilt: -0.3,
  },
  {
    id: 'contact',
    index: '05',
    label: 'Contact',
    title: 'Open channel',
    blurb: 'Email, profiles and the résumé. The fastest way to reach me.',
    color: '#fbbf24',
    kind: 'planet',
    model: '/models/planets/phoenix.glb',
    radius: 4.3,
    position: [14, 30, 350],
    spin: 0.06,
    tilt: 0.35,
  },
];

// Framing for the résumé overlay.
export const dossier = {
  bureau: 'Pioneer Fleet · Personnel Bureau',
  fileNo: 'PF-2027-0819',
  clearance: 'Level 05',
  status: 'Active · available for missions',
};

// Attribution required by the CC-BY licenses of the Sketchfab assets.
export const credits = [
  { title: 'SPACESHIP - CB2', author: 'Lezalit', url: 'https://sketchfab.com/3d-models/spaceship-cb2-b9708d29e85746c891b48075a8a1e70a' },
  { title: 'Earth', author: 'AirStudios', url: 'https://sketchfab.com/3d-models/earth-5f9c35be31a047928eace8b415a8ee3a' },
  { title: 'Planet Beta Hydri', author: 'Duael', url: 'https://sketchfab.com/3d-models/planet-beta-hydri-free-sample-8430b71ced264065bcb3d2afb7086470' },
  { title: 'Purple Planet', author: 'Yo.Ri', url: 'https://sketchfab.com/3d-models/purple-planet-264eb22207184fc99a5e3b1279a763b8' },
  { title: 'Planet Of Phoenix', author: 'ARCTIC WOLVES', url: 'https://sketchfab.com/3d-models/planet-of-phoenix-bbe2737a863445f7bb2a6901d10b090a' },
  { title: 'Planet Serendip', author: 'Duael', url: 'https://sketchfab.com/3d-models/planet-serendip-free-sample-b80dd5f7375448ceb60fc63bce90814f' },
];
