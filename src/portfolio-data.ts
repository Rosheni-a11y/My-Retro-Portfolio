export const profile = {
  name: 'Rosheni Bolonne',
  handle: 'rosheni.exe',
  title: 'Third-year BSc (Hons) Information Technology undergraduate · Artificial Intelligence specialization',
  level: 3,
  xp: 78,
  tagline: 'turning caffeine + curiosity into neural nets....',
  tags: ['AI / ML', 'Data Science', 'Computer Vision', 'NLP', 'MERN Stack', 'Python'],
  bio: "I moved from Biology A/Ls into technology and am now a third-year BSc (Hons) Information Technology undergraduate specializing in Artificial Intelligence. I'm a Software Engineering Intern at PeoplesHR, interested in AI engineering, data science, new AI trends, and problem-solving. Robotics is a long-term dream, and I'm excited to learn IoT and hardware.",
  location: 'Moratuwa, Sri Lanka',
};

export type Project = {
  id: string;
  name: string;
  sub: string;
  status: string;
  tech: string[];
  desc: string;
  cover: string;
  github: string;
  deployment: string | null;
  deploymentLabel?: string;
  apk?: { href: string; label: string };
  sourceNote?: string;
};

export const projects: Project[] = [
  {
    id: 'field-quest', name: "Rosheni’s Field Quest", sub: 'Interactive Pixel-Art Portfolio Treasure Hunt', status: 'Featured Portfolio Experience',
    tech: ['React 18', 'TypeScript', 'Vite 6', 'Hand-written CSS', 'Lucide React'],
    desc: "A one-page retro pixel-art portfolio adventure. A pixel explorer walks a hand-drawn map of eight treasure stops; opening each chest unlocks a chapter of Rosheni’s journey, from her move out of Biology A/Ls to her project journals. Discovered stops stay open for revisiting, and the final chest holds her résumé.",
    cover: '/projects/field-quest-cover.svg', github: 'https://github.com/Rosheni-a11y/My-Retro-Portfolio',
    deployment: 'https://roshenios95.vercel.app/', deploymentLabel: 'Open treasure-hunt portfolio',
  },
  {
    id: 'studybuddy', name: 'StudyBuddy AI', sub: 'Agentic RAG Study Assistant', status: 'Live demo available',
    tech: ['React · Vite · Three.js', 'Flask · Gradio', 'LangChain · ChromaDB', 'all-MiniLM-L6-v2 (ONNX)', 'Qwen 3.8 27B · Groq', 'Firebase Auth · Firestore', 'Vercel · Hugging Face Spaces'],
    desc: 'An agentic RAG study assistant for lecture PDFs. Upload several documents and ask questions answered only from your own notes, with citations showing which passages each answer came from. An agent layer routes requests across six tools covering Q&A, MCQ quiz generation, summaries, flashcards, and adaptive explanations. Google sign-in keeps each user’s notes private through ChromaDB metadata filtering, and chat history is saved to Firestore.',
    cover: '/projects/studybuddy-cover.svg',
    github: 'https://github.com/Rosheni-a11y/studybuddy-ai', deployment: 'https://studybuddy-ai-sigma-lac.vercel.app/', deploymentLabel: 'Open live demo',
  },
  {
    id: 'ecocycle', name: 'EcoCycle', sub: 'AI-Assisted Waste-Pickup Platform', status: 'Community & sustainability',
    tech: ['React 19 · Vite · Leaflet', 'Flutter · flutter_map', 'ASP.NET Core 8 · EF Core · Npgsql', 'Python · FastAPI', 'Supabase · PostgreSQL · Auth · Storage', 'OpenAI gpt-4o-mini'],
    desc: 'A waste-pickup platform serving residents, collectors, and council admins. Residents book a pickup with a photo, and a pipeline of four AI agents classifies the waste, applies business rules, and selects a collector and day, pausing anything risky for admin approval. Collectors work mapped routes on web or mobile and mark stops collected, which completes the pickup and awards reward points in one step. Zone outlines are enforced, so a pin dropped outside the chosen zone is refused.',
    cover: '/projects/ecocycle-cover.svg',
    github: 'https://github.com/DevDilshan/EcoCycle-Webapp', deployment: 'https://eco-cycle-webapp.vercel.app/',
  },
  {
    id: 'drowsy-guard', name: 'Drowsy Guard', sub: 'Mobile Driver-Safety App', status: 'API deployed · mobile app',
    tech: ['Flutter · Dart', 'Google ML Kit', 'FastAPI · Python', 'SQLite · SQLAlchemy async', 'Render', 'GitHub Actions'],
    desc: "A Flutter driver-safety app that watches the driver’s face through the front camera using on-device Google ML Kit. It detects prolonged eye closure, head tilt, turning, nodding off, yawning, and loss of face tracking, then issues escalating warning and danger alerts with sound, colour, and vibration. A drowsiness state machine with hysteresis and smoothing reduces false alarms, and events are grouped into trip sessions with expandable trip history. An optional FastAPI backend stores events in SQLite and supports server-side frame analysis.",
    cover: '/projects/drowsy-guard-cover.svg',
    github: 'https://github.com/Rosheni-a11y/drowsy-guard', deployment: 'https://drowsy-guard-mmxw.onrender.com/docs', deploymentLabel: 'Open deployed API docs',
    apk: { href: '/app-release.apk', label: 'DOWNLOAD ANDROID APK' },
  },
  {
    id: 'resume', name: 'AI Resume Analyzer', sub: 'NLP · Resume-to-Role Matching', status: 'AI & career tools',
    tech: ['Python · Flask', 'PyPDF2', 'spaCy', 'scikit-learn (TF-IDF)', 'React · Vite'],
    desc: "A web app that scores how well a résumé matches a job description. It extracts text from an uploaded PDF with PyPDF2, then compares it against a curated database of over 300 technical and professional skills using abbreviation-aware matching that recognises pairs like NLP and Natural Language Processing. It returns a colour-coded match score, matching and missing keywords as visual chips, and actionable improvement suggestions, with TF-IDF cosine similarity as a secondary semantic score.",
    cover: '/projects/resume-analyzer-cover.svg',
    github: 'https://github.com/Rosheni-a11y/AI-Resume-Analyzer', deployment: null,
  },
  {
    id: 'jewelry', name: 'Jewelry Sales Prediction', sub: 'Jewelry Retail · Sales Forecasting', status: 'Retail forecasting · team project',
    tech: ['React · Vite · TypeScript', 'Tailwind CSS · Radix UI', 'Recharts', 'Node.js · Express', 'MongoDB · Mongoose', 'Python · Flask', 'scikit-learn · pandas'],
    desc: "A jewellery retail platform with a sales-forecasting model attached. A React storefront and admin dashboard sit on an Express and MongoDB backend, while a separate Flask service loads a trained scikit-learn pipeline to predict sales. Its endpoints return per-item and whole-catalogue forecasts, and generate market insights and stock recommendations from recent sales pulled from MongoDB.",
    cover: '/projects/jewelry-cover.svg',
    github: 'https://github.com/DevDilshan/Jewelry-Sales-Prediction', deployment: 'https://beceff.vercel.app/',
    sourceNote: 'This repository has no README; the summary and stack were derived from the dev-branch dependency files and ml_model source.',
  },
  {
    id: 'emotion', name: 'Real-Time Emotion Detection System', sub: 'Computer Vision · CNN', status: 'Computer vision project',
    tech: ['Python', 'OpenCV', 'TensorFlow / Keras', 'CNN', 'NumPy'],
    desc: 'A webcam-based facial-expression recogniser that detects faces and classifies each into one of seven emotions in real time. The CNN stacks three convolutional blocks with batch normalisation, max pooling, and dropout, trained on FER-2013 with on-the-fly augmentation and class weights to counter dataset imbalance. OpenCV handles capture and Haar Cascade face detection, and predictions are smoothed across recent frames so labels stay steady instead of flickering. The README reports approximately 56% validation accuracy on FER-2013.',
    cover: '/projects/emotion-cover.svg',
    github: 'https://github.com/Rosheni-a11y/Real-Time-Emotion-Detection', deployment: null,
  },
];

