export const profile = {
  name: 'Rosheni Bolonne',
  handle: 'rosheni.exe',
  title: 'Third-Year Undergraduate | IT — AI Specialization',
  level: 3,
  xp: 78,
  tagline: 'turning caffeine + curiosity into neural nets....',
  tags: ['AI / ML', 'Data Science', 'Computer Vision', 'NLP', 'MERN Stack', 'Python'],
  bio: "Bio science kid turned AI nerd. I learn by building stuff nobody asked for, running into errors at 2AM, and mass consuming caffeine. Sometimes the code works. Sometimes it's art. Currently obsessed with making machines read emotions, answer exam questions, and predict sales — basically everything I'm bad at doing myself.",
  location: 'Moratuwa, Sri Lanka',
};

export const projects = [
  {
    id: 'lumora', name: 'Lumora', sub: 'Mindfulness & Focus Experience', status: 'Featured Main Quest',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Lucide React', 'Vite'],
    desc: 'A cinematic mindfulness and focus experience designed as a quiet refuge from digital noise. Immersive nature scenes, liquid-glass interface details, and a gentle early-access journey invite visitors to slow down and create with intention.',
    link: null as string | null,
  },
  {
    id: 'studybuddy', name: 'StudyBuddy AI', sub: 'RAG-Powered Study Assistant', status: 'In Progress',
    tech: ['Python', 'Flask', 'React', 'LangChain', 'ChromaDB', 'Ollama (Llama 3.1)'],
    desc: 'Upload lecture PDFs, ask a question, and get context-aware answers with exact page citations. Uses a locally hosted LLM and vector database for private, no-API-cost studying.',
    link: 'https://github.com/Rosheni-a11y/studybuddy-ai',
  },
  {
    id: 'emotion', name: 'Real-Time Emotion Detection System', sub: 'Computer Vision · CNN', status: 'In Progress',
    tech: ['Python', 'OpenCV', 'TensorFlow / Keras', 'CNN', 'NumPy'],
    desc: 'A webcam-based facial expression recognizer for seven expressions. Built with a CNN trained on FER-2013 and designed to process frames in real time.',
    link: 'https://github.com/Rosheni-a11y/Real-Time-Emotion-Detection',
  },
  {
    id: 'jewelry', name: 'Jewelry E-Commerce + Sales Prediction', sub: 'MERN · Machine Learning', status: 'Group Project',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Python', 'Scikit-learn'],
    desc: 'A six-member group project combining an e-commerce experience with a Random Forest model that forecasts monthly jewelry sales. Rosheni led the product-management module.',
    link: 'https://github.com/DevDilshan/Jewelry-Sales-Prediction/tree/dev',
  },
  {
    id: 'resume', name: 'AI-Powered Resume Analyzer', sub: 'NLP · TF-IDF', status: 'In Progress',
    tech: ['Python', 'Flask', 'React', 'spaCy / NLTK', 'Scikit-learn'],
    desc: 'Scores résumé and job-description alignment with TF-IDF and cosine similarity, surfaces missing keywords, and parses résumé details from PDF or DOCX.',
    link: 'https://github.com/Rosheni-a11y/AI-Resume-Analyzer',
  },
];

export const skills = [
  { category: 'Programming Languages', items: [['Python', 85], ['JavaScript', 80], ['Java', 65], ['SQL', 70]] },
  { category: 'Frontend', items: [['HTML / CSS', 88], ['React', 78]] },
  { category: 'Backend', items: [['Node.js / Express.js', 75], ['Flask', 70], ['SpringBoot', 45], ['REST APIs', 78]] },
  { category: 'Data Science & ML', items: [['Scikit-learn', 75], ['Pandas / NumPy', 78], ['TensorFlow / Keras', 60], ['Data Preprocessing & EDA', 80]] },
  { category: 'AI & NLP', items: [['LangChain / RAG', 58], ['OpenCV / MediaPipe', 65], ['spaCy / NLTK', 55], ['ChromaDB', 50]] },
  { category: 'Databases', items: [['MongoDB', 75], ['MySQL', 68]] },
  { category: 'Tools', items: [['Git / GitHub', 80], ['Jupyter / Colab', 82], ['Postman', 72]] },
] as const;

export const education = [
  { title: 'BSc (Hons) in Information Technology — AI Specialization', place: 'Sri Lanka Institute of Information Technology', period: '2024–2028', detail: '3.92 / 4.0 · Current' },
  { title: 'G.C.E. Advanced Level — Biological Science', place: "St. Bridget's Convent", period: '2020–2023', detail: 'Science Society · Western Band · School Choir · Badminton Team' },
];

export const certifications = [
  { name: 'ML Specialization — Supervised ML: Regression & Classification', issuer: 'Coursera · Andrew Ng', year: '2026' },
  { name: 'GenAI 101 with Pieces', issuer: 'Generative AI · Prompt Engineering · LLM Applications', year: '2025' },
  { name: 'Postman API Fundamentals Student Expert', issuer: 'REST API Testing & Validation', year: '2025' },
  { name: 'Programming in Python', issuer: 'University of Moratuwa', year: '2025' },
];

export const achievements = [
  { name: 'Dean’s List — Year 2 Semester 2', detail: 'GPA: 3.92 / 4.0', rarity: 'EPIC' },
  { name: 'LeadSpring 2025 · IEEE IAS & PES, SLIIT Student Branch', detail: 'Publicity Team Member · Emerging Member', rarity: 'RARE' },
];

export const contacts = [
  { label: 'GitHub', value: 'Rosheni-a11y', href: 'https://github.com/Rosheni-a11y' },
  { label: 'LinkedIn', value: 'Rosheni Bolonne', href: 'https://www.linkedin.com/in/roshenibolonne/' },
  { label: 'Email', value: 'roshenibolonne@gmail.com', href: 'mailto:roshenibolonne@gmail.com' },
];
