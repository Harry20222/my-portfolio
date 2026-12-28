/**
 * Centralized portfolio data for Harry Bosco Denis.
 */

export interface PersonalBio {
  name: string;
  pronouns: string;
  title: string;
  university: string;
  year: string;
  major: string;
  coopAvailability: string;
  gpa: number;
  bioParagraph1: string;
  bioParagraph2: string;
  resumeUrl: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  devpost: string;
  location: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
  major: string;
  minorOrSpecialization?: string;
  gpa?: number;
  coursework: string[];
  awardsAndScholarships: string[];
  description?: string;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; highlight?: boolean }[];
}

export interface Project {
  title: string;
  subtitle?: string;
  timeframe: string;
  tags: string[];
  techStack: string[];
  description: string;
  bullets: string[];
  githubUrl?: string;
  websiteUrl?: string;
  devpostUrl?: string;
  demoUrl?: string;
  iconName?: string;
}

export interface ExtracurricularItem {
  title: string;
  organization: string;
  role: string;
  location?: string;
  period: string;
  description?: string;
  bullets: string[];
  imageUrl?: string;
  iconName?: string;
  projectUrl?: string;
  projectUrlLabel?: string;
}

export const personalBio: PersonalBio = {
  name: "Harry Bosco Denis",
  pronouns: "He/Him/His",
  title: "Student, Developer, and Problem Solver",
  university: "University of Cincinnati",
  year: "Class of 2029",
  major: "Computer Science",
  coopAvailability: "Spring 2027",
  gpa: 3.93,
  bioParagraph1:
    "I am a Computer Science student at the University of Cincinnati pursuing a B.S. degree with a 3.93 GPA. Through coursework and projects, I build software with Python, Java, C++, JavaScript, TypeScript, React, Next.js, FastAPI, and TensorFlow.",
  bioParagraph2:
    "My projects include an AI medical bill translation tool, a native Android heart arrhythmia classifier, and a FastAPI data pipeline for educational CS videos. I also work as a Desk Assistant for UC Housing, serve as Secretary for AAEIO-UC, and completed an ML program with Microsoft and NUS.",
  resumeUrl: "/resume.pdf"
};

export const contactInfo: ContactInfo = {
  email: "boscodhy@mail.uc.edu",
  phone: "513-212-4950",
  linkedin: "https://linkedin.com/in/harry-bosco-denis",
  github: "https://github.com/Harry20222",
  devpost: "https://devpost.com/Harry20222",
  location: "University of Cincinnati, Cincinnati, OH"
};

export const educationList: Education[] = [
  {
    institution: "University of Cincinnati",
    degree: "Bachelor of Science in Computer Science",
    period: "2025 – Present (Expected May 2029)",
    major: "Computer Science",
    minorOrSpecialization: "Artificial Intelligence & Software Systems",
    gpa: 3.93,
    coursework: [
      "Discrete Structures",
      "Probability & Statistics",
      "Data Structures",
      "Linear Algebra"
    ],
    awardsAndScholarships: [
      "Dean's List",
      "International Outreach Award",
      "UC Global Scholarship",
      "AP Scholar Award"
    ],
    description:
      "Pursuing a B.S. in Computer Science with a 3.93 cumulative GPA, engaged in software engineering coursework, hackathons, and student leadership."
  }
];