export const skills = [
  { category: 'Programming Languages', items: [['Python', 85], ['JavaScript', 80], ['TypeScript', 70], ['Java', 65], ['C#', 55], ['SQL', 70]] },
  { category: 'Frontend', items: [['HTML / CSS', 88], ['React', 78], ['Tailwind CSS', 72], ['Next.js', 60]] },
  { category: 'Backend', items: [['Node.js / Express.js', 75], ['Flask', 70], ['SpringBoot', 45], ['REST APIs', 78]] },
  { category: 'Data Science & ML', items: [['Scikit-learn', 75], ['Pandas / NumPy', 78], ['TensorFlow / Keras', 60], ['PyTorch', 55], ['Data Preprocessing & EDA', 80], ['Data Visualization', 65]] },
  { category: 'AI & NLP', items: [['LangChain / RAG', 58], ['OpenCV / MediaPipe', 65], ['spaCy / NLTK', 55], ['Hugging Face', 55], ['Prompt Engineering', 70], ['Ollama', 50], ['ChromaDB', 50]] },
  { category: 'Databases', items: [['MongoDB', 75], ['MySQL', 68]] },
  { category: 'Tools & DevOps', items: [['Git / GitHub', 80], ['Jupyter / Colab', 82], ['Postman', 72], ['Docker', 55], ['VS Code', 78], ['Figma', 60], ['Linux / CLI', 55]] },
  { category: 'Cloud & Deployment', items: [['Vercel / Netlify', 78], ['AWS Basics', 45], ['GCP Basics', 45]] },
] as const;

