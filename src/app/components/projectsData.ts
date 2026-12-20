export interface Project {
  title: string;
  description: string;
  tech: string[];
  platform: string;
  features?: string[];
  githubLink?: string;
  repositories?: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    title: "AttendIT",
    description: "Instructors approve QR check-ins, monitor attendance in real time and export class reports.",
    tech: ["JavaScript", "HTML", "CSS", "Firebase", "QR"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/AttendIT",
  },
  {
    title: "Hotel Management System",
    description: "Guests can book rooms and request amenities while staff track payments and reservations.",
    tech: ["JavaScript", "HTML", "CSS", "Firebase"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/Hotel-Management",
  },
  {
    title: "Lost & Found Management System",
    description: "Students report and search for lost items. Campus staff can match reports and notify owners.",
    tech: ["JavaScript", "HTML", "CSS", "Firebase"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/Lost-And-Found-System",
  },
  {
    title: "ElderEase",
    description: "A care platform for seniors, families and caregivers in Barangay Pinagbuhatan, Pasig City.",
    tech: [
      "React",
      "Vite",
      "Tailwind",
      "Firebase",
      "Face-API",
      "Tesseract.js",
    ],
    features: [
      "Separate portals for members and caregivers",
      "Real-time data syncing via Firebase",
      "Face recognition for identity verification",
      "OCR document scanning",
      "Care service tracking",
    ],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/ElderEase-Admin",
  },
  {
    title: "Accounte",
    description: "A campus book marketplace with student messaging and inventory management for store admins.",
    tech: ["React", "Vite", "Firebase"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/Accounte-Admin",
  },
  {
    title: "AI Manga Translator",
    description: "An Android overlay that reads manga panels with OCR and translates the text into English with Gemini.",
    tech: ["Android Java", "Gemini AI", "OCR"],
    platform: "Android",
    githubLink: "https://github.com/GabrielCahiyang?tab=repositories",
  },
  {
    title: "AI Gemini Financial Manager",
    description: "A personal finance dashboard that tracks spending, bills and savings goals with guidance from Gemini.",
    tech: ["React", "Vite", "Tailwind", "Firebase", "Gemini AI"],
    features: [
      "Dashboard with transaction tracking",
      "Budget and bill management",
      "Goals and investment monitoring",
      "AI-powered spending coach",
      "Cross-platform (Web + Mobile)",
    ],
    platform: "Web + Mobile",
    githubLink: "https://github.com/GabrielCahiyang/AI-Gemini-Financial-Manager",
  },
  {
    title: "AI Study Buddy",
    description: "A desktop study tool that turns PDFs into quizzes, spoken notes and short topic summaries.",
    tech: ["C# WinForms", "SQLite", "Vertex AI"],
    features: [
      "PDF loading and parsing",
      "Quiz mode with AI-generated questions",
      "Focus mode (15 min break + 30 min study)",
      "Cram mode with topic summaries",
      "AI text-to-speech",
    ],
    platform: "Windows",
    githubLink: "https://github.com/GabrielCahiyang/AI-Study-Buddy",
  },
  {
    title: "AI Financial Consultant",
    description: "A Windows budgeting tool that flags overspending and suggests adjustments to reach a savings goal.",
    tech: ["C# .NET WinForms", "SQLite", "Vertex AI"],
    platform: "Windows",
    githubLink: "https://github.com/GabrielCahiyang?tab=repositories",
  },
  {
    title: "eFlow e-Governance",
    description: "I built eFlow for Ormoc City’s Local Economic Development and Investment Promotion Office (LEDIPO). Teams use the workspace to review proposals, track budgets and manage approvals.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Supabase",
      "FastAPI",
      "Python",
      "Llama.cpp",
      "Polygon",
    ],
    features: [
      "Role-based access to department tasks and approvals",
      "Shared proposals and budget tracking across departments",
      "Local AI assistance with DeepSeek and Qwen via llama.cpp",
      "Workload planning and audit records anchored on Polygon",
    ],
    platform: "Web",
    repositories: [
      {
        label: "Client",
        url: "https://github.com/GabrielCahiyang/eFlow-e-Governance-Client",
      },
      {
        label: "AI Server",
        url: "https://github.com/GabrielCahiyang/eFlow-e-Governance-Server",
      },
    ],
  },
  {
    title: "eFlow AI Operations Server",
    description: "A console for running local AI models and monitoring GPU use across municipal workflows.",
    tech: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "llama.cpp",
      "CUDA",
      "Supabase",
    ],
    features: [
      "GPU-accelerated local GGUF model inference and hot-swapping",
      "Live telemetry for GPU, VRAM, system health, queues, and logs",
      "JWT-protected gateway with automatic Cloudflare Tunnel publishing",
      "Laya governance routing and PyGAD process optimization",
      "Polygon audit-ledger anchoring for governance events",
    ],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/eFlow-e-Governance-Server",
  },
  {
    title: "Keitech School Student Admission System",
    description: "A desktop enrollment system for managing applications and student records.",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
      "Electron",
      "SQLite",
      "Tesseract OCR",
    ],
    platform: "Desktop",
    githubLink: "https://github.com/GabrielCahiyang/KeitechAd-Electron",
  },
  {
    title: "ALL-IN-ONE STI",
    description: "A campus social network for student posts, comments, messages and school announcements.",
    tech: ["HTML", "CSS", "JavaScript", "Firebase"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang?tab=repositories",
  },
  {
    title: "Court Reserve",
    description:
      "Court reservation system for booking sports courts via mobile and browser.",
    tech: ["Java (Android)", "HTML", "CSS", "JavaScript", "Firebase"],
    platform: "Android + Web",
    githubLink: "https://github.com/GabrielCahiyang/CourtReserveScheduling-Admin",
  },
  {
    title: "Government Complaint System",
    description:
      "A web platform for submitting and tracking public service complaints.",
    tech: ["SCSS", "CSS", "JavaScript", "HTML", "Firebase"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/GovComplaintSys-Admin",
  },
  {
    title: "Android Task Manager",
    description:
      "A to-do list and task tracker with priority and due date features.",
    tech: ["Java (Android)", "SQLite"],
    platform: "Android",
    githubLink: "https://github.com/GabrielCahiyang/TaskManager-Android",
  },
  {
    title: "Car Rental System",
    description:
      "Manages car rentals with booking, return tracking, and listings.",
    tech: ["Java (Android)", "JavaScript", "HTML", "CSS", "Firebase"],
    platform: "Android + Web",
    githubLink: "https://github.com/GabrielCahiyang/CarRentalSystem-Admin",
  },
  {
    title: "Primeroast Bean",
    description:
      "An online food ordering and delivery system where users can browse menus, place orders, and have food delivered to their location. Includes a menu display, order cart, and real-time order tracking.",
    tech: [
      "Java (Android)",
      "CSS",
      "JavaScript",
      "HTML",
      "Python",
      "Firebase",
    ],
    platform: "Android + Web",
    githubLink: "https://github.com/GabrielCahiyang/PrimeRoastWebUser",
  },
  {
    title: "EAMS Student Portal",
    description: "Front-end for a student management system.",
    tech: ["React", "JavaScript", "CSS", "HTML", "Firebase"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/StudentSide_eams",
  },
  {
    title: "Supabase QR Scanner",
    description: "QR-based scanner app using Supabase backend.",
    tech: ["Java", "Cordova", "Objective-C", "JavaScript", "CSS", "Supabase"],
    platform: "Hybrid Android",
    githubLink: "https://github.com/GabrielCahiyang/Supabase-QRApk-Cordova",
  },
  {
    title: "Teacher Scanner",
    description:
      "Scanner app tailored for teachers to capture attendance or IDs.",
    tech: ["JavaScript", "CSS", "HTML", "Cordova", "Supabase"],
    platform: "Cordova Android",
    githubLink: "https://github.com/GabrielCahiyang/Teacher_Scanner",
  },
  {
    title: "TradinGo",
    description:
      "A trading-based e-commerce website where users can offer goods for trade instead of traditional purchases.",
    tech: ["HTML", "JavaScript", "CSS", "SCSS", "Firebase"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/TradinGo-webpage",
  },
  {
    title: "Cellphone Shop Tracker",
    description: "Inventory tracker for cellphone sales or repairs.",
    tech: ["CSS", "HTML", "JavaScript", "SQLite"],
    platform: "Web",
  },
  {
    title: "Gemini Chatbot",
    description: "Simple chatbot interface powered by Gemini API.",
    tech: ["JavaScript", "HTML"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/GeminiChatbt-JavaScript",
  },
  {
    title: "Gemini Chatbot for Vaadin",
    description: "Gemini-powered chatbot built with the Vaadin framework.",
    tech: ["TypeScript", "Java", "JavaScript", "HTML", "CSS"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/GeminiAIChatbot-Vaadin",
  },
  {
    title: "ChatGPT 3.5 for Vaadin",
    description:
      "ChatGPT 3.5-based chatbot using Java (Vaadin) and frontend tech.",
    tech: ["Java", "JavaScript", "HTML", "CSS"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/ChatGpt3.5-Vaadin",
  },
  {
    title: "NardDB",
    description: "Basic CRUD database system for managing entries.",
    tech: ["Python", "JavaScript", "CSS", "HTML", "SQL"],
    platform: "Web + Python",
    githubLink: "https://github.com/GabrielCahiyang/NardDB-CRUD---Spyder-IDE",
  },
  {
    title: "Google Search Chatbot",
    description:
      "Chatbot that integrates Google Search Engine API for results.",
    tech: ["Java", "HTML", "CSS"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/ChatBot-GoogleSearchEngineAPI",
  },
  {
    title: "PAKYAW",
    description: "A ride-hailing prototype that matches passengers with drivers to ease congestion at Ormoc City terminals.",
    tech: ["Flutter", "Dart", "Riverpod", "Google Maps", "Firebase"],
    features: [
      "Top two in Ormoc City LGU’s business plan competition",
      "Separate passenger and driver apps with a web dispatch portal",
      "Live ride matching and route tracking on Google Maps",
      "Driver readiness checks, seat availability and fare details",
    ],
    platform: "Mobile",
    githubLink: "https://github.com/GabrielCahiyang/PakYaw_Mobile",
  },
  {
    title: "Sari-Fi",
    description:
      "A multi-role sari-sari store operations platform that brings together shopping, point of sale, supplier restocking, financing, payments, inventory, and audit trails in one workflow.",
    tech: ["React", "TypeScript", "Vite", "Firebase", "Tailwind CSS"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/Sari-Fi",
  },
  {
    title: "PASADA",
    description:
      "A real-time ride-hailing prototype for Ormoc City with passenger, driver, and organizer workspaces plus BCH Chipnet escrow for fixed fare settlement and refunds.",
    tech: ["React", "TypeScript", "Firebase", "CashScript", "Bitcoin Cash"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/Pasada-v1",
  },
  {
    title: "BingoPlus Satoshi",
    description:
      "A provably fair Web3 social casino on Bitcoin Cash Chipnet featuring Dice, Slots, and Mines, with automated testnet deposits, secure wallets, and auditable game outcomes.",
    tech: ["React", "TypeScript", "Express", "Firebase", "CashScript", "Bitcoin Cash"],
    platform: "Web",
    githubLink: "https://github.com/GabrielCahiyang/BingoPlus-Satochi-BCH",
  },
];
