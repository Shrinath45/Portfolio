export const profile = {
  name: "Shrinath Shankar Adhav",
  firstName: "Shrinath",
  role: "Full Stack Developer",
  location: "Pune, Maharashtra, India",
  email: "shrinathadhav45@gmail.com",
  phone: "8459498907",
  linkedin: "https://www.linkedin.com/in/shrinathadhav45",
  github: "https://github.com/Shrinath45",
  summary:
    "MCA graduate with hands-on internship and project experience building responsive full-stack web applications using React.js, Node.js, Django, and SQL/NoSQL databases. Proficient in developing RESTful APIs, integrating AI services, and optimizing frontend performance.",
};

export const skillGroups = [
  { title: "Frontend", skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap 5", "AJAX", "JSON"] },
  { title: "Backend", skills: ["Node.js", "Express.js", "Django", "RESTful APIs", "JWT Authentication"] },
  { title: "Databases", skills: ["MySQL", "MongoDB", "SQL"] },
  { title: "Languages & Concepts", skills: ["Python", "JavaScript", "Data Structures & Algorithms", "OOP", "MVC Architecture", "API Integration"] },
  { title: "Tools", skills: ["Git", "GitHub", "Postman", "VS Code", "Figma"] },
];

export const projects = [
  {
    number: "01",
    name: "SkillForge",
    type: "Full Stack E-learning Platform",
    description:
      "A multi-role e-learning platform designed for learners, instructors, and administrators. Includes course enrollment, progress tracking, course management, media uploads, and student analytics.",
    stack: ["React.js", "Node.js", "Express.js", "MySQL", "JWT"],
    highlights: [
      "Built role-based workflows for Learners, Instructors, and Administrators.",
      "Developed learner dashboards for course enrollment and progress tracking.",
      "Created instructor and admin panels for course creation, media uploads, and student analytics.",
      "Optimized REST API endpoints and SQL queries, reducing data-fetching latency by 20%.",
    ],
    github: "https://github.com/Shrinath45/Online-Course-Platform",
    live: "",
  },
  {
    number: "02",
    name: "MockMind AI",
    type: "AI-powered Mock Interview Platform",
    description:
      "An AI-powered mock interview application that simulates technical and HR interview rounds, generates role-specific questions, and provides structured feedback on candidate answers.",
    stack: ["React.js", "Django", "MySQL", "Gemini API", "JWT"],
    highlights: [
      "Integrated Google Gemini API to dynamically generate role-specific interview questions.",
      "Delivered structured feedback on candidate answers.",
      "Implemented JWT authentication and role-based access control.",
      "Designed frontend-backend API contracts for responsive interview sessions.",
    ],
    github: "https://github.com/Shrinath45/MockMind-AI",
    live: "",
  },
];

export const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Anantrao Pawar College of Engineering and Research",
    university: "Savitribai Phule Pune University",
    score: "8.16 CGPA",
    period: "2023 – 2025",
    location: "Pune, Maharashtra",
  },
  {
    degree: "Bachelor of Computer Science (BCS)",
    institution: "MGM’s College of Computer Science and IT",
    university: "Swami Ramanand Teerth Marathwada University",
    score: "8.08 CGPA",
    period: "2020 – 2023",
    location: "Nanded, Maharashtra",
  },
];

export const certifications = [
  { name: "UI Full Stack Web Development with React", issuer: "Naresh IT, Hyderabad", year: "November 2024" },
  { name: "SQL (Intermediate) & SQL (Basics)", issuer: "HackerRank", year: "2025" },
];