export const education = [
  { title: "BSc (Hons) in Information Technology — AI Specialization", place: 'Sri Lanka Institute of Information Technology', period: '2024–2028', detail: '3.92 / 4.0 · Current' },
  { title: "G.C.E. Advanced Level — Biological Science", place: "St. Bridget’s Convent", period: '2020–2023', detail: 'Science Society · Western Band · School Choir · Badminton Team' },
];

export const certifications = [
  { name: 'Claude 101', issuer: 'Anthropic', year: '2026', url: 'https://www.linkedin.com/in/rosheni-bolonne-b10677282/details/certifications/' },
  { name: 'Claude Code 101', issuer: 'Anthropic', year: '2026', url: 'https://www.linkedin.com/in/rosheni-bolonne-b10677282/details/certifications/' },
  { name: "ML Specialization — Supervised ML: Regression & Classification", issuer: 'Coursera · Andrew Ng', year: '2026' },
  { name: 'GenAI 101 with Pieces', issuer: 'Generative AI · Prompt Engineering · LLM Applications', year: '2025' },
  { name: 'Postman API Fundamentals Student Expert', issuer: 'REST API Testing & Validation', year: '2025' },
  { name: 'Programming in Python', issuer: 'University of Moratuwa', year: '2025' },
];

export const achievements = [
  { name: "Dean’s List · Two Consecutive Semesters", detail: 'GPA 3.75+ · Year 2, Semester 2 and Year 3, Semester 1', rarity: 'EPIC' },
  { name: "Top 10 Finalist · Mini Hackathon ’26", detail: 'Team ByteForce placed among the Top 10 finalists from 50+ participating teams · MS Club, SLIIT', rarity: 'EPIC' },
  { name: 'Development Volunteer · MS Club', detail: 'Development volunteer in an MS Club subcommittee at SLIIT', rarity: 'RARE' },
  { name: 'LeadSpring 2025 · IEEE IAS & PES', detail: 'Publicity Team Member · Emerging Member · SLIIT Student Branch', rarity: 'RARE' },
];

export const contacts = [
  { label: 'GitHub', value: 'Rosheni-a11y', href: 'https://github.com/Rosheni-a11y' },
  { label: 'LinkedIn', value: 'Rosheni Bolonne', href: 'https://www.linkedin.com/in/roshenibolonne/' },
  { label: 'Email', value: 'roshenibolonne@gmail.com', href: 'mailto:roshenibolonne@gmail.com' },
  { label: 'Phone', value: '070 145 0088', href: 'tel:+94701450088' },
];
