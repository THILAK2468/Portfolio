import webIcon from '../assets/web.png';
import mobileIcon from '../assets/mobile.png';
import backendIcon from '../assets/backend.png';
import creatorIcon from '../assets/creator.png';

export const profile = {
  name: 'Chodagiri Thilak',
  firstName: 'Thilak',
  monogram: 'CT',
  headline: 'B.Tech CSE (AI & ML) · AI Systems & Full-Stack Builder',
  heroLines: [
    'I build intelligent Voice AI, LLMs,',
    'and Computer Vision applications',
  ],
  objective:
    'Motivated B.Tech student specializing in Artificial Intelligence and Machine Learning, with strong foundations in programming, problem-solving, data structures, databases, and software development. Looking for opportunities to apply technical and analytical skills to real-world challenges, contribute to innovative projects, and continuously grow through learning and practical experience.',
  email: 'thilaktlkchodagiri@gmail.com',
  phone: '9848189395',
  phoneHref: 'tel:+919848189395',
  linkedin: 'https://www.linkedin.com/in/thilak-chodagiri-5423b4342/',
  github: 'https://github.com/THILAK2468',
  resumeUrl: '/Chodagiri_Thilak_Resume.pdf',
};

export const navLinks = [
  { id: 'about', title: 'About' },
  { id: 'work', title: 'Education' },
  { id: 'skills', title: 'Skills' },
  { id: 'projects', title: 'Projects' },
  { id: 'certifications', title: 'Certifications' },
  { id: 'contact', title: 'Contact' },
];

export const services = [
  {
    title: 'AI & ML Engineer',
    icon: webIcon,
  },
  {
    title: 'Voice & GenAI Builder',
    icon: mobileIcon,
  },
  {
    title: 'Computer Vision',
    icon: creatorIcon,
  },
  {
    title: 'Cloud & Backend APIs',
    icon: backendIcon,
  },
];

export const technologies = [
  { name: 'Python', icon: '/tech/python.svg' },
  { name: 'SQL', icon: '/tech/sql.svg' },
  { name: 'FastAPI', icon: '/tech/fastapi.svg' },
  { name: 'HTML5', icon: '/tech/html.svg' },
  { name: 'CSS3', icon: '/tech/css.svg' },
  { name: 'Machine Learning', icon: '/tech/ml.png' },
  { name: 'Deep Learning', icon: '/tech/dl.svg' },
  { name: 'Computer Vision', icon: '/tech/cv.svg' },
  { name: 'Generative AI', icon: '/tech/genai.svg' },
];

export const skillGroups = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'Generative AI',
      'LLMs',
      'Prompt Engineering',
    ],
  },
  {
    id: 'languages',
    title: 'Languages & Web APIs',
    items: ['Python', 'SQL', 'FastAPI', 'HTML', 'CSS'],
  },
  {
    id: 'soft',
    title: 'Interpersonal & Mindset',
    items: [
      'Communication Skills',
      'Team Collaboration',
      'Adaptability',
      'Quick Learning',
    ],
  },
];

export const timelineItems = [
  {
    title: 'BTech in CSE(AI&ML)',
    subtitle: 'Seshadri Rao Gudlavalleru Engineering College',
    date: '2023 – Present',
    badge: 'GPA: 8.0/10.0',
    icon: '/edu/srgec.png',
    iconBg: '#ffffff',
    points: [
      'Specializing in Artificial Intelligence, Machine Learning, Deep Learning, and Computer Vision.',
      'Built full-stack Generative AI, Voice AI, and assistive vision systems alongside coursework.',
    ],
  },
  {
    title: 'Board of Intermediate Education',
    subtitle: 'Sri Saradha Junior College',
    date: '2021 – 2023',
    badge: '93.4%',
    icon: '/edu/saradha.png',
    iconBg: '#ffffff',
    points: [
      'Completed Higher Secondary education with strong foundations in Mathematics and Sciences (93.4%).',
    ],
  },
  {
    title: 'Board of Secondary Education',
    subtitle: 'Z P High School',
    date: '2021',
    badge: '97.3%',
    icon: '/edu/zphs.png',
    iconBg: '#ffffff',
    points: [
      'Completed Secondary School Certificate with distinction (97.3%).',
    ],
  },
];

