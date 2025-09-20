// Content Data - Edit portfolio content here
export const content = {
  // About Section
  about: {
    summary: "Highly motivated and detail-oriented IT professional with a strong foundation in cloud technologies, particularly AWS. Proficient in designing and developing scalable applications, with a passion for cloud computing, innovation, and problem-solving. Eager to apply technical expertise and skills in a dynamic AWS environment, contributing to organizational success and growth."
  },

  // Skills grouped by categories
  skills: {
    groups: [
      {
        category: "Programming Languages",
        items: [
          { name: "Python", level: "Intermediate" },
          { name: "Java", level: "Intermediate" },
          { name: "C", level: "Intermediate" }
        ]
      },
      {
        category: "Web Development",
        items: [
          { name: "React.js", level: "Intermediate" },
          { name: "Node.js", level: "Intermediate" },
          { name: "Express.js", level: "Intermediate" },
          { name: "Django", level: "Intermediate" }
        ]
      },
      {
        category: "Databases",
        items: [
          { name: "MongoDB", level: "Intermediate" },
          { name: "MySQL", level: "Intermediate" },
          { name: "SQLite", level: "Intermediate" }
        ]
      },
      {
        category: "Cloud & Mobile",
        items: [
          { name: "AWS", level: "Intermediate" },
          { name: "Firebase", level: "Intermediate" },
          { name: "Android Studio", level: "Intermediate" },
          { name: "MongoDB Atlas", level: "Intermediate" }
        ]
      },
      {
        category: "Tools & Technologies",
        items: [
          { name: "GitHub", level: "Intermediate" },
          { name: "VS Code", level: "Intermediate" },
          { name: "PyCharm", level: "Intermediate" },
          { name: "Linux", level: "Familiar" }
        ]
      }
    ]
  },

  // Certifications
  certifications: [
    {
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      validTill: "Nov 2026",
      validationNo: "K1VM6C5KVMV113S8",
      status: "Active"
    },
    {
      title: "Certificate in Python 3.4.3 Training",
      issuer: "IIT Bombay",
      validTill: "Lifetime",
      validationNo: null,
      status: "Completed"
    },
    {
      title: "Certificate in Introduction to IT & Cybersecurity",
      issuer: "Cybrary",
      validTill: "Lifetime",
      validationNo: null,
      status: "Completed"
    }
  ],

  // Projects with detailed information
  projects: [
    {
      id: 1,
      title: "VoxSight - Offline Voice Assistant for Visually Impaired",
      shortDescription: "Real-time voice assistant with offline object detection for accessibility",
      techStack: ["Kotlin", "Java", "YOLOv11", "Android Studio"],
      highlights: [
        "Real-time voice responses for time, date, and battery status",
        "Voice SMS read and send functionality",
        "Offline object detection using YOLOv11",
        "Inclusive UI/UX design for visually impaired users"
      ],
      problemStatement: "Visually impaired users face challenges in accessing smartphone features and understanding their environment through voice assistance.",
      solution: "Developed an offline voice assistant that provides real-time audio feedback, SMS management, and object detection without internet dependency.",
      impact: "Enhanced accessibility and independence for visually impaired users with offline capabilities.",
      features: [
        "Offline voice command processing",
        "Real-time object detection and description",
        "Voice-controlled SMS management",
        "Battery and system status announcements",
        "Accessible UI with high contrast and large text"
      ],
      challenges: "Implementing accurate offline voice recognition and optimizing YOLOv11 for mobile devices.",
      learnings: "Gained expertise in accessibility design, mobile AI integration, and offline application development."
    },
    {
      id: 2,
      title: "Secure File Sharing Android App",
      shortDescription: "End-to-end encrypted file sharing with in-app secure communication",
      techStack: ["AES Encryption", "Firebase Auth", "Firebase Storage", "Android Studio"],
      highlights: [
        "End-to-end encrypted file transfers using AES",
        "In-app chat for secure key exchange",
        "Firebase authentication and cloud storage",
        "Complete secure communication flow"
      ],
      problemStatement: "File sharing apps often lack proper encryption, making sensitive data vulnerable during transfer and storage.",
      solution: "Built a secure file sharing platform with AES encryption, secure key exchange, and authenticated access control.",
      impact: "Provided users with a completely secure way to share sensitive files with end-to-end encryption.",
      features: [
        "AES-256 file encryption",
        "Secure key exchange via in-app chat",
        "Firebase-powered authentication",
        "Cloud storage with encrypted uploads",
        "User access control and permissions"
      ],
      challenges: "Implementing secure key exchange and ensuring encryption doesn't compromise user experience.",
      learnings: "Mastered cryptographic implementations, secure communication protocols, and Firebase integration."
    },
    {
      id: 3,
      title: "Community Web Application",
      shortDescription: "Full-stack MERN community platform with secure authentication",
      techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "Material-UI", "MongoDB Atlas"],
      highlights: [
        "Complete user profile management system",
        "OTP-based email verification for security",
        "Secure authentication and authorization",
        "Responsive UI with Material-UI components"
      ],
      problemStatement: "Communities need a centralized platform for member interaction, profile management, and secure communication.",
      solution: "Developed a full-stack MERN application with comprehensive user management, secure authentication, and responsive design.",
      impact: "Created a scalable community platform that can accommodate growing user bases with robust security.",
      features: [
        "User registration and profile management",
        "OTP-based email verification",
        "JWT-based secure authentication",
        "Responsive Material-UI interface",
        "MongoDB Atlas cloud database integration"
      ],
      challenges: "Implementing secure OTP verification and designing scalable database schemas for community data.",
      learnings: "Enhanced full-stack development skills, learned advanced authentication patterns, and cloud database management."
    },
    {
      id: 4,
      title: "Inventory Management System",
      shortDescription: "Django-based inventory system with comprehensive reporting",
      techStack: ["Django", "SQLite", "Python", "HTML/CSS"],
      highlights: [
        "Complete admin panel for inventory control",
        "Stock, sales, and orders tracking",
        "Full CRUD operations for all entities",
        "Comprehensive reporting and analytics"
      ],
      problemStatement: "Small businesses need efficient inventory management without complex enterprise solutions.",
      solution: "Built a Django-based system with intuitive admin interface, comprehensive tracking, and detailed reporting capabilities.",
      impact: "Streamlined inventory operations for small businesses with easy-to-use management tools.",
      features: [
        "Django admin interface customization",
        "Stock level monitoring and alerts",
        "Sales tracking and order management",
        "CRUD operations for products, suppliers, customers",
        "Automated reporting and analytics dashboard"
      ],
      challenges: "Designing efficient database relationships and creating user-friendly admin interfaces.",
      learnings: "Mastered Django framework, database design patterns, and business logic implementation."
    }
  ],

  // Education
  education: [
    {
      institution: "BMSIT&M",
      degree: "MCA (Master of Computer Applications)",
      duration: "Feb 2024 – 2025",
      performance: "CGPA: 7.89/10",
      status: "Completed"
    },
    {
      institution: "Seshadripuram First Grade College",
      degree: "BCA (Bachelor of Computer Applications)",
      duration: "2020 – 2023",
      performance: "80.75% (CGPA: 8.23/10)",
      status: "Completed"
    }
  ]
};