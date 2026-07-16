import {
  Code2, Braces, FileCode, Palette, Layers, Boxes, Brain, Cpu, Network,
  TreePine, Eye, Sigma, BarChart3, Camera, MonitorSmartphone, Github,
  BookOpen, GitBranch, Terminal,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export const socials = {
  github: "https://github.com/Aakash-S-P",
  linkedin: "https://www.linkedin.com/in/aakash-s-p-6b715a294/",
  email: "mailto:aakashpalasamy11@gmail.com",
};

export const resumeUrl = "/resume.pdf";

export const roles = [
  "Computer Science Student",
  "Full-Stack Developer",
  "AI/ML Enthusiast",
  "Java Developer",
  "Machine Learning Enthusiast",
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "leetcode", label: "LeetCode" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export type SkillGroup = {
  category: string;
  items: { name: string; icon: LucideIcon }[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Programming Languages",
    items: [
      { name: "Java", icon: Code2 },
      { name: "Python", icon: Code2 },
      { name: "JavaScript", icon: Braces },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "HTML", icon: FileCode },
      { name: "CSS", icon: Palette },
      { name: "JavaScript", icon: Braces },
      { name: "React", icon: Layers },
      { name: "Tailwind CSS", icon: Boxes },
    ],
  },
  {
    category: "AI / Machine Learning",
    items: [
      { name: "Machine Learning", icon: Brain },
      { name: "Deep Learning", icon: Cpu },
      { name: "Scikit-Learn", icon: Network },
      { name: "Random Forest", icon: TreePine },
      { name: "CNN", icon: Eye },
    ],
  },
  {
    category: "Data Science",
    items: [
      { name: "Pandas", icon: Sigma },
      { name: "NumPy", icon: Sigma },
      { name: "Data Analysis", icon: BarChart3 },
    ],
  },
  {
    category: "Computer Vision",
    items: [{ name: "OpenCV", icon: Camera }],
  },
  {
    category: "Development Tools",
    items: [
      { name: "Visual Studio Code", icon: MonitorSmartphone },
      { name: "Eclipse", icon: Terminal },
      { name: "Jupyter Notebook", icon: BookOpen },
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: Github },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  highlight: string;
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
    id: "credit-fraud",
    title: "Credit Card Fraud Detection System",
    description:
      "Developed a machine learning-based system to detect fraudulent credit card transactions using Python, Pandas, NumPy, and Scikit-learn. Applied classification algorithms including Logistic Regression and Random Forest. Performed data preprocessing, feature selection, model evaluation, and model tuning to improve fraud detection and reduce false positives.",
    tech: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Logistic Regression", "Random Forest", "Machine Learning"],
    highlight: "Achieved approximately 95% accuracy.",
    github: "#",
    demo: "#",
  },
  {
    id: "college-id",
    title: "Digital College ID Card System",
    description:
      "Designed and developed a digital student ID card generation system with a structured and professional layout. Built a responsive interface using React.js and Tailwind CSS, allowing quick generation and easy modification of student information.",
    tech: ["React.js", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
    highlight: "Reduced the ID generation process time by approximately 50%.",
    github: "#",
    demo: "#",
  },
  {
    id: "fire-smoke",
    title: "AI Fire & Smoke Detection System",
    description:
      "Developed a real-time fire and smoke detection system using Python, OpenCV, and deep learning CNN models. The system processes live video streams to identify fire and smoke patterns and provides automated alerts during emergency situations.",
    tech: ["Python", "OpenCV", "Deep Learning", "CNN", "Computer Vision"],
    highlight: "Designed for rapid emergency alerts and early detection.",
    github: "#",
    demo: "#",
  },
];

export type Achievement = {
  value: string;
  numeric?: number;
  suffix?: string;
  label: string;
  description: string;
};

export const achievements: Achievement[] = [
  {
    value: "95%",
    numeric: 95,
    suffix: "%",
    label: "Fraud Detection Accuracy",
    description: "Led a team of 5 in developing a fraud detection project.",
  },
  {
    value: "50%",
    numeric: 50,
    suffix: "%",
    label: "Process Improvement",
    description: "Developed a digital ID system that reduced the ID generation process time.",
  },
  {
    value: "<30s",
    label: "Quick Response",
    description: "Created a real-time detection system designed to alert users quickly.",
  },
  {
    value: "40%",
    numeric: 40,
    suffix: "%",
    label: "Data Management Improvement",
    description: "Improved student database operations and reduced errors.",
  },
];

export const education = [
  {
    degree: "B.E. Computer Science Engineering",
    school: "Nandha College of Engineering and Technology",
    period: "2023 - 2027",
    location: "Tamil Nadu, India",
  },
  {
    degree: "HSC - 12th Grade",
    school: "Vikas Vidyalaya Matriculation Higher Secondary School",
    period: "2022 - 2023",
    location: "",
  },
  {
    degree: "SSLC - 10th Grade",
    school: "Vikas Vidyalaya Matriculation Higher Secondary School",
    period: "2020 - 2021",
    location: "",
  },
];

export const journeyTopics = [
  "Data Structures and Algorithms",
  "Java Problem Solving",
  "LeetCode Practice",
  "Machine Learning",
  "Full-Stack Development",
  "AI and Computer Vision",
];

// Edit these values as they grow. Empty string renders as "—".
export const journeyStats: { label: string; value: string }[] = [
  { label: "Projects Completed", value: "" },
  { label: "Technologies Learned", value: "" },
  { label: "Coding Problems Solved", value: "" },
];
