export interface Publication {
  id: string;
  title: string;
  venue: string;
  type: 'Doctoral' | 'Journal' | 'Conference';
  indexing?: string;
  year: number;
  authors: string;
  description: string;
  link?: string;
}

export interface Patent {
  id: string;
  title: string;
  appNo: string;
  year: number;
  status: string;
  description: string;
  category: string;
}

export interface Experience {
  id: string;
  role: string;
  institution: string;
  location: string;
  period: string;
  current: boolean;
  contributions: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  details?: string;
}

export interface Award {
  id: string;
  title: string;
  year: string;
  organization: string;
  description: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: 'Cloud' | 'AI & ML' | 'Pedagogy' | 'Domain';
}

export const PERSONAL_INFO = {
  name: "G. Kalyan Chakravarthi",
  title: "Assistant Professor | Ph.D. Candidate (Thesis Submitted)",
  department: "Department of Computer Science & Engineering",
  institution: "Gayatri Vidya Parishad College for Degree & P.G. Courses (Autonomous)",
  location: "Visakhapatnam, Andhra Pradesh, India",
  email: "chakrigogula@gmail.com",
  phone: "+91 8019794766",
  photo: "/GKC.png",
  cvFile: "/GKC_CV.pdf",
  bio: "Assistant Professor with over 14 years of dedicated teaching, research, and academic administration experience in Computer Science and Engineering. Doctoral researcher specializing in AI, Machine Learning, Deep Learning, Computer Vision, and Recommender Systems in E-Commerce.",
  phdInfo: {
    status: "Thesis Submitted (2026)",
    university: "GIET University, Gunupur, Odisha",
    title: "Modeling Complementary Product Recommendations in E-Commerce using Learning based Textual and Visual Representations",
  },
  metrics: [
    { label: "Years Experience", value: "14+", sub: "Teaching & Research" },
    { label: "Publications", value: "17+", sub: "Scopus, IEEE & Springer" },
    { label: "Published Patents", value: "3", sub: "Indian Patent Office" },
    { label: "Google Scholar Citations", value: "110", sub: "h-index: 4 | i10-index: 2" },
    { label: "Guided Projects", value: "30+", sub: "25 B.Tech & 5 M.Tech" },
  ],
  socials: {
    linkedin: "https://www.linkedin.com/in/gkalyanchakravarthi",
    googleScholar: "https://scholar.google.com/citations?user=M4oFSQ8AAAAJ&hl=en&oi=ao",
    scopus: "https://www.scopus.com/pages/authors/57215420721",
    orcid: "https://orcid.org/0000-0001-8545-3444",
    webOfScience: "https://www.webofscience.com/wos/author/record/HZL-9458-2023"
  }
};

