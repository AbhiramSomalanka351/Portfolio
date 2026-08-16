export const profile = {
  name: 'Abhiram Somalanka',
  shortName: '<AS>',
  role: 'Aspiring AI Engineer',
  specialization: 'Computer Science Engineering (AI) Undergraduate | AI/ML Enthusiast | Full-Stack Developer',
  tagline:
    'Bridging data analysis, machine learning, and creative visual design to build intelligent solutions.',
  email: 'abhiram.somalanka007@gmail.com',
  phone: '+91 89779-40355',
  location: 'Tadepalligudem, AP',
  linkedin: 'https://linkedin.com/in/abhiramsomalanka-ml',
  github: 'https://github.com/AbhiramSomalanka351',
  cvUrl: '#',
};

export const about = {
  degree: 'B.Tech in Computer Science Engineering (AI)',
  institution: 'Sri Vasavi Engineering College',
  score: '9.1 CGPA — 2nd Year',
  coreFocus: ['AI/ML', 'Programming', 'Data Analysis', 'Media Design'],
  languages: ['English', 'Hindi', 'Telugu'],
  interests: ['Geopolitics', 'Emerging Tech Discussions', 'Photography', 'Travel Videography'],
  bio: `I am a Computer Science and Engineering student specializing in Artificial Intelligence, driven by a passion for building intelligent systems that sit at the intersection of analytical rigor and creative design. My technical background spans the end-to-end development lifecycle—from training machine learning models and optimizing algorithms to engineering responsive full-stack web applications.

Beyond core software development, I actively integrate visual design and interactive storytelling into my work. I believe that powerful technology should not only be technically sound, but also intuitive, accessible, and visually compelling. Whether I am architecting data-driven solutions, designing user-centric interfaces, or collaborating on community tech initiatives, my ultimate goal remains constant: to engineer meaningful, scalable technology that solves real-world problems and meaningfully impacts people's lives.`,
};

export type SkillCategory = 'Programming & Web' | 'AI & Machine Learning' | 'Creative & Design';

export interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
}

export const skills: Skill[] = [
  { name: 'Java', level: 88, category: 'Programming & Web' },
  { name: 'C', level: 82, category: 'Programming & Web' },
  { name: 'Python', level: 90, category: 'Programming & Web' },
  { name: 'HTML', level: 92, category: 'Programming & Web' },
  { name: 'JavaScript', level: 85, category: 'Programming & Web' },
  { name: 'MySQL', level: 80, category: 'Programming & Web' },
  { name: 'Data Analysis', level: 87, category: 'AI & Machine Learning' },
  { name: 'Predictive Modeling', level: 83, category: 'AI & Machine Learning' },
  { name: 'Machine Learning Workflows', level: 85, category: 'AI & Machine Learning' },
  { name: 'Canva (Poster Design)', level: 90, category: 'Creative & Design' },
  { name: 'Photo & Video Editing', level: 88, category: 'Creative & Design' },
  { name: 'Visual Content Strategy', level: 84, category: 'Creative & Design' },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  techStack: string[];
  overview: string;
  details: string;
  highlights: string[];
}

export const projects: Project[] = [
  {
    id: 'health-reminder',
    title: 'Health Reminder App',
    category: 'Full-Stack Java Application',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Java', 'MySQL'],
    overview:
      'Designed and developed in a team of three to assist elderly individuals in strictly adhering to their medication schedules.',
    details:
      'A full-stack application built to solve a real-world healthcare problem for elderly users who often miss critical medication. The app manages medication schedules, sends timely reminders, and tracks adherence — all through an accessible interface designed for non-technical users.',
    highlights: [
      'Team collaboration with three developers',
      'MySQL database for persistent medication records',
      'Java backend handling reminder logic and scheduling',
      'Accessible frontend designed for elderly users',
    ],
  },
  {
    id: 'mental-health-predictor',
    title: 'Mental Health Predictor',
    category: 'Machine Learning Deployment',
    techStack: ['Python', 'Machine Learning Algorithms', 'Web Framework'],
    overview:
      'Machine learning platform built and deployed to assist users in assessing personal mental well-being.',
    details:
      'An end-to-end machine learning application that analyzes user inputs to provide a preliminary mental well-being assessment. The project covers the full ML lifecycle — from data preprocessing and model training to deployment through a web interface — making mental health insights more accessible.',
    highlights: [
      'Complete ML pipeline from data to deployment',
      'Predictive modeling for well-being assessment',
      'Web framework integration for user accessibility',
      'Focus on responsible, privacy-conscious health tech',
    ],
  },
];

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    role: 'Associate — Social Media Wing',
    org: 'GDGOC (Google Developer Groups On Campus), SVEC',
    period: 'July 2025 – Present',
    description:
      'Designed event promotional materials and led photo/video editing to enhance online engagement for the campus developer community.',
  },
  {
    role: 'Event Coordinator & Student Leader',
    org: 'SVEC',
    period: '2024 – 2025',
    description:
      "Served as Event Coordinator for Engineer's Day events and coordinated the orientation ceremony for junior students, fostering community and leadership.",
  },
  {
    role: 'NSS Social Awareness Organizer',
    org: 'National Service Scheme',
    period: '2024 – 2025',
    description:
      'Led awareness campaigns and authored publications on critical topics including global warming and anti-drug initiatives.',
  },
];

export interface Achievement {
  title: string;
  org: string;
  description: string;
  metric: string;
}

export const achievements: Achievement[] = [
  {
    title: '2nd Place — Pixel Designs',
    org: "Engineer's Day (Aikyam Nexus)",
    description: 'Recognized for outstanding visual design work in a competitive design showcase.',
    metric: '2nd',
  },
  {
    title: 'GETS Higher Exam',
    org: 'B2 CEFR Level Certification',
    description: 'Certified at the B2 CEFR level, demonstrating advanced English proficiency.',
    metric: 'B2',
  },
  {
    title: 'Academic Excellence Award',
    org: 'Semester 2',
    description: 'Awarded a cash prize for strong academic standing and consistent performance.',
    metric: 'Award',
  },
];

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
