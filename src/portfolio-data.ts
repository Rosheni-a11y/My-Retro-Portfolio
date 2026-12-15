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
  sourceNote?: string;
};

export const projects: Project[] = [
  {
    id: 'field-quest', name: "Rosheni’s Field Quest", sub: 'Interactive Pixel-Art Portfolio Treasure Hunt', status: 'Featured Portfolio Experience',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React'],
    desc: "A one-page retro pixel-art portfolio adventure. Explore a hand-crafted map with a walking character, unlock chapters about Rosheni’s journey, explore project journals, and claim the résumé as the final treasure.",
    cover: '/projects/field-quest-cover.svg', github: 'https://github.com/Rosheni-a11y/My-Retro-Portfolio',
    deployment: 'https://roshenios95.vercel.app', deploymentLabel: 'Open treasure-hunt portfolio',
  },
  {
    id: 'studybuddy', name: 'StudyBuddy AI', sub: 'Agentic RAG Study Assistant', status: 'Live demo available',
    tech: ['React · Vite · Three.js', 'Flask · Gradio', 'LangChain · ChromaDB', 'all-MiniLM-L6-v2', 'Qwen 3.8 27B · Groq', 'Firebase Auth · Firestore', 'Hugging Face Spaces'],
    desc: 'An agentic RAG study assistant for lecture PDFs: upload multiple documents, ask questions grounded in notes, and generate quizzes, flashcards, or summaries with source citations. The README also documents Google sign-in, private per-user notes, saved chat history, ChromaDB persistence, and a Three.js landing experience.',
    cover: '/projects/studybuddy-cover.svg',
    github: 'https://github.com/Rosheni-a11y/studybuddy-ai', deployment: 'https://studybuddy-ai.vercel.app/', deploymentLabel: 'Open live demo',
  },
  {
    id: 'ecocycle', name: 'EcoCycle', sub: 'AI-Assisted Waste-Pickup Platform', status: 'Community & sustainability',
    tech: ['React · Vite · Leaflet', 'Flutter · flutter_map', 'ASP.NET Core 8 · EF Core · Npgsql', 'Python · FastAPI', 'Supabase · PostgreSQL · Auth · Storage', 'OpenAI GPT-4o-mini'],
    desc: 'A resident, collector, and council waste-pickup platform. Residents submit photo-backed pickups; four AI agents classify and route requests while rule checks flag risky cases for admin approval. Collectors manage mapped routes, and residents earn reward points when pickups are completed. The README covers both the React web client and Flutter mobile app.',
    cover: '/projects/ecocycle-cover.svg',
    github: 'https://github.com/DevDilshan/EcoCycle-Webapp', deployment: 'https://eco-cycle-webapp.vercel.app/',
  },
  {
    id: 'drowsy-guard', name: 'Drowsy Guard', sub: 'Mobile Driver-Safety App', status: 'API deployed · mobile app',
    tech: ['Flutter · Dart', 'Google ML Kit', 'FastAPI', 'SQLite', 'Render'],
    desc: "A Flutter driver-safety app that uses the front camera and on-device face cues to detect prolonged eye closure, head tilt or nodding, yawning, and loss of face tracking. It issues escalating sound, visual, and vibration alerts, groups events into trip sessions, and provides trip history. An optional FastAPI backend supports frame analysis and SQLite event storage.",
    cover: '/projects/drowsy-guard-cover.svg',
    github: 'https://github.com/Rosheni-a11y/drowsy-guard', deployment: 'https://drowsy-guard-mmxw.onrender.com', deploymentLabel: 'Open deployed API',
  },
  {
    id: 'resume', name: 'AI Resume Analyzer', sub: 'NLP · Resume-to-Role Matching', status: 'AI & career tools',
    tech: ['Python', 'Flask', 'PyPDF2', 'spaCy', 'scikit-learn', 'React · Vite'],
    desc: "A web app that parses a PDF résumé and compares it with a pasted job description using a curated database of 300+ skills, abbreviation-aware matching, and TF-IDF cosine similarity. It returns a match score, matching and missing keywords, and practical improvement suggestions.",
    cover: '/projects/resume-analyzer-cover.svg',
    github: 'https://github.com/Rosheni-a11y/AI-Resume-Analyzer', deployment: null,
  },
  {
    id: 'jewelry', name: 'Jewelry Sales Prediction', sub: 'Jewelry Retail · Sales Forecasting', status: 'README unavailable · dev branch',
    tech: [],
    desc: "No README was available on the requested dev branch or the repository’s default branch when checked, so this portfolio does not guess the project summary or technology stack. Open the repository to inspect its source.",
    cover: '/projects/jewelry-cover.svg',
    github: 'https://github.com/DevDilshan/Jewelry-Sales-Prediction/tree/dev', deployment: 'https://beceff.vercel.app/shop',
    sourceNote: 'README not found on the requested dev branch or default branch at review time.',
  },
  {
    id: 'emotion', name: 'Real-Time Emotion Detection System', sub: 'Computer Vision · CNN', status: 'Computer vision project',
    tech: ['Python', 'OpenCV', 'TensorFlow / Keras', 'CNN', 'NumPy'],
    desc: 'A webcam-based facial-expression recognizer that detects faces and classifies seven emotions in real time. Its CNN is trained on FER-2013; OpenCV handles webcam capture and face detection, and predictions are smoothed to reduce label flicker. The README reports approximately 56% validation accuracy on FER-2013.',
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