export const RESEARCH_DOMAINS = [
  {
    title: "Recommender Systems",
    icon: "Sparkles",
    description: "Complementary product recommendation, cross-modal learning, hybrid collaborative filtering, and visual-textual embeddings in E-Commerce.",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "Artificial Intelligence & ML",
    icon: "Brain",
    description: "Deep learning models, CNN architectures, zero-shot classification, Large Language Models (LLMs), and cognitive computing.",
    gradient: "from-indigo-500 to-purple-500"
  },
  {
    title: "Computer Vision & Object Detection",
    icon: "Eye",
    description: "YOLO object recognition, real-time facial mask detection, emotion recognition, and multi-scale image processing.",
    gradient: "from-teal-500 to-emerald-500"
  },
  {
    title: "Natural Language Processing",
    icon: "MessageSquareCode",
    description: "NLP-based Linux assistants, textual embeddings, spam comment classification, and domain-adaptive text representations.",
    gradient: "from-amber-500 to-orange-500"
  },
  {
    title: "Cloud Computing & DevOps",
    icon: "Cloud",
    description: "IIT Roorkee PGP certified in Cloud & DevOps, microservices deployment, agile frameworks, and IoT embedded integration.",
    gradient: "from-sky-500 to-blue-600"
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "doc-1",
    title: "A Lightweight CCA-Based Framework for Complementary Product Recommendation Using Textual Embeddings",
    venue: "Engineering, Technology & Applied Science Research (ETASR)",
    type: "Doctoral",
    indexing: "Scopus Q2",
    year: 2026,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "Proposes a computationally lightweight Canonical Correlation Analysis framework capturing complementary item representations via optimized textual embedding spaces."
  },
  {
    id: "doc-2",
    title: "VisCom-Res: An Efficient Visual Complementary E-Commerce Product Recommendation Using Attention-Enhanced Lightweight Architecture",
    venue: "Internet Technology Letters (Wiley)",
    type: "Doctoral",
    indexing: "Wiley / Scopus",
    year: 2026,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "Introduces VisCom-Res, an attention-augmented visual recommendation network designed for lightweight, high-precision visual complementary product discovery."
  },
  {
    id: "doc-3",
    title: "Leveraging YOLO Models for Enhanced Object Detection and Recognition in E-Commerce",
    venue: "IEEE Xplore",
    type: "Doctoral",
    indexing: "IEEE Xplore / Scopus",
    year: 2025,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "Evaluates multi-scale YOLO architectures for real-time item localization and feature extraction in dynamic e-commerce product catalogs."
  },
  {
    id: "doc-4",
    title: "A Comprehensive Analysis of Machine Learning and Deep Learning Based Product Recommendation System in Cognitive Computing",
    venue: "LNICST 597 Springer Series",
    type: "Doctoral",
    indexing: "Springer / Scopus",
    year: 2024,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "Survey and benchmark analysis of state-of-the-art recommendation models across cognitive computing and cyber-physical e-commerce environments."
  },
  {
    id: "sch-1",
    title: "COMMANDIQ: Intelligent NLP-Based Linux Command Assistant",
    venue: "Journal of Engineering and Technology for Industrial Applications",
    type: "Journal",
    indexing: "Scopus",
    year: 2026,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "Develops an intelligent natural language interface for automated bash/shell command translation and execution assistance."
  },
  {
    id: "sch-2",
    title: "A Hybrid Cross-Modal Deep Learning and Clip-Based Framework for Personalized Fashion Product Recommendations",
    venue: "Journal of Engineering and Technology for Industrial Applications",
    type: "Journal",
    indexing: "Scopus",
    year: 2026,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "Explores OpenAI CLIP and cross-modal attention mechanisms to align visual fashion items with textual user intent."
  },
  {
    id: "sch-3",
    title: "Domain-Adaptive Zero-Shot Image Classification via Clip and Large Language Models",
    venue: "Journal of Engineering and Technology for Industrial Applications",
    type: "Journal",
    indexing: "Scopus",
    year: 2026,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "Combines zero-shot CLIP vision models with LLM prompt engineering for domain adaptation in target image classification."
  },
  {
    id: "sch-4",
    title: "Real Time Facial Mood Based Music, Food, Movies (MFM) Recommendation System Using CNN",
    venue: "Int. Conf. on Recent Research in Computational Sciences & Engineering (ICRRCE)",
    type: "Conference",
    indexing: "Conference Proceedings",
    year: 2025,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "Real-time facial expression analysis utilizing CNNs to dynamic recommend media, culinary options, and entertainment choices."
  },
  {
    id: "sch-5",
    title: "Real Time Multi-Scale Facial Mask Detection and Classification Using Deep Transfer Learning Technique",
    venue: "Int. Journal of Advanced Trends in Computer Science and Engineering (IJATCSE)",
    type: "Journal",
    indexing: "Scopus",
    year: 2020,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "High-speed facial mask compliance detection using fine-tuned transfer learning architectures."
  },
  {
    id: "sch-6",
    title: "An Approach for Obstacle Detection System for Vehicle Using IoT",
    venue: "International Journal of Research in Advent Technology (IJRAT)",
    type: "Journal",
    indexing: "Peer Reviewed",
    year: 2019,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "IoT sensor fusion framework for vehicular distance sensing and automated warning trigger systems."
  },
  {
    id: "sch-7",
    title: "An Embedded System Design for Guiding Visually Impaired Personal",
    venue: "IEEE International Conference on Recent Advances in Energy-efficient Computing and Communication (ICRAECC)",
    type: "Conference",
    indexing: "IEEE Xplore",
    year: 2019,
    authors: "G. Kalyan Chakravarthi et al.",
    description: "Assistive IoT embedded system incorporating real-time distance ultrasonic feedback for visually impaired navigation."
  }
];

