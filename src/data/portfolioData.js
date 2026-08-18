// ============================================================
// portfolioData.js — Centralized configuration for Neha's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Neha kumari",
  firstName: "Neha ",
  brandName: "Neha kumari",
  title: "Software Development Engineer",
  location: "Punjab, India",
  phone: "+91 62394-92996",
  emails: {
    primary: "nr9361302@gmail.com",
    secondary: "neha_2431064@sliet.ac.in",
  },
  summary:
"Computer Science Engineering student passionate about software development, web technologies, Java, C++ , Python, and problem solving. I enjoy building practical projects and continuously learning new technologies.",
  resumeUrl: "https://drive.google.com/drive/folders/1_3ecHP40FFIcZcAxOIrV4iR12PuKJ42O?usp=drive_link"
};

export const socialLinks = {
  github: "https://github.com/Neha-143",
  linkedin: "https://www.linkedin.com/in/neha-kumari1234/",
  instagram: "https://www.instagram.com/____ms.neha_____",
};

export const heroContent = {
  greeting: "Hi, I'm Neha kumari",
  titleHighlight: " Software Developer",
  subtitle:
  "I build modern web applications, solve programming problems, and enjoy learning new technologies to create impactful software solutions.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto: nr9361302@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Neha kumari,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href:  "https://drive.google.com/drive/folders/1_3ecHP40FFIcZcAxOIrV4iR12PuKJ42O?usp=drive_link" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: "Hi, I'm Neha Kumari, an aspiring Software Engineer passionate about web development and problem solving.",
  techStack: ["C++",
    "Java",
  "Python",
  "HTML",
  "CSS",
  "JavaScript",
  "Git",
  "GitHub"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals, user requirements, and technical constraints to lay a rock-solid foundation for the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean architecture, intuitive interfaces, and pixel-perfect wireframes that guarantee an engaging and accessible user experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building scalable backends and responsive frontends using modern tech stacks and best practices.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, performance optimization, and seamless deployment to cloud infrastructure, followed by ongoing support.",
    },
  ],
  endText: "Ready to ship!",
};

// Brand New Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "C++", level: 90 },
        { name: "Java", level: 80 },
        { name: "Python", level: 70 }
      ]
    },
    {
      title: "Full Stack",
      skills: [
        { name: "HTML", level: 95 },
        { name: "CSS", level: 90 },
        { name: "JavaScript", level: 92 }
        
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "OOP", level: 80 },
        { name: "FastAPI", level: 40 },
        { name: "REST APIs Basic", level: 70 }
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "MySQL", level: 85 },
        { name: "Firebase", level: 80 }
      ]
    },
    {
      title: "Tools & Automation",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "Jupyter", level: 88 },
        { name: "Codex", level: 70 }
      ]
    },
    {
      title: "Computer Science Concepts",
      skills: [
        { name: "Data Structures", level: 88 },
        { name: "Algorithms", level: 85 },
        { name: "DBMS", level: 86 },
        { name: "OOP", level: 90 },
        { name: "Computer Networks", level: 84 },
        { name: "Software Engineering", level: 84 }
      ]
    }
  ]
};

export const contentCreation = {
  badge: "Software Engineering",

  heading: "Building Software That Solves Real Problems",

  description:
    "I enjoy designing efficient software solutions using C++, Python, JavaScript, databases, and modern development practices. My focus is on writing clean, scalable, and high-performance code.",

  categories: [
    {
      title: "System Programming",
      description:
        "Building high-performance applications using C++, multithreading, STL, and efficient algorithms.",
      stats: "C++",
      icon: "⚙️"
    },

    {
      title: "Full Stack Development",
      description:
        "Developing responsive web applications with React, Node.js, REST APIs, and MySQL.",
      stats: "MERN",
      icon: "💻"
    },

    {
      title: "Network Security",
      description:
        "Developing packet analyzers and Deep Packet Inspection tools for traffic monitoring and protocol analysis.",
      stats: "PCAP Analysis",
      icon: "🛡️"
    },

    {
      title: "AI & Automation",
      description:
        "Building intelligent applications using Python, OpenCV, Scapy, and data processing libraries.",
      stats: "Python",
      icon: "🤖"
    }
  ]
};

