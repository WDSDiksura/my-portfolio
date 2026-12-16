// ===================================================================
// PORTFOLIO DATA CONFIGURATION
// Configured according to TICT2252 System Analysis & Design requirements:
// - Home: Name, professional title, short intro, navigation
// - About Me: Professional summary, interests, career objective
// - Education: Degree, institution, relevant coursework, academic highlights
// - Skills: Technical & soft skills presented honestly and clearly
// - Projects: >= 3 projects with Problem, Contribution, Tools, Screenshots, Links
// - Experience & Activities: Internships, volunteering, leadership, competitions
// - CV: View / Download updated professional CV in PDF format
// - Contact & Links: Professional email, LinkedIn, GitHub
// ===================================================================

import myPhoto from './my.png';

export const personalInfo = {
  name: "SENATH DIKSURA",
  avatar: myPhoto,
  title: "Undergraduate Software Engineer & Full-Stack Developer",
  roles: [
   "Software Engineer",
  "UI/UX Designer",
  "Mobile & Desktop App Developer",
  "AI & Machine Learning Developer",
  "ICT Undergraduate"
  ],
  subtitle: "Crafting user-centered UI/UX designs and engineering intelligent mobile, desktop, and AI/Machine Learning-powered software solutions to solve real-world problems.",
  location: "Colombo, Sri Lanka / Remote Worldwide",
  email: "diksurasenath@gmail.com",
  phone: "+94 750734318",
  status: "Open for Software Engineering Internships & Opportunities",

  // About Me: Professional Summary
  professionalSummary: "Dedicated Information and Communication Technology undergraduate at the University of Vavuniya with a strong passion for Software Engineering, UI/UX Design, Artificial Intelligence, and Machine Learning. Experienced in architecting and developing end-to-end mobile applications, desktop software systems, and intelligent ML-driven solutions—transforming complex user requirements into intuitive, scalable, and high-performance digital products.",

  // About Me: Career Objective
  careerObjective: "To secure a challenging Software Engineering, UI/UX, or AI/ML internship where I can apply my system design thinking, creative problem-solving, and cross-platform development expertise to build intuitive, intelligent mobile and desktop solutions while advancing my capabilities in next-generation software technologies.",

  // About Me: Interests
  interests: [
    "Software Engineering & System Design",
    "UI/UX Design & Prototyping (Figma)",
    "Mobile Application Development (Android)",
    "Desktop Application Development (C# / .NET)",
    "Artificial Intelligence & Machine Learning",
    "Embedded Systems & Arduino Prototyping"
  ],

  stats: [
    { value: 6, suffix: "+", label: "Engineered Projects" },
    { value: 2, suffix: "+", label: "Years Programming" },
    //{ value: 100, suffix: "%", label: "Dedication to Quality" },
    //{ value: 8, suffix: "+", label: "Academic Courseworks" }
  ],

  socials: {
    github: "https://github.com/WDSDiksura",
    linkedin: "https://www.linkedin.com/in/wds-diksura-402935369/",
    facebook: "https://www.facebook.com/share/1A2zw527YD/",
    email: "mailto:diksurasenath@gmail.com",
    cvPdf: "/cv.pdf" // View or download updated CV in PDF format
  }
};

