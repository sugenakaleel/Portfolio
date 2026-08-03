// ============================================================
// Central content source for the entire portfolio.
// Edit this file to update any text across the site.
// ============================================================

export const PROFILE = {
  name: 'Sugena Munavara K',
  firstName: 'Sugena',
  roles: [
    'AI Developer',
    'Full Stack Developer',
    'Machine Learning Enthusiast',
    'Generative AI Explorer',
  ],
  tagline:
    'I build full-stack products and AI systems that turn ambiguous problems into working software — from REST APIs to computer-vision pipelines.',
  bio: [
    "I'm a Computer Science undergraduate at Sri Krishna College of Technology, Coimbatore, with a growing focus on the intersection of full-stack engineering and applied AI.",
    'My work spans building production-style backends with Spring Boot, crafting responsive interfaces in React, and shipping machine learning systems — like an OCR-based certificate verification tool — that solve real, unglamorous problems.',
    "I care about writing code that is legible six months later, shipping fast without cutting corners on data integrity, and learning in public. Currently exploring Generative AI tooling and looking for internship or new-grad roles where I can compound that learning.",
  ],
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'sugena05@gmail.com',
  phone: '+91 93607 92406',
  github: 'https://github.com/sugenakaleel',
  linkedin: 'https://www.linkedin.com/in/sugena-kaleel/',
  resumeFile: '/Sugena_Munavara_K_Resume.pdf',
  resumeFileName: 'Sugena_Munavara_K_Resume.pdf',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const STRENGTHS = [
  {
    title: 'Full-stack execution',
    description: 'Comfortable owning a feature end-to-end — schema, API, and the pixel-level UI that consumes it.',
  },
  {
    title: 'Applied ML mindset',
    description: 'Treats AI as an engineering discipline: feature extraction, evaluation, and confidence thresholds — not just a model call.',
  },
  {
    title: 'Fast, structured learner',
    description: 'Consistently picks up new stacks (Flutter, GenAI tooling) through hands-on internships and self-directed certifications.',
  },
  {
    title: 'Collaborative by default',
    description: 'Works well across roles and functions, with a track record of leadership and cross-team coordination in project settings.',
  },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Engineering, Computer Science',
    institution: 'Sri Krishna College of Technology, Coimbatore',
    period: 'Expected 2027',
    detail: 'CGPA: 8.17 / 10',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Sri Vijay Vidhyalaya Matric Higher Secondary School, Krishnagiri',
    period: '2021 – 2023',
    detail: '90%',
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    institution: 'D.K Samy Matric Higher Secondary School, Krishnagiri',
    period: '2020 – 2021',
    detail: '96%',
  },
];