// Brand New Leadership Data
export const leadershipList = [
  {
    title: "Western Dance Group Leader | Seawaves",
    description:
      "Led the college Western Dance team by organizing rehearsals, mentoring members, and coordinating performances. Guided the team to win one 1st Prize and one Runner-up position in inter-college cultural competitions.",
    role: "Dance Leader",
    badge: "Leadership"
  },

  {
    title: "Pre-Fest Events Cordinator | Madhuram'25",
    description:"Coordinated the planning and execution of Pre-Fest by managing event logistics, collaborating with cross-functional teams, and ensuring smooth communication and successful event delivery.",
      role: "Cordinator",
    badge: "Fest Event Organizer"
  },

  {
    title: "Home Tutor | Mathematics & Science",
    description:
      "Provided personalized tutoring to school students, simplifying complex concepts, improving academic performance, and strengthening analytical and problem-solving skills.",
    role: "Tutor",
    badge: "Teaching Experience"
  },

  {
    title: " Technical Team Member | SLIET Science Club",
    description:
      "Designed posters, Websites, Google forms, and branding assets while maintaining consistent visual identity for club events.",
    role: "Content Designer",
    badge: "Dec 2021 - May 2023"
  }
];
// Brand New Internships Data
export const internshipsList = [
  {
    organization: "AI & Machine Learning Internship | Inspire Leap Institution",
    role: "AI/ML Intern",
    duration: "June 2026 - July 2026",
    skills: [
      "Machine Learning",
      "Python",
      "Pandas",
      "NumPy",
      "Data Analysis"
    ],
    tech: ["Python", "Pandas", "NumPy", "MySQL", "Jupyter"]
  },

  {
    organization: "12-Week AI & Drone Precision Agriculture Training",
    role: "Artificial Intelligence & Precision Agriculture",
    duration: "12 Weeks",
    skills: [
      "Artificial Intelligence",
      "Drone Technology",
      "Precision Agriculture",
      "Data Analysis"
    ],
    tech: ["AI", "Drone Technology", "GIS", "IoT"]
  },

  {
    organization: "Power BI Training",
    role: "Business Intelligence & Data Visualization",
    duration: "Completed",
    skills: [
      "Power BI",
      "Dashboard Design",
      "Data Visualization",
      "Business Analytics"
    ],
    tech: ["Power BI", "Excel", "Data Analytics"]
  },

  {
    organization: "Web Development Training",
    role: "Frontend Development",
    duration: "Completed",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "Responsive Design"
    ],
    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap"]
  },

  {
    organization: "Data Structures & Algorithms",
    role: "Problem Solving using C++",
    duration: "Ongoing",
    skills: [
      "C++",
      "STL",
      "Algorithms",
      "Problem Solving"
    ],
    tech: ["C++", "STL"]
  }
];