// Education: Degree, institution, key skills/focus areas & qualifications
export const educationData = [
  {
    period: "2025 – PRESENT (UNDERGRADUATE)",
    degree: "B.Sc. (Hons) in Information and Communication Technology",
    institution: "Faculty of Technological Studies, University of Vavuniya",
    status: "ICT Undergraduate",
    relevantCoursework: [
      "Software Engineering & OOP",
      "Windows Desktop App Development (C#)",
      "Mobile App Development (Java)",
      "User Interface (UI/UX) Design (Figma)",
      "Python, JavaScript & C++"
    ],
    description: "Focusing on software engineering principles, object-oriented programming, user interface design, cross-platform mobile and desktop application development, and practical AI/ML solutions."
  },
  {
    period: "COMPLETED",
    degree: "Diploma in English (Intermediate Level)",
    institution: "Institute of Human Resource Advancement (IHRA), University of Colombo",
    status: "Diploma",
    description: "Completed an intermediate-level diploma program focused on professional English communication, business writing, presentation skills, and interpersonal communication."
  },
  {
    period: "JUN 2021 – DEC 2021",
    degree: "Computer-Based Applications Course (ICT)",
    institution: "Vocational Training Authority (VTA), Sri Lanka",
    status: "Distinction Pass",
    description: "Graduated with a Distinction Pass, gaining hands-on proficiency in office productivity suites, relational database basics (MS Access), data analysis (MS Excel), and computer networking fundamentals."
  }
];

// Skills: Technical and Soft Skills presented honestly and clearly
export const skillsData = [
  {
    category: "App & Software Development",
    filterKey: "App & Software Dev",
    type: "technical",
    description: "Mobile, desktop, and web application engineering",
    skills: [
      { name: "Java (Android App Development)", level: "88%", icon: "📱" },
      { name: "C# / .NET (Windows Desktop Apps)", level: "86%", icon: "🖥️" },
      { name: "Python & C++", level: "84%", icon: "🐍" },
      { name: "HTML, CSS, JavaScript & React", level: "82%", icon: "⚛️" }
    ]
  },
  {
    category: "AI, ML & Embedded Systems",
    filterKey: "AI, ML & Embedded",
    type: "technical",
    description: "Intelligent software solutions and IoT prototyping",
    skills: [
      { name: "Artificial Intelligence & AI Integration", level: "85%", icon: "🤖" },
      { name: "Machine Learning Fundamentals", level: "80%", icon: "🧠" },
      { name: "Arduino & Embedded Prototyping", level: "88%", icon: "🔌" },
      { name: "SQL & Relational Databases", level: "84%", icon: "🗄️" }
    ]
  },
  {
    category: "UI/UX Design & Dev Tools",
    filterKey: "UI/UX & Tools",
    type: "technical",
    description: "Interface prototyping, system design, and version control",
    skills: [
      { name: "UI/UX Design & Prototyping (Figma)", level: "90%", icon: "🎯" },
      { name: "System Analysis & OOP Design", level: "86%", icon: "📊" },
      { name: "Git & GitHub Version Control", level: "85%", icon: "🐙" }
    ]
  },
  {
    category: "Professional & Soft Skills",
    filterKey: "Professional & Soft Skills",
    type: "soft",
    description: "Interpersonal communication and project execution",
    skills: [
      { name: "Problem Solving & Analytical Thinking", level: "92%", icon: "💡" },
      { name: "Team Collaboration & Leadership", level: "90%", icon: "🤝" },
      { name: "English Communication & Documentation (UOC IHRA Diploma)", level: "88%", icon: "📝" },
      { name: "Time Management & Independent Learning", level: "90%", icon: "⏱️" }
    ]
  }
];