export const projects = [
  {
    id: 'vidyamitra',
    name: 'VidyaMitra – Multilingual AI Tutor',
    subtitle: 'Voice-First Multilingual Learning Platform',
    description:
      'Built a multilingual AI tutoring platform integrating Gnani AI speech APIs for voice-based learning and real-time student interaction.',
    highlights: [
      'Real-time Speech-to-Text voice pipeline for interactive learning sessions',
      'Multilingual conversational tutoring powered by FastAPI REST endpoints',
      'Low-latency audio orchestration tailored for accessible student experiences',
    ],
    tags: [
      { name: 'python', color: 'blue-text-gradient' },
      { name: 'fastapi', color: 'green-text-gradient' },
      { name: 'gnani-ai', color: 'pink-text-gradient' },
      { name: 'speech-to-text', color: 'orange-text-gradient' },
    ],
    techStack: ['Python', 'FastAPI', 'Gnani AI APIs', 'Speech-to-Text', 'REST APIs'],
    image: '/images/vidyamitra-thumb.jpg',
    sourceCodeLink: 'https://vidyamitra-wct9.onrender.com',
    linkType: 'live',
    linkLabel: 'Live Demo',
  },
  {
    id: 'edugenie',
    name: 'EduGenie — AI Educational Assistant',
    subtitle: 'Gemini + Local LLM Failover Platform',
    description:
      'Developed a full-stack AI learning platform with Google Gemini + local LLM failover, five REST APIs, and 99% faster model initialization (935s → 5.2s).',
    highlights: [
      'Hybrid inference architecture: Google Gemini API + local Hugging Face / PyTorch LLM failover',
      'Slashed model cold-start initialization time by 99% (from 935s down to 5.2s)',
      'Designed 5 structured FastAPI REST endpoints with a responsive web frontend',
    ],
    tags: [
      { name: 'gemini-api', color: 'blue-text-gradient' },
      { name: 'fastapi', color: 'green-text-gradient' },
      { name: 'pytorch', color: 'pink-text-gradient' },
      { name: 'huggingface', color: 'orange-text-gradient' },
    ],
    techStack: [
      'Python',
      'FastAPI',
      'Google Gemini API',
      'Hugging Face Transformers',
      'PyTorch',
      'REST APIs',
    ],
    image: '/images/edugenie-thumb.jpg',
    sourceCodeLink:
      'https://github.com/THILAK2468/EduGenie-Google-Gemini-Powered-Learning-Assistant',
    linkType: 'github',
    linkLabel: 'GitHub Repo',
  },
  {
    id: 'visionvoice',
    name: 'VisionVoice — Smart Assistance System',
    subtitle: 'AI Smart Glasses for Visually Impaired Users',
    description:
      'Affordable smart-glasses assistive system using dual YOLOv8 object detection, directional guidance, and English/Telugu OCR with real-time gTTS voice feedback.',
    highlights: [
      'Multi-model YOLOv8 pipeline (yolov8n + custom weights) for real-time obstacle & object detection',
      'Directional spatial guidance (left / center / right) with proximity-aware audio announcements',
      'Tesseract OCR (English + Telugu) paired with gTTS and Pygame for instant spoken text reading',
    ],
    tags: [
      { name: 'yolov8', color: 'blue-text-gradient' },
      { name: 'opencv', color: 'green-text-gradient' },
      { name: 'tesseract-ocr', color: 'pink-text-gradient' },
      { name: 'gtts', color: 'orange-text-gradient' },
    ],
    techStack: [
      'Python',
      'YOLOv8',
      'Ultralytics',
      'OpenCV',
      'Tesseract OCR',
      'gTTS',
      'Pygame',
    ],
    image: '/images/visionvoice-thumb.jpg',
    sourceCodeLink:
      'https://github.com/THILAK2468/AI-Powered-Smart-Assistance-System-for-Visually-Impaired-Users',
    linkType: 'github',
    linkLabel: 'GitHub Repo',
  },
  {
    id: 'butterfly-classifier',
    name: 'Butterfly Species Classification',
    subtitle: 'VGG16 Deep Learning Vision Classifier',
    description:
      'Built a VGG16-based deep learning classifier for 75 butterfly species, achieving 71.7% validation accuracy, deployed as a Flask web application.',
    highlights: [
      'Fine-tuned VGG16 convolutional architecture across 75 fine-grained species classes',
      'End-to-end preprocessing, augmentation, and evaluation via OpenCV, NumPy & Matplotlib',
      'Packaged inference pipeline behind a clean Flask web deployment',
    ],
    tags: [
      { name: 'vgg16', color: 'blue-text-gradient' },
      { name: 'tensorflow', color: 'green-text-gradient' },
      { name: 'keras', color: 'pink-text-gradient' },
      { name: 'flask', color: 'orange-text-gradient' },
    ],
    techStack: [
      'Python',
      'TensorFlow',
      'Keras',
      'VGG16',
      'OpenCV',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Flask',
    ],
    image: '/images/butterfly-thumb.jpg',
    sourceCodeLink:
      'https://github.com/THILAK2468/enchanted-wings-marvels-of-butterfly-species',
    linkType: 'github',
    linkLabel: 'GitHub Repo',
  },
];

export const certifications = [
  {
    title: 'Smart Bridge AI & ML Internship',
    issuer: 'SmartBridge',
    date: 'Jul 2025',
    badge: 'Internship',
    gradient: 'blue-text-gradient',
    description:
      'Hands-on industry internship applying Machine Learning and Deep Learning workflows to real-world datasets and model deployment.',
    href: 'https://drive.google.com/file/d/1BIo5o4JBAHVe0o2styVgLfZIjpksiugH/view?usp=drive_link',
  },
  {
    title: 'Deep Learning Foundations for AI and Gen AI',
    issuer: 'Certification Program',
    date: 'May 2026',
    badge: 'AI & Gen AI',
    gradient: 'pink-text-gradient',
    description:
      'Comprehensive foundation in neural network architectures, deep representation learning, and modern Generative AI systems.',
    href: 'https://drive.google.com/file/d/1irUt566N1BGHC6Fm8ioGFM3_PnVoIUkK/view?usp=sharing',
  },
  {
    title: 'SAP Certified - Back-End Developer - ABAP Cloud',
    issuer: 'SAP',
    date: 'Oct 2026',
    badge: 'SAP Certified',
    gradient: 'green-text-gradient',
    description:
      'Verified expertise in ABAP programming, ABAP RESTful Application Programming Model, and Clean Core principles for SAP S/4HANA extensions.',
    href: 'https://drive.google.com/file/d/12a5ckG0s1pq0YrvnuxiW_qeSwfI1_z_S/view?usp=drive_link',
  },
];
