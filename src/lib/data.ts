import {
  SiPython,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiNestjs,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiGit,
  SiOpencv,
  SiOpenai,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

export const PERSONAL = {
  name: "Sparsh Singh",
  title: "Software Developer",
  email: "sparshsingh980@gmail.com",
  phone: "7982648873",
  linkedin: "https://www.linkedin.com/in/sparsh-singh-bb920a242",
  github: "https://github.com/SinghSparsh",
  location: "Delhi, India",
  bio: "Full-stack engineer building systems that scale — from backend infrastructure and real-time applications to mobile and AI. Focused on performance, reliability, and clean architecture.",
};

export const EXPERIENCE = [
  {
    role: "Software Developer",
    company: "Avataar Skincare Technologies",
    location: "Delhi",
    period: "Jan 2025 – Present",
    highlights: [
      "Architected a routing engine achieving 40% lower idle time, 35% reduced travel distance, and 25% higher throughput.",
      "Built dynamic skill-to-product mapping with analytics dashboards, reducing manual updates by 70%.",
      "Revamped React Native partner app with Redis caching — eliminated 99% DB CPU spikes.",
      "Architected virtual consultation flow with GMeet/WhatsApp scheduling, improving transparency by 80%.",
    ],
  },
  {
    role: "AI/ML Intern",
    company: "Ocius Technologies LLP",
    location: "Ahmedabad, Gujarat",
    period: "May 2024 – July 2024",
    highlights: [
      "Developed a generative AI chatbot using LangChain, Hugging Face, and OpenAI APIs.",
      "Designed document embedding and context-aware retrieval, improving accuracy by 20%.",
      "Fine-tuned LLMs and optimized backend architecture for concurrent query handling.",
    ],
  },
];

export const PROJECTS = [
  {
    title: "Real-Time Document Collaboration",
    description:
      "Full-stack app with live cursors, instant notifications, and nested commenting. Integrated Clerk auth and Sentry monitoring with Next.js SSR.",
    tech: ["Next.js", "React", "Liveblocks", "TypeScript", "Tailwind"],
    link: "https://github.com/SinghSparsh/Realtime_dma",
  },
  {
    title: "Distracted Driving Detection",
    description:
      "Real-time driver distraction detection using Mediapipe Holistic and PCA. Achieved 96% accuracy across mobile usage and drowsiness scenarios on a custom dataset of 501 landmarks.",
    tech: ["Python", "OpenCV", "Mediapipe", "ML/DL"],
    link: "https://github.com/SinghSparsh/Computer_Vison_Project",
  },
  {
    title: "Professional Networking Platform",
    description:
      "Networking platform with profile creation, skill management, connections, and post interactions. React Query for optimized state sync.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Tailwind"],
    link: "https://github.com/SinghSparsh/networking-social-media",
  },
  {
    title: "MediGuide — Brain Stroke Prediction",
    description:
      "ML system for predicting brain strokes on a highly imbalanced dataset (1.8% positive). Used SMOTE variants + ensemble voting classifier (Random Forest + KNN) achieving 99% accuracy and 0.99 AUC-ROC.",
    tech: ["Python", "Scikit-learn", "SMOTE", "ANN", "Random Forest"],
    link: "https://github.com/SinghSparsh/MEDIGUIDE",
  },
];

export const SKILLS = [
  { name: "Python", icon: SiPython, color: "#3776ab" },
  { name: "C++", icon: SiCplusplus, color: "#00599c" },
  { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express", icon: SiExpress, color: "#ffffff" },
  { name: "NestJS", icon: SiNestjs, color: "#e0234e" },
  { name: "React", icon: SiReact, color: "#61dafb" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06b6d4" },
  { name: "MongoDB", icon: SiMongodb, color: "#47a248" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169e1" },
  { name: "Redis", icon: SiRedis, color: "#dc382d" },
  { name: "AWS", icon: FaAws, color: "#ff9900" },
  { name: "Docker", icon: SiDocker, color: "#2496ed" },
  { name: "Git", icon: SiGit, color: "#f05032" },
  { name: "OpenCV", icon: SiOpencv, color: "#5c3ee8" },
  { name: "OpenAI", icon: SiOpenai, color: "#412991" },
];

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