// Projects: 6 engineered projects with Problem, Contribution, Tools, Screenshots, and Links
export const projectsData = [
  {
    id: 1,
    title: "Jarvis 2.0 – Intelligent Web Assistant",
    category: "AI & Web",
    problem: "Users need a unified, intelligent web assistant capable of handling natural language queries, task automation, and voice/text workflows in a distraction-free interface.",
    contribution: "Creator & Lead Developer: Architected conversational AI workflows, designed futuristic dark UI/UX prototypes in Figma, and engineered the interactive React & JavaScript frontend.",
    tools: ["AI / ML", "React", "JavaScript", "Figma UI/UX", "Ongoing"],
    description: "Ongoing interactive AI web platform inspired by J.A.R.V.I.S., combining smart conversational workflows, command processing, and a custom futuristic dark UI.",
    longDescription: "An ongoing interactive AI web platform inspired by J.A.R.V.I.S., engineered to unify natural language command processing, voice/text conversational workflows, and smart task automation within a responsive futuristic dark interface.",
    features: [
      "Natural language query handling and intelligent conversational workflows",
      "Voice and text command processing interface",
      "Custom futuristic dark glassmorphism UI/UX designed in Figma",
      "Modular React component architecture for rapid feature expansion"
    ],
    //image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
     image: "/images/jarvise.png",
    tags: ["AI / ML", "React", "JavaScript", "Figma UI/UX", "Ongoing"],
    //liveUrl: "https://example.com",
    githubUrl: "https://github.com/WDSDiksura/Jarvis-2.0-Intelligent-Web-Assistant.git",
    featured: true
  },
  {
    id: 2,
    title: "Bank Stationery Manager (Android App)",
    category: "Mobile & Desktop",
    problem: "Manual stationery tracking at bank branches leads to stock discrepancies, delayed reordering, and time-consuming paper-based inventory audits.",
    contribution: "Android Application Developer: Designed SQLite database schema, implemented native Java QR code generation and camera scanning, built live stock tracking, and automated PDF/Excel reporting for Bank of Ceylon (Narahenpita Branch).",
    tools: ["Java", "Android Studio", "SQLite", "QR Scanner"],
    description: "Engineered for Bank of Ceylon (Narahenpita Branch) in Java, featuring built-in QR code generation and scanning, live stock tracking, and automated PDF/Excel reporting.",
    longDescription: "A production-oriented Android inventory management application engineered in Java for Bank of Ceylon (Narahenpita Branch) to digitize branch stationery stock control, streamline issue/receive audits via QR scanning, and generate instant reports.",
    features: [
      "Built-in QR code generation and real-time camera QR scanning",
      "Live branch stationery stock level tracking and low-stock alerts",
      "Offline-capable local persistence with SQLite database",
      "One-tap automated PDF and Excel inventory audit reporting"
    ],
    //image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    image: "/images/bsm.png",
    tags: ["Java", "Android Studio", "SQLite", "QR Scanner"],
    liveUrl: "https://www.linkedin.com/posts/wds-diksura-402935369_androiddevelopment-java-androidstudio-ugcPost-7447618935270608896-O3hi?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAFtw0wIBlhIMHkFpVx2MZSckOcTODN-Unwc&utm_campaign=whatsapp",
    featured: true
  },
  {
    id: 3,
    title: "Smart Classroom Automation & Safety System",
    category: "IoT & Hardware",
    problem: "Traditional classrooms lack automated attendance logging, remote power/access control for lecturers, and rapid automated fire suppression response.",
    contribution: "Hardware & Software Developer: Engineered Arduino Uno firmware in C++, integrated MFRC522 RFID reader with automated Excel attendance logging, connected HC-05 Bluetooth mobile control, and implemented automated fire-triggered water suppression.",
    tools: ["Arduino Uno", "C++", "RFID MFRC522", "HC-05 Bluetooth"],
    description: "Award-winning Arduino IoT system (2nd Place at ICT INSPIRE 2026) featuring RFID entry with automated Excel attendance, a Bluetooth control app, and a fire-triggered water release mechanism.",
    longDescription: "Awarded 1st Runner-Up (2nd Place) at IoT Expo 1.0 (ICT INSPIRE 2026, University of Vavuniya). Combines embedded safety automation, wireless classroom appliance control, and contactless student attendance logging.",
    features: [
      "RFID MFRC522 card access with automated Excel attendance logging",
      "HC-05 Bluetooth mobile app for remote classroom appliance/power control",
      "Fire-sensor-triggered automated water release safety mechanism",
      "1st Runner-Up (2nd Place) Winner at IoT Expo 1.0 – ICT INSPIRE 2026"
    ],
   // image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80",
    image: "/images/smart classroom.jpeg",
    tags: ["Arduino Uno", "C++", "RFID MFRC522", "HC-05 Bluetooth"],
    liveUrl: "https://www.linkedin.com/posts/wds-diksura-402935369_iot-arduino-smartclassroom-ugcPost-7538956686146011136-UbOg?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAFtw0wIBlhIMHkFpVx2MZSckOcTODN-Unwc&utm_campaign=whatsapp",
    githubUrl: "https://github.com/WDSDiksura/Smart-Classroom-Automation-Safety-System.git",
    featured: true
  },
  {
    id: 4,
    title: "Student Health & BMI Analytic System (SHBAS)",
    category: "Mobile & Desktop",
    problem: "Educational institutions struggle to maintain centralized student health records and visualize longitudinal BMI trends across large student cohorts.",
    contribution: "Desktop Software Developer: Designed relational SQL Server schema, built C# Windows Forms interface, implemented LINQ to SQL data queries, and added automated BMI calculation and analytical charting.",
    tools: ["C#", ".NET WinForms", "LINQ to SQL", "SQL Server"],
    description: "Desktop software built with C# Windows Forms and LINQ to SQL, providing automated BMI calculation, health categorization, and dynamic analytical charting.",
    longDescription: "A Windows desktop health analytics application engineered using C# .NET WinForms and LINQ to SQL. Enables educational institutions to manage centralized student health profiles, compute BMI classifications automatically, and track longitudinal trends.",
    features: [
      "Automated BMI calculation and WHO health category classification",
      "Centralized student health records powered by SQL Server & LINQ to SQL",
      "Dynamic visual charting for cohort and longitudinal BMI trend analysis",
      "Clean, responsive Windows Forms administrative dashboard"
    ],
    //image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    image: "/images/SHABS.png",
    tags: ["C#", ".NET WinForms", "LINQ to SQL", "SQL Server"],
    liveUrl: "https://www.linkedin.com/posts/wds-diksura-402935369_softwareengineering-csharp-dotnetframework-ugcPost-7538932192253587456-LGZE?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAFtw0wIBlhIMHkFpVx2MZSckOcTODN-Unwc&utm_campaign=whatsapp",
    githubUrl: "https://github.com/WDSDiksura/Student-Health-BMI-Analytic-System-SHBAS-.git",
    featured: false
  },
  {
    id: 5,
    title: "Chroma Speech – Assistive Color Detection System",
    category: "IoT & Hardware",
    problem: "Individuals with color vision deficiency face daily challenges identifying object colors accurately without external assistance.",
    contribution: "Project Team Lead: Led software architecture, UI/UX prototyping, and embedded hardware integration connecting real-time color sensing with spoken audio output.",
    tools: ["Arduino", "Embedded C++", "Color Sensor", "UI/UX"],
    description: "Led software architecture and hardware integration for an assistive embedded device that detects real-time surface colors and converts them into clear audio feedback.",
    longDescription: "An assistive IoT & embedded systems project created to empower individuals with color vision deficiency by translating real-time surface RGB readings into instant, clear spoken color feedback.",
    features: [
      "Real-time surface RGB color detection via calibrated embedded sensor",
      "Instant color classification mapped to clear audio speech output",
      "Human-centered assistive hardware and UI/UX design",
      "Led system architecture and cross-functional team integration"
    ],
    //image: "https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&w=800&q=80",
    image: "/images/chroma.png",
    tags: ["Arduino", "Embedded C++", "Color Sensor", "UI/UX"],
    liveUrl: "https://www.linkedin.com/posts/wds-diksura-402935369_chromaspeech-accessibility-techforgood-ugcPost-7524099959328251905-xRsb?utm_source=social_share_send&utm_medium=android_app&rcm=ACoAAFtw0wIBlhIMHkFpVx2MZSckOcTODN-Unwc&utm_campaign=whatsapp",
    githubUrl: "https://github.com/WDSDiksura/Chroma-Speech-Assistive-Color-Detection-System.git",
    featured: false
  },
  {
    id: 6,
    title: "Modern Mobile App UI/UX Concepts & Prototypes",
    category: "UI/UX Design",
    problem: "Many functional mobile applications suffer from cluttered layouts and confusing navigation flows that reduce user engagement and accessibility.",
    contribution: "UI/UX Designer: Conducted user flow mapping, crafted low- and high-fidelity wireframes, established reusable component design systems, and built interactive clickable prototypes in Figma.",
    tools: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
    description: "A curated collection of user-centered mobile app wireframes, design systems, and interactive high-fidelity prototypes crafted in Figma.",
    longDescription: "A showcase of mobile UI/UX design systems and interactive Figma prototypes focused on clean visual hierarchy, intuitive gesture navigation, accessibility contrast, and developer-ready component libraries.",
    features: [
      "End-to-end user flows, low-fidelity wireframes, and high-fidelity mockups",
      "Reusable Figma component libraries, typography scales, and color tokens",
      "Interactive clickable prototypes for usability validation",
      "Focused on clarity, accessibility, and modern mobile ergonomics"
    ],
    //image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80",
    image: "/images/app1.png",
    tags: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
    //liveUrl: "https://example.com",
    githubUrl: "https://github.com/WDSDiksura/Modern-Mobile-App-UI-UX-Concepts-Prototypes.git",
    featured: false
  }
];

