import { FaDatabase, FaGithub, FaLinkedinIn, FaReact, FaWordpress } from 'react-icons/fa';
import { FiCode, FiCpu, FiLayers, FiMessageCircle } from 'react-icons/fi';
import { SiFirebase, SiMongodb, SiOpenai, SiTailwindcss } from 'react-icons/si';

export const profile = {
  name: 'Tania Tanveer',
  title: 'Full-Stack Developer',
  location: 'Pakistan',
  email: 'madnitanveer270@gmail.com',
  
  intro:
    'I build polished web products with React, WordPress, and AI automation. My work blends clean engineering, sharp interfaces, and conversion-focused user experiences.',
  typingRoles: ['React Developer', 'WordPress Expert', 'AI Chatbot Builder', 'Frontend Specialist'],
  cv: '/Tania-Tanveer-CV.txt',
  socials: [
    { label: 'GitHub', href: 'https://github.com/tania-tanveer', icon: FaGithub },
    { label: 'LinkedIn', href: 'https://linkedin.com/', icon: FaLinkedinIn },
    { label: 'WordPress', href: 'https://wordpress.org/', icon: FaWordpress },
  ],
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const skills = [
  {
    group: 'Frontend',
    icon: FaReact,
    items: [
      { name: 'React', level: 94 },
      { name: 'JavaScript', level: 92 },
      { name: 'Tailwind CSS', level: 95 },
      
    ],
  },
  {
    group: 'Backend',
    icon: FiCpu,
    items: [
      { name: 'Node.js', level: 84 },
      { name: 'Express', level: 82 },
      { name: 'REST APIs', level: 88 },
      { name: 'Authentication', level: 80 },
    ],
  },
  {
    group: 'Database',
    icon: FaDatabase,
    items: [
      { name: 'MongoDB', level: 84 },
      { name: 'Firebase', level: 86 },
      { name: 'Supabase', level: 78 },
      { name: 'MySQL', level: 76 },
    ],
  },
  {
    group: 'AI Tools',
    icon: SiOpenai,
    items: [
      { name: 'OpenAI API', level: 88 },
      { name: 'Chatbot Flows', level: 90 },
      { name: 'Prompt Design', level: 86 },
      { name: 'Automation', level: 82 },
    ],
  },
];

export const projects = [
  {
    title: 'Social Hub Platform',
    category: 'React',
    description: 'A social platform for connecting and sharing content with real-time interactions.',
    image: '/projects/social-hub.svg',
    tech: ['React', 'Node.js', 'MongoDB'],
    demo: 'https://social-hub-platform.vercel.app/',
    github: 'https://github.com/tania-tanveer',
  },
  {
    title: 'Perfume E-commerce Website',
    category: 'Full Stack',
    description: 'Modern e-commerce platform for perfume shopping with cart and checkout functionality.',
    image: '/projects/perfume-ecommerce.svg',
    tech: ['React', 'Tailwind CSS', 'Firebase'],
    demo: 'https://perfume-ecommerce-website-developme.vercel.app/',
    github: 'https://github.com/tania-tanveer',
  },
  {
    title: 'Task Management System',
    category: 'React',
    description: 'Productivity application for task organization with authentication and CRUD operations.',
    image: '/projects/task-management.svg',
    tech: ['React', 'Firebase', 'Authentication'],
    demo: 'https://task-management-system-kappa-self.vercel.app/auth/signup',
    github: 'https://github.com/tania-tanveer',
  },
  {
    title: 'Full-Stack LMS Platform',
    category: 'Full Stack',
    description: 'Feature-rich Learning Management System with course management, student enrollment, video lessons, progress tracking, and an admin dashboard.',
    image: '/projects/lms-platform.svg',
    tech: ['React', 'Node.js', 'MongoDB', 'Express'],
    demo: 'https://full-stack-lms-green.vercel.app/',
    github: 'https://github.com/tania-tanveer',
  },
];

export const services = [
  {
    title: 'Web Development',
    icon: FiCode,
    description: 'Responsive websites, landing pages, and full web apps built for speed and clarity.',
  },
  {
    title: 'React Development',
    icon: FaReact,
    description: 'Component-driven React interfaces with clean state, animation, and maintainable structure.',
  },
  {
    title: 'WordPress Development',
    icon: FaWordpress,
    description: 'Custom WordPress themes, business sites, performance tuning, and content workflows.',
  },
  {
    title: 'AI Chatbot Development',
    icon: FiMessageCircle,
    description: 'AI assistants, lead bots, internal automations, and support flows connected to your tools.',
  },
];

export const stackIcons = [FaReact, SiTailwindcss, SiMongodb, SiFirebase, FiLayers, SiOpenai];