export type SkillCategory = {
  id: string;
  title: string;
  icon: string; // lucide icon name, resolved in component
  color: string; // tailwind gradient classes
  skills: { name: string; level: number }[];
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    icon: 'Code2',
    color: 'from-primary to-primary-light',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'Python', level: 88 },
      { name: 'C++', level: 78 },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'LayoutTemplate',
    color: 'from-secondary to-secondary-light',
    skills: [
      { name: 'React', level: 82 },
      { name: 'HTML5', level: 90 },
      { name: 'CSS3', level: 85 },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    color: 'from-accent to-accent-light',
    skills: [
      { name: 'Spring Boot', level: 82 },
      { name: 'RESTful APIs', level: 86 },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'Database',
    color: 'from-primary to-accent',
    skills: [{ name: 'MySQL', level: 80 }],
  },
  {
    id: 'ai-ml',
    title: 'AI / Machine Learning',
    icon: 'BrainCircuit',
    color: 'from-secondary to-primary',
    skills: [
      { name: 'Machine Learning', level: 78 },
      { name: 'Generative AI', level: 75 },
      { name: 'NLP', level: 70 },
      { name: 'OpenCV', level: 76 },
      { name: 'TensorFlow / Scikit-learn', level: 74 },
      { name: 'OCR (Tesseract)', level: 77 },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    icon: 'Cpu',
    color: 'from-accent to-secondary',
    skills: [
      { name: 'Data Structures & Algorithms', level: 84 },
      { name: 'OOP', level: 86 },
      { name: 'Operating Systems', level: 75 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    color: 'from-primary to-secondary',
    skills: [
      { name: 'Git & GitHub', level: 84 },
      { name: 'Postman', level: 85 },
      { name: 'VS Code', level: 90 },
    ],
  },
  {
    id: 'soft',
    title: 'Soft Skills',
    icon: 'Users',
    color: 'from-accent to-primary',
    skills: [
      { name: 'Leadership', level: 85 },
      { name: 'Cross-Team Collaboration', level: 88 },
      { name: 'Time Management', level: 82 },
      { name: 'Emotional Intelligence', level: 84 },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  image: { gradient: string; icon: string };
  tech: string[];
  features: string[];
  challenges: string[];
  github: string;
  demo?: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    id: 'fake-cert-verification',
    title: 'AI Fake Certificate & Document Verification System',
    tagline: 'OCR + computer vision to catch forged certificates before a human has to.',
    description:
      'A full-stack authenticity-verification system that inspects uploaded certificates and flags likely forgeries. It combines classical image processing with OCR text extraction and a trained classifier to produce a confidence score instead of a binary guess, so reviewers know how much to trust the result.',
    image: { gradient: 'from-primary via-secondary to-accent', icon: 'ShieldCheck' },
    tech: ['Python', 'OpenCV', 'Tesseract OCR', 'TensorFlow', 'Scikit-learn', 'Flask', 'React'],
    features: [
      'End-to-end pipeline: image pre-processing → OCR text extraction → feature engineering → classification',
      'Confidence-based scoring instead of a binary authentic/forged verdict',
      'React frontend for uploads and results, Flask REST backend for inference',
      'Modular detection layer that separates layout tampering checks from text-consistency checks',
    ],
    challenges: [
      'Normalizing scanned certificates of wildly different layouts and image quality before OCR',
      'Reducing false positives on legitimate certificates with unusual fonts or watermarks',
      'Keeping inference fast enough for a synchronous upload-and-verify UX',
    ],
    github: 'https://github.com/sugenakaleel',
    featured: true,
  },
  {
    id: 'yoga-instructor-app',
    title: 'Yoga Instructor Application',
    tagline: 'A role-based platform connecting instructors and learners.',
    description:
      'A full-stack application supporting three distinct user roles — Admin, Instructor, and Learner — each with a tailored view and permission set. The React frontend consumes a Spring Boot REST API backed by a relational MySQL schema for sessions, enrollments, and progress.',
    image: { gradient: 'from-secondary via-primary to-accent', icon: 'HeartPulse' },
    tech: ['React', 'Spring Boot', 'MySQL', 'Postman'],
    features: [
      'Multi-role access control for Admin, Instructor and Learner accounts',
      'REST APIs built with Spring Boot, validated end-to-end with Postman',
      'Relational schema managing class scheduling and enrollment data in MySQL',
      'React frontend wired directly to the live API layer',
    ],
    challenges: [
      'Designing a permission model that stayed simple across three very different user journeys',
      'Keeping the relational schema normalized while supporting flexible class scheduling',
    ],
    github: 'https://github.com/sugenakaleel',
  },
  {
    id: 'digital-coupon-platform',
    title: 'Digital Coupon Platform',
    tagline: 'Backend infrastructure for coupons, cashback and redemption tracking.',
    description:
      'A backend-focused system for issuing and redeeming digital coupons and cashback offers. Built around a clean set of RESTful endpoints and a MySQL schema that tracks users, active coupons, and redemption history without double-spending edge cases.',
    image: { gradient: 'from-accent via-primary to-secondary', icon: 'Ticket' },
    tech: ['Spring Boot', 'SQL', 'Postman'],
    features: [
      'RESTful API layer for issuing, listing and redeeming digital coupons',
      'Relational schema tracking users, coupons and redemption history',
      'Full endpoint test coverage validated through Postman collections',
    ],
    challenges: [
      'Preventing duplicate or expired redemptions at the database-constraint level, not just in application logic',
      'Structuring coupon/cashback rules so new offer types don\u2019t require schema changes',
    ],
    github: 'https://github.com/sugenakaleel',
  },
];

export type ExperienceItem = {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: string;
  points: string[];
  tech: string[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Application Development & Generative AI Intern',
    organization: 'Tunai',
    location: 'Chennai, India',
    period: 'Internship',
    type: 'Internship',
    points: [
      'Gained hands-on experience developing mobile applications using Flutter alongside Generative AI technologies.',
      'Contributed directly to feature development within a live project, strengthening practical software engineering skills through implementation rather than theory.',
      'Worked across the mobile app lifecycle — from UI implementation to integrating AI-driven functionality.',
    ],
    tech: ['Flutter', 'Generative AI', 'Mobile Development'],
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year?: string;
  badge: string; // lucide icon
  type: 'Workshop' | 'Certification' | 'Badge';
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Mastering Generative AI',
    issuer: 'Indian Institute of Technology Madras',
    badge: 'Sparkles',
    type: 'Workshop',
  },
  {
    title: 'Oracle Cloud Infrastructure 2025 — AI Foundations Associate',
    issuer: 'Oracle (Digital Badge Certified)',
    year: '2025',
    badge: 'BadgeCheck',
    type: 'Certification',
  },
  {
    title: 'Data Analytics with Python',
    issuer: 'NPTEL — Silver Badge',
    badge: 'Medal',
    type: 'Badge',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Strong Academic Record',
    description: 'Maintaining a CGPA of 8.17 alongside SSLC and HSC scores of 96% and 90% respectively.',
    icon: 'GraduationCap',
    stat: '8.17',
    statLabel: 'CGPA',
  },
  {
    title: 'Real-World Internship Experience',
    description: 'Applied Flutter and Generative AI in a live development environment at Tunai, Chennai.',
    icon: 'Briefcase',
    stat: '1',
    statLabel: 'Internship',
  },
  {
    title: 'Full-Stack & AI Project Portfolio',
    description: 'Shipped three end-to-end projects spanning Spring Boot backends, React frontends and applied computer vision.',
    icon: 'FolderGit2',
    stat: '3',
    statLabel: 'Major Projects',
  },
  {
    title: 'Cross-Functional Leadership',
    description: 'Repeated experience leading and collaborating across team-based academic and project work.',
    icon: 'Users2',
    stat: '4+',
    statLabel: 'Core Soft Skills',
  },
  {
    title: 'Continuous, Self-Directed Learning',
    description: 'Completed certifications in Generative AI, Cloud AI foundations and applied data analytics outside the classroom.',
    icon: 'BookOpen',
    stat: '3',
    statLabel: 'Certifications',
  },
];

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: PROFILE.github, icon: 'Github' },
  { label: 'LinkedIn', href: PROFILE.linkedin, icon: 'Linkedin' },
  { label: 'Email', href: `mailto:${PROFILE.email}`, icon: 'Mail' },
  { label: 'Phone', href: `tel:${PROFILE.phone.replace(/\s/g, '')}`, icon: 'Phone' },
];