// Experience & Activities: Projects, UI/UX, achievements & banking internship
export const experienceData = [
  {
    period: "2026 – PRESENT",
    category: "AI & Web Project • Ongoing",
    role: "Creator & Developer – AI Jarvis 2.0",
    organization: "Personal AI Web Platform",
    location: "Ongoing Project",
    description: "Designing and developing an interactive AI assistant web platform (AI Jarvis 2.0) featuring intelligent conversational workflows, voice/text command processing, and a futuristic UI/UX architecture."
  },
  {
    period: "2025 – PRESENT",
    category: "UI/UX Design & Prototyping",
    role: "Mobile Application UI/UX Designer",
    organization: "Figma Design Projects",
    location: "Independent",
    description: "Crafting user-centered mobile application interfaces, wireframes, and interactive prototypes using Figma—focusing on clean visual hierarchy, intuitive user flows, and modern design systems."
  },
  {
    period: "2026",
    category: "Achievement & Software Project",
    role: "1st Runner-Up (IoT Expo 1.0) & Android App Developer",
    organization: "University of Vavuniya",
    location: "ICT INSPIRE 2026",
    description: "Awarded 1st Runner-Up for engineering an Arduino-based Smart Classroom IoT system, and developed the 'Bank Stationery Manager' Java Android app with QR tracking and automated reporting."
  },
  {
    period: "JUL 2024 – JAN 2025",
    category: "Internship • 7 Mos",
    role: "DPP Assistant (Intern)",
    organization: "Bank of Ceylon",
    location: "Narahenpita (On-site)",
    description: "Gained hands-on corporate and banking operations experience at the Narahenpita branch, supporting daily digital processing workflows, documentation accuracy, and branch administrative systems."
  }
];

export const testimonialsData = [
  {
    id: 1,
    quote: "Alex demonstrates exceptional analytical clarity. During our project, his SAD models and clean React implementation helped the team deliver the working software ahead of schedule.",
    author: "Dr. K. Perera",
    role: "Senior Lecturer in Software Engineering",
    company: "Department of ICT",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    quote: "Alex has a rare balance of strong analytical problem-solving and exquisite front-end aesthetics. The user interface was responsive, accessible, and thoroughly tested.",
    author: "Sarah Jenkins",
    role: "Lead Software Architect",
    company: "CloudVibe Studio",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    quote: "Tremendous work ethic and great team player. His contribution to our hackathon project was instrumental in achieving our finalist standing.",
    author: "Nuwan Jayasuriya",
    role: "Hackathon Team Lead & Developer",
    company: "TechSprint Team",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  }
];