// Brand New Soft Skills Data
export const softSkillsList = [
  { name: "Leadership", icon: "👑", desc: "Guiding teams, managing tasks, and driving project completion with shared vision." },
  { name: "Public Speaking", icon: "🎤", desc: "Confident stage presence, anchoring summits, and delivering articulate technical ideas." },
  { name: "Team Collaboration", icon: "🤝", desc: "Collaborating across fields, building racing carts, and engineering code in sync." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in both business and technical contexts." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical, and modular pieces." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks like FastAPI, Spring Boot, or automation tools like n8n." },
  { name: "Creativity", icon: "🎨", desc: "Blending cinematic aesthetics with software structure to build premium experiences." },
  { name: "Time Management", icon: "⏰", desc: "Balancing B.Tech studies, event hosting, and developing robust software platforms." }
];
export const projects = [
  {
    id: "deep-packet-inspection",
    number: "01",
    badge: "⭐ Featured Project",
    title: "Deep Packet Inspection System",
    description:
      "Developing a Deep Packet Inspection (DPI) system capable of analyzing network packets beyond header information to identify protocols, inspect payload data, detect suspicious traffic, and enhance network security through real-time packet analysis.",
    techTags: [
      "C++",
      "Python",
      "Scapy",
      "Networking",
      "Cyber Security",
      "Packet Analysis",
      "Deep Packet Inspection"
    ],
    links: {
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "AI-Resume Analyzer",
    number: "02",
    badge: "⭐ Featured Project",
    title: "AI-Resume Analyzer",
    description:
      "Developed a full-stack MERN application that analyzes resumes against job descriptions, extracts relevant skills and keywords, and provides personalized feedback to improve resume quality.",
    techTags: [
     "MongoDB",
     "Express.js",
      "React.js",
      "Node.js",
      "Python",
      "Natural Language Processing (NLP)",
      "REST APIs",
      "JSON",
      "Multer",
      "PDF Parsing"
    ],
    links: {
      demo: null,
    },
    isFlagship: true,
  },

  {
    id: "packet-analyzer",
    number: "03",
    badge: "Networking Project",
    title: "Network Packet Analyzer",
    description:
      "Developed a Python-based desktop application for capturing and analyzing live network traffic. Integrated packet filtering, protocol identification, and real-time monitoring using Scapy with an interactive Tkinter-based graphical interface.",
    techTags: [
      "Python",
      "Scapy",
      "Tkinter",
      "Networking",
      "Packet Analysis"
    ],
    links: {
      github: "https://github.com/Neha-143",
      demo: null,
    },
    isFlagship: false,
  },

  {
    id: "portfolio",
    number: "04",
    badge: "Personal Portfolio",
    title: "Developer Portfolio Website",
    description:
      "Designed and developed a responsive personal portfolio website to showcase projects, technical skills, certifications, achievements, leadership experience, and contact information using modern web technologies.",
    techTags: [
      "React.js",
      "JavaScript",
      "Vite",
      "Tailwind CSS",
      "Responsive Design"
    ],
    links: {
      github: "https://github.com/Neha-143",
      demo: "YOUR_PORTFOLIO_LINK",
    },
    isFlagship: false,
  },

  {
    id: "face-recognition",
    number: "05",
    badge: "AI Project",
    title: "Automated Face Recognition System",
    description:
      "Built an AI-powered face recognition application capable of detecting and recognizing human faces using computer vision and machine learning techniques for automated identification.",
    techTags: [
      "Python",
      "OpenCV",
      "Machine Learning",
      "Computer Vision",
      "NumPy"
    ],
    links: {
      github: "https://github.com/Neha-143",
      demo: null,
    },
    isFlagship: false,
  },

  {
    id: "library-management",
    number: "06",
    badge: "Database Project",
    title: "College Library Management System",
    description:
      "Developed a database-driven library management system to manage books, student records, issue/return operations, and inventory efficiently through a user-friendly interface.",
    techTags: [
      "SQL",
      "DBMS",
      "MySQL",
      "Database Design"
    ],
    links: {
      github: "YOUR_GITHUB_LINK",
      demo: null,
    },
    isFlagship: false,
  },

  {
    id: "powerbi-dashboard",
    number: "07",
    badge: "Data Analytics",
    title: "Power BI Interactive Dashboard",
    description:
      "Designed interactive Power BI dashboards with KPIs, charts, slicers, and dynamic reports to transform raw datasets into meaningful business insights for data-driven decision-making.",
    techTags: [
      "Power BI",
      "DAX",
      "Power Query",
      "Excel",
      "Data Visualization"
    ],
    links: {
      github: "https://github.com/Neha-143",
      demo: null,
    },
    isFlagship: false,
  }
];

export const certificates = {

  featured: [
    {
      name: "4 Week AI/ML Training",
      issuer: "Inspire Leap",
      icon: "🤖",
    },
    {
      name: "AI for Product Manager",
      issuer: "Infosys Springboard",
      icon: "💡",
    },
    {
      name: "12 Weeks Course on AI & Drone-Precision Agriculture",
      issuer: "SLIET",
      icon: "🚁",
    },
    {
      name: "AI Tools & ChatGPT Workshop",
      issuer: "Be10x",
      icon: "✨",
    },
    {
      name: "4 Weeks Power BI Training",
      issuer: "GN Infotech",
      icon: "📊",
    },
    {
      name: "4 Weeks JavaScript Training",
      issuer: "INFOWIZ",
      icon: "🟨",
    },
  ],

  viewAllUrl:
    "https://drive.google.com/drive/folders/1BcE-BTac2eTbgyiZzWAdVy5PZFxuVqqc?usp=drive_link",
};

export const education = {
  degree: "Bachelor of Engineering – Computer Science & Engineering",
  institution: "Sant Longowal Institute of Engineering & Technology (SLIET), Punjab",
  cgpa: "8.28 / 10.00",
  graduation: "July 2024 – June 2027",

  diploma: {
    degree: "Diploma in Computer Science",
    institution: "Sant Longowal Institute of Engineering & Technology (SLIET), Punjab",
    cgpa: "8.80 / 10.00",
    duration: "July 2021 – June 2024",
  },

  tenth: {
    school: "Sahibzada Fateh Singh Senior Secondary Public School, Malerkotla, Punjab",
    score: "100 / 100",
    duration: "2020 – 2021",
  },
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
export const footerContent = {
  taglines: [
    "Let's build something amazing together.",
    "Always eager to learn and collaborate."
  ],
  credential: "Designed & Built by Neha Kumari",
  copyright: "6239492996."
};
