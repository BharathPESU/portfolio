export const personalInfo = {
  name: "Bharath CD",
  email: "cdbharath234@gmail.com",
  github: "https://github.com/BharathPESU",
  linkedin: "https://www.linkedin.com/in/bharath-cd-97b128340",
  leetcode: "https://leetcode.com/234bharathcd",
  resume: "/assets/resume.pdf",
  bio: "Winner of Google Gen AI Exchange Hackathon (1st among 270K+ devs). Building scalable cloud apps with Next.js, Firebase, and Python. Passionate about GenAI, IoT, and impactful technology.",
  tagline: "Full-Stack Developer & AI/ML Engineer",
};

export const stats = [
  { number: 2, suffix: "", label: "Hackathon Wins" },
  { number: 270000, suffix: "+", label: "Total Participants" },
  { number: 275000, suffix: "", label: "Prize Won (₹)", prefix: "₹" },
  { number: 100, suffix: "", label: "National Ranking", prefix: "Top " },
];

export const projects = [
  {
    id: "agrisense",
    title: "AgriSense",
    description:
      "AI-powered smart agriculture platform with IoT sensors and ML-based crop recommendations. Features real-time soil analysis, crop disease diagnosis, and multilingual support for farmers.",
    stack: ["Python", "GCP", "IoT", "Firebase", "React"],
    images: ["/assets/agrisense-1.jpg", "/assets/agrisense-2.jpg", "/assets/agrisense-3.jpg"],
    github: null,
  },
  {
    id: "careerlens",
    title: "CareerLens",
    description:
      "AI career co-pilot with resume analysis, skill gap identification, and personalized job matching. Won 1st place at Google Gen AI Exchange Hackathon among 270,000+ developers.",
    stack: ["Next.js", "GenAI", "Firebase", "Node.js"],
    images: ["/assets/careerlens-1.jpg", "/assets/careerlens-2.jpg", "/assets/careerlens-3.jpg"],
    github: null,
  },
  {
    id: "peerlink",
    title: "PeerLink",
    description:
      "Decentralized P2P file sharing app with WebRTC for instant, serverless transfers. Features chat, downloads management, and offline file discovery.",
    stack: ["React", "WebRTC", "Express", "Socket.io"],
    images: ["/assets/peerlink-1.jpg", "/assets/peerlink-2.jpg", "/assets/peerlink-3.jpg"],
    github: null,
  },
  {
    id: "meta",
    title: "META",
    description:
      "AI-driven environmental monitoring platform built for the OpenEnv Hackathon by Meta x Scaler. Selected among Top 800 teams out of 31,000+ registrations.",
    stack: ["Python", "TensorFlow", "GCP", "IoT"],
    images: ["/assets/meta-1.jpg", "/assets/meta-2.jpg", "/assets/meta-3.jpg"],
    github: "https://github.com/BharathPESU/META.git",
  },
];

export const achievements = [
  {
    id: 1,
    title: "Google Gen AI Exchange Hackathon",
    description: "1st place among 270,000+ developers for CareerLens — a GenAI-powered career advisory platform.",
    stats: [{ value: "270K+", label: "Participants" }, { value: "₹2L", label: "Prize" }],
    badge: "WINNER",
    badgeColor: "amber" as const,
    date: "Feb 2026",
    icon: "trophy",
  },
  {
    id: 2,
    title: "Inferentia 2.0 Hackathon",
    description: "Led team ERROR_404 to build an AI solution within 24 hours; won 1st place at the 24-hour state-level hackathon conducted by AURA, the AIML Club of PES University.",
    stats: [{ value: "1st", label: "Place" }, { value: "₹35K", label: "Prize" }],
    badge: "WINNER",
    badgeColor: "amber" as const,
    date: "Sep 2025",
    icon: "trophy",
  },
  {
    id: 3,
    title: "Top 100 Finalist — Google Gen AI Hackathon",
    description: "Ranked among the Top 100 finalists out of 90,000+ participants in the national-level Google Gen AI Hackathon.",
    stats: [{ value: "90K+", label: "Participants" }, { value: "Top 100", label: "Ranking" }],
    badge: "FINALIST",
    badgeColor: "blue" as const,
    date: "2025",
    icon: "award",
  },
  {
    id: 4,
    title: "OpenEnv Hackathon Finalist",
    description: "Selected among Top 800 teams out of 31,000+ registrations. India's Biggest AI Hackathon by Meta x Scaler. Team: Error_404.",
    stats: [{ value: "31K+", label: "Teams" }, { value: "Top 800", label: "Finalists" }],
    badge: "FINALIST",
    badgeColor: "blue" as const,
    date: "Apr 2026",
    icon: "award",
  },
];

export const certificates = [
  {
    id: 1,
    title: "Google Gen AI Exchange Hackathon Winner",
    subtitle: "Certificate of Excellence — CareerLens Project",
    image: "/assets/cert-google.jpg",
  },
  {
    id: 2,
    title: "Inferentia 2.0 Hackathon Winner",
    subtitle: "Certificate of Achievement — AgriSense Project",
    image: "/assets/cert-inferentia.jpg",
  },
];

export const skillBadges = [
  "The Arcade Trivia",
  "Google Cloud Computing Foundations",
  "Level 3: GenAIus Regimes",
  "Prompt Design in Vertex AI",
  "Level 2: Data Flow",
  "Level 1: Security Operations",
];

export const skills = [
  {
    category: "Programming",
    items: ["C", "C++", "Python", "JavaScript"],
    color: "#D97706",
  },
  {
    category: "Web Development",
    items: ["React", "Next.js", "Express", "Node.js"],
    color: "#3B82F6",
  },
  {
    category: "Cloud & DevOps",
    items: ["GCP", "Vertex AI", "BigQuery", "Firebase", "CI/CD"],
    color: "#8B5CF6",
  },
  {
    category: "AI/ML",
    items: ["GenAI", "scikit-learn", "TensorFlow", "Vision API", "Gemini"],
    color: "#06B6D4",
  },
  {
    category: "IoT",
    items: ["Raspberry Pi", "ESP32", "MQTT"],
    color: "#22C55E",
  },
  {
    category: "Databases",
    items: ["MongoDB", "Firestore", "Realtime DB"],
    color: "#EF4444",
  },
];

export const carouselWords = [
  "PYTHON", "REACT", "NEXT.JS", "GCP", "GENAI", "FIREBASE", "TENSORFLOW", "IOT",
  "MONGODB", "VERTEX AI", "SCIKIT", "ESP32", "TAILWIND", "NODE.JS", "DOCKER", "KUBERNETES",
  "TYPESCRIPT", "GRAPHQL", "REDIS", "KAFKA", "PYTORCH", "HUGGINGFACE", "OPENCV", "MLFLOW",
  "FASTAPI", "FLASK", "AWS", "AZURE", "GITHUB", "LINUX", "SQL", "NOSQL",
  "REST", "WEBSOCKET", "OAUTH", "JWT", "CI/CD", "TERRAFORM", "ANSIBLE", "PROMETHEUS",
  "TENSORRT", "ONNX", "CUDA", "OPENAI", "LLAMA", "MISTRAL", "RAG", "LANGCHAIN",
];