export const PATENTS: Patent[] = [
  {
    id: "pat-1",
    title: "Real Time Emotion-Driven Game Recommendation System using Hybrid Collaborative Filtering and Computer Vision",
    appNo: "202641032506A",
    year: 2026,
    status: "Published Indian Patent",
    category: "AI & Computer Vision",
    description: "Invented an emotion-aware gaming recommendation apparatus combining real-time camera affective analysis with hybrid collaborative filtering vectors."
  },
  {
    id: "pat-2",
    title: "Enhancing Urban Mobility and Emergency Response through Smart Traffic Signal Control",
    appNo: "202641016725A",
    year: 2026,
    status: "Published Indian Patent",
    category: "Smart Cities & IoT",
    description: "Adaptive traffic grid management algorithm prioritizing emergency transit vehicles via intelligent camera analytics and signal preemptions."
  },
  {
    id: "pat-3",
    title: "Machine Learning with Data Frame for Classification of Spam Comments from YouTube",
    appNo: "202441102050A",
    year: 2025,
    status: "Published Indian Patent",
    category: "Natural Language Processing",
    description: "Dataframe-optimized machine learning pipeline engineered to filter multi-lingual spam and promotional noise in online video streaming commentary."
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "Assistant Professor",
    institution: "Gayatri Vidya Parishad College for Degree & P.G. Courses (Autonomous)",
    location: "Visakhapatnam, Andhra Pradesh",
    period: "Nov 2016 – Present",
    current: true,
    contributions: [
      "Deliver undergraduate (B.Tech) and postgraduate (M.Tech) courses in Core CS, AI, Machine Learning, Deep Learning, and Web Technologies.",
      "Department M.Tech. Coordinator & Department Project Coordinator overseeing curriculum delivery, lab sessions, and research thesis reviews.",
      "Training & Placement Coordinator & Examination Cell In-charge, coordinating campus recruitment drives and semester evaluation cycles.",
      "Lead NBA & NAAC Accreditation Criterion Coordinator, contributing directly to institutional quality audits and OBE framework implementation.",
      "Faculty Coordinator for ACM and CSI Student Chapters, guiding technical hackathons, coding workshops, and guest lectures.",
      "Published 17+ research papers and 3 Indian patents while supervising over 30 B.Tech & M.Tech capstone projects."
    ]
  },
  {
    id: "exp-2",
    role: "Assistant Professor",
    institution: "Sanketika Vidya Parishad Engineering College",
    location: "Visakhapatnam, Andhra Pradesh",
    period: "Dec 2012 – Nov 2016",
    current: false,
    contributions: [
      "Taught undergraduate courses in Computer Science & Engineering including C Programming, Data Structures, and Compiler Design.",
      "Guided undergraduate student projects, laboratory experiments, and practical coding exercises.",
      "Assisted in departmental administrative planning, student mentoring programs, and academic events.",
      "Maintained high student satisfaction and academic pass percentages through interactive teaching techniques."
    ]
  }
];

export const EDUCATIONS: Education[] = [
  {
    id: "edu-1",
    degree: "Ph.D. in Computer Science & Engineering",
    institution: "GIET University, Gunupur, Odisha",
    period: "Submitted 2026",
    grade: "Thesis Submitted",
    details: "Thesis: Modeling Complementary Product Recommendations in E-Commerce using Learning based Textual and Visual Representations"
  },
  {
    id: "edu-2",
    degree: "Master of Technology (M.Tech) in Computer Science & Technology",
    institution: "Andhra University, Visakhapatnam",
    period: "Completed 2012",
    grade: "CGPA: 8.04 / 10 (Distinction)"
  },
  {
    id: "edu-3",
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering",
    institution: "Jawaharlal Nehru Technological University (JNTU), Kakinada",
    period: "Completed 2010",
    grade: "First Class (67.33%)"
  },
  {
    id: "edu-4",
    degree: "Intermediate (Higher Secondary / 10+2)",
    institution: "Sri Chaitanya Co-operative Junior College",
    period: "Completed 2006",
    grade: "First Class (79.20%)"
  },
  {
    id: "edu-5",
    degree: "Secondary School Certificate (SSC / 10th)",
    institution: "Kotak Salesian School, Visakhapatnam",
    period: "Completed 2004",
    grade: "First Class (87.33%)"
  }
];