export const projectsData: Project[] = [
  {
    title: "PATH",
    subtitle: "Planetary Analog Terrain & Hub",
    timeframe: "Nov 2026",
    tags: ["Full-stack", "Deployment", "NASA Space Apps"],
    techStack: ["Python", "JavaScript", "HTML", "CSS", "Vercel"],
    description:
      "Interactive 2D map of the Moon and Mars marking candidate future base sites. Selecting a site displays technical site data alongside Earth analogs for field testing.",
    bullets: [
      "Built a reproducible data pipeline using NASA, USGS, and Mars Climate Database sources to process terrain, water-ice, temperature, and solar-exposure data for Moon and Mars base sites.",
      "Curated a catalog of 188 Earth analog sites for Moon and Mars mission testing.",
      "Implemented an 'Ask an Agent' feature that generates mission-specific AI prompts and downloadable site evidence packages."
    ],
    githubUrl: "https://github.com/Harry20222/PATH-PlanetaryAnalogTerrainHub",
    websiteUrl: "https://path-beige.vercel.app/",
    iconName: "FileText"
  },
  {
    title: "StarMap",
    subtitle: "Interactive sky distance visualizer using JWST data",
    timeframe: "Oct 2026 – Nov 2026",
    tags: ["Full-stack", "Deployment"],
    techStack: ["Python", "Astropy", "Next.js", "TypeScript", "React", "Vercel"],
    description:
      "Full-stack web app built with Python, Astropy, React, and TypeScript that renders a JWST starmap and lets visitors measure astronomical distances between galaxies.",
    bullets: [
      "Used high-confidence spectroscopic redshifts to estimate distances for 43 galaxies and precomputed all 903 pair comparisons in Python.",
      "Built Inspect and Compare modes with mouse, touch, and keyboard controls, plus explanations of astronomy terms directly on the map."
    ],
    githubUrl: "https://github.com/Harry20222/StarMap",
    websiteUrl: "https://starmap-rkdg.vercel.app/",
    iconName: "FileText"
  },
  {
    title: "My-Portfolio",
    subtitle: "Personal developer portfolio",
    timeframe: "Aug 2026 – Oct 2026",
    tags: ["Front-end", "Deployment"],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Vercel"],
    description:
      "Single-page portfolio built with Next.js 16, TypeScript, Tailwind CSS v4, and Framer Motion to present my education, projects, skills, and experience.",
    bullets: [
      "Built with Next.js 16 App Router Server Components, isolating interactivity to thin client islands for motion, navigation, and the contact form.",
      "Centralized content in src/data/portfolioData.ts and site configuration in src/config/site.ts so updates stay in one place.",
      "Deployed on Vercel with Vercel Analytics and a Formspree contact form that preserves typed input on submission errors."
    ],
    githubUrl: "https://github.com/Harry20222/my-portfolio",
    iconName: "FileText"
  },
  {
    title: "Billify",
    subtitle: "AI Medical Bill Translator & Negotiation Assistant",
    timeframe: "Mar 2026",
    tags: ["Generative AI", "Medical Tech", "Privacy Engine"],
    techStack: ["Python", "Gemini API", "React", "OCR"],
    description:
      "Uploads or accepts medical bills and uses the Google Gemini API to translate billing codes into plain language and draft negotiation scripts.",
    bullets: [
      "Integrated the Google Gemini API to translate redacted medical bills into plain-language summaries.",
      "Wrote prompt sequences to flag potential billing errors and generate negotiation scripts.",
      "Passed scrubbed OCR text through the LLM pipeline to protect patient data.",
      "Built React frontend logic for uploading bills and displaying structured results."
    ],
    devpostUrl: "https://devpost.com/software/bills-simplified",
    githubUrl: "https://github.com/kingsiddhu/Billify",
    iconName: "FileText"
  },
  {
    title: "Byte2Beat",
    subtitle: "Native Android Heart Arrhythmia Detector",
    timeframe: "Jan 2026 – Feb 2026",
    tags: ["Mobile App", "Machine Learning", "Healthcare"],
    techStack: ["Python", "TensorFlow", "Android Studio", "Java"],
    description:
      "Native Android app using Convolutional Neural Networks (CNNs) to classify heart arrhythmias from benchmark ECG data.",
    bullets: [
      "Developed a native Android application to detect cardiac arrhythmias with 99% accuracy on benchmark ECG data.",
      "Trained a CNN model on the MIT-BIH Arrhythmia Database for wave classification.",
      "Simulated live ECG data streaming for mobile demonstration without external hardware dependencies.",
      "Authored a technical report documenting problem framing, model architecture, and evaluation benchmarks."
    ],
    githubUrl: "https://github.com/Harry20222/H4H-Hackathon",
    iconName: "Activity"
  },
  {
    title: "Educational Shorts Platform",
    subtitle: "MAKE UC Hackathon Backend & Data Pipeline",
    timeframe: "Nov 2025",
    tags: ["Backend Systems", "Data Scraper"],
    techStack: ["Python", "FastAPI", "Gemini API", "YouTube Data API"],
    description:
      "Backend architecture and automated data scraper built for MAKE UC Hackathon that curated 1,800+ educational CS shorts.",
    bullets: [
      "Architected the backend for a video platform at MAKE UC Hackathon delivering short-form educational CS content.",
      "Engineered a data pipeline using the YouTube Data API to scrape 19,000+ videos from educational tech channels.",
      "Used the Gemini API to filter videos into a curated dataset of 1,800+ educational shorts.",
      "Led a 4-person team for UI creation and platform deployment."
    ],
    devpostUrl: "https://devpost.com/software/hass-doom-scrolling-with-a-purpose",
    githubUrl: "https://github.com/ssaxena2007/HASS",
    iconName: "Video"
  },
  {
    title: "ParkPulse",
    subtitle: "Desktop Parking Management System",
    timeframe: "Nov 2024 – Feb 2025",
    tags: ["Desktop App", "Database Systems"],
    techStack: ["Python", "MySQL", "Tkinter"],
    description:
      "Desktop application handling vehicle entry and exit logs, parking fee calculations, and automated record purging.",
    bullets: [
      "Processed vehicle entry and exit details, calculated parking rates dynamically, and stored persistent database records.",
      "Added session extension support and automated background purging of expired records.",
      "Built an administrative control panel in Tkinter for monitoring live occupancy and database logs."
    ],
    githubUrl: "https://github.com/Harry20222/Parking-System-UI",
    iconName: "Database"
  }
];