export const TEACHING_SUBJECTS = [
  {
    category: "Programming & Software Dev",
    icon: "Code",
    subjects: ["Problem Solving using C, C++ & Python", "Object-Oriented Software Engineering (OOSE)", "Web Technologies & Front-End Frameworks"]
  },
  {
    category: "Core Computer Science",
    icon: "Cpu",
    subjects: ["Data Structures & Algorithms", "Computer Organization & Architecture", "Compiler Design", "Formal Languages & Automata Theory (FLAT)", "Mathematical Foundations for CS"]
  },
  {
    category: "AI & Emerging Technologies",
    icon: "Sparkles",
    subjects: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Recommender Systems (M.Tech)", "Soft Computing (M.Tech)", "Internet of Things (IoT)"]
  }
];

export const AWARDS: Award[] = [
  {
    id: "awd-1",
    title: "Best Faculty Award (2023)",
    year: "2023",
    organization: "Gayatri Vidya Parishad College for Degree & P.G. Courses (Autonomous)",
    description: "Conferred the prestigious Best Faculty Award for Administrative and Academic Excellence on the occasion of Teachers' Day."
  },
  {
    id: "awd-2",
    title: "WIPRO Certified Faculty",
    year: "Certified",
    organization: "WIPRO Talent Next Program (WIPRO PRP)",
    description: "Successfully qualified as a WIPRO Certified Faculty for training engineering students in advanced industry-ready technologies."
  },
  {
    id: "awd-3",
    title: "Indian Innovation Challenge Mentor Award (2019)",
    year: "2019",
    organization: "DST, Texas Instruments & IIM Bangalore",
    description: "Received Mentor Appreciation Certificate for guiding student innovation teams in the national challenge."
  },
  {
    id: "awd-4",
    title: "Indian Innovation Challenge Mentor Award (2018)",
    year: "2018",
    organization: "DST, Texas Instruments & IIM Bangalore",
    description: "Awarded Certificate of Appreciation for research and project mentorship."
  },
  {
    id: "awd-5",
    title: "NPTEL Mentor Appreciation",
    year: "2017",
    organization: "IIT Madras / NPTEL",
    description: "Recognized as a certified mentor for the 'Introduction to Programming in C' national course."
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    title: "Post Graduate Program (PGP) in Cloud Computing & DevOps",
    issuer: "Electronics & ICT Academy, IIT Roorkee",
    year: "2025",
    category: "Cloud"
  },
  {
    id: "cert-2",
    title: "ATAL FDP: AI & ML Applications in Next-Gen Wireless (5G & 6G)",
    issuer: "AICTE ATAL",
    year: "2025",
    category: "AI & ML"
  },
  {
    id: "cert-3",
    title: "ATAL FDP: Quantum Computing with Artificial Intelligence",
    issuer: "AICTE ATAL",
    year: "2025",
    category: "AI & ML"
  },
  {
    id: "cert-4",
    title: "ATAL FDP: Large Language Models (LLMs) in AI",
    issuer: "AICTE ATAL",
    year: "2024",
    category: "AI & ML"
  },
  {
    id: "cert-5",
    title: "UGC Refresher Course: Artificial Intelligence (Grade A)",
    issuer: "UGC HRDC",
    year: "2022",
    category: "Domain"
  },
  {
    id: "cert-6",
    title: "IIT Bombay Workshops: Research Methodologies & Networking",
    issuer: "IIT Bombay",
    year: "Certified",
    category: "Pedagogy"
  }
];

export const RESPONSIBILITIES = [
  "Department M.Tech. Coordinator",
  "Department Project Coordinator",
  "Training & Placement Coordinator",
  "Examination Cell In-charge",
  "Department Time Table Coordinator",
  "Board of Studies (BoS) - Member",
  "NBA Criterion Coordinator",
  "NAAC Criterion Coordinator",
  "ACM Student Chapter – Faculty Coordinator",
  "CSI Student Chapter – Faculty Coordinator"
];