export const extracurricularsList: ExtracurricularItem[] = [
  {
    title: "Desk Assistant",
    organization: "UC Housing",
    role: "Part-time",
    period: "May 2026 – Present",
    description: "",
    bullets: [
      "Served as the primary point of contact for residents, visitors, staff, and guests approaching the service desk.",
      "Logged and distributed incoming packages and mail items using central housing database tools.",
      "Managed administrative operations, equipment checkouts, and maintenance work orders."
    ],
    iconName: "Users"
  },
  {
    title: "Club Secretary",
    organization: "AAEIO-UC",
    role: "Secretary & Executive Board Member",
    period: "May 2026 – Present",
    description: "",
    bullets: [
      "Directed outreach for the club, focusing on recruiting incoming freshmen.",
      "Documented Executive Board meetings and managed a digital repository for organizational records.",
      "Coordinated logistics and event planning for Fall semester General Body Meetings."
    ],
    iconName: "Users"
  },
  {
    title: "Bearcat Coders Outreach",
    organization: "Hughes STEM High School",
    role: "Volunteer Teaching Assistant & Mentor",
    location: "Cincinnati, OH",
    period: "Sep 2025 – Nov 2025",
    description: "",
    bullets: [
      "Mentored students individually to bridge knowledge gaps and align them with course material.",
      "Assisted the primary instructor with grading assignments, tracking student progress, and technical labs.",
      "Led teaching sessions and guided students through hands-on technical labs."
    ],
    iconName: "GraduationCap"
  },
  {
    title: "Volunteer Developer & Instructor",
    organization: "Baker College",
    role: "Volunteer Developer & Instructor",
    location: "Remote / On-site",
    period: "Jul 2024 – Aug 2024",
    bullets: [
      "Instructed introductory computer science students in Python programming, debugging, and software engineering principles.",
      "Guided students through interactive coding exercises, data structure logic, and algorithmic problem-solving."
    ],
    iconName: "Code"
  },
  {
    title: "Machine Learning Program Participant",
    organization: "Microsoft & NUS ML Collaboration",
    role: "Machine Learning Program Participant",
    location: "Specialized Training",
    period: "2024",
    bullets: [
      "Participated in a technical machine learning program with Microsoft and National University of Singapore (NUS).",
      "Trained and benchmarked classification models for MBTI personality prediction."
    ],
    iconName: "Code",
    projectUrl: "https://github.com/Harry20222/MBTI-Personality-Prediction",
    projectUrlLabel: "View project repository on GitHub"
  }
];

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages & Databases",
    skills: [
      { name: "Python" },
      { name: "Java" },
      { name: "C++" },
      { name: "SQL / MySQL" },
      { name: "MongoDB" },
      { name: "JavaScript" },
      { name: "HTML & CSS" },
      { name: "TypeScript" }
    ]
  },
  {
    category: "AI & Machine Learning",
    skills: [
      { name: "TensorFlow" },
      { name: "Gemini API" },
      { name: "CNNs & ECG Classification" },
      { name: "Data Pipeline Engineering" }
    ]
  },
  {
    category: "Frameworks & Libraries",
    skills: [
      { name: "FastAPI" },
      { name: "React" },
      { name: "Next.js" },
      { name: "Tkinter" },
      { name: "Tailwind CSS" },
      { name: "REST APIs" }
    ]
  },
  {
    category: "Developer Tools",
    skills: [
      { name: "Git & GitHub" },
      { name: "Android Studio" },
      { name: "VS Code" },
      { name: "Oracle VirtualBox" }
    ]
  }
];
