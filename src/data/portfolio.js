export const personal = {
  name: 'Bademala Nikhil',
  firstName: 'Bademala',
  lastName: 'Nikhil',
  title: 'Associate Software Engineer',
  subtitle: 'Frontend Developer · Java Full Stack · Spring Boot',
  email: 'nikhilnani245@gmail.com',
  phone: '+91-9010138249',
  location: 'Palamaner, Andhra Pradesh, India',
  company: 'Stackly',
  bio: [
    'Certified Java Full Stack Developer and B.Tech ECE graduate with a deep passion for crafting elegant, performant web applications.',
    'Currently building frontend experiences at Stackly, combining strong Java backend skills with modern UI development to deliver end-to-end solutions.',
  ],
  available: true,
}

export const experience = [
  {
    id: 1,
    role: 'Associate Software Engineer',
    company: 'Stackly',
    type: 'Full-time',
    period: 'Oct 2025 — Present',
    duration: 'Current',
    color: 'from-violet-500 to-purple-600',
    achievements: [
      'Developing and maintaining pixel-perfect, responsive frontend features using HTML5, CSS3, and JavaScript.',
      'Integrating REST APIs with the UI layer to deliver seamless full-stack product features.',
      'Contributing to code reviews, optimizing rendering performance, and improving overall UX.',
      'Onboarded rapidly and began shipping production-ready features within the first sprint.',
    ],
  },
  {
    id: 2,
    role: 'Project Coordinator',
    company: 'Healthcare Department',
    type: 'Full-time',
    period: 'Jan 2025 — Dec 2025',
    duration: '12 months',
    color: 'from-purple-500 to-indigo-600',
    achievements: [
      'Coordinated execution of healthcare projects, ensuring timely completion and compliance with departmental goals.',
      'Assisted in planning, tracking, and documentation of project tasks, milestones, and deliverables.',
      'Bridged communication between stakeholders and technical teams, reducing project delays by maintaining structured documentation.',
    ],
  },
]

export const skills = [
  {
    category: 'Core Languages',
    icon: '⚡',
    level: 88,
    items: ['Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    level: 85,
    items: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'XML'],
  },
  {
    category: 'Backend & Frameworks',
    icon: '🔧',
    level: 82,
    items: ['Spring Boot', 'Spring MVC', 'Hibernate', 'JDBC', 'Servlets', 'JSP', 'Microservices', 'REST API'],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    level: 78,
    items: ['MySQL', 'Oracle', 'SQL Server', 'Spring Data JPA'],
  },
  {
    category: 'Java Concepts',
    icon: '☕',
    level: 90,
    items: ['OOPs', 'Multithreading', 'Collections', 'Exception Handling', 'Java 8'],
  },
  {
    category: 'Tools & DevOps',
    icon: '🛠️',
    level: 75,
    items: ['Git & GitHub', 'Eclipse IDE', 'VS Code', 'Data Analytics'],
  },
]

export const projects = [
  {
    id: 1,
    name: 'Speech Recognition Feature Extraction',
    icon: '🎤',
    description: 'Implemented feature extraction techniques in speaker-independent ASR systems. Analyzed temporal and spectral characteristics of speech signals to enhance model robustness and minimize speaker variation.',
    tech: ['Python', 'Signal Processing', 'Machine Learning', 'ASR'],
    color: 'from-violet-600/20 to-purple-600/10',
    accent: '#a855f7',
    year: '2023',
    type: 'Academic',
  },
  {
    id: 2,
    name: 'Python Virtual Assistant',
    icon: '🤖',
    description: 'Built a full-featured voice-activated Virtual Assistant performing reminders, notes, calculations, and web searches. Used NLP and OOP principles with modular architecture for easy extensibility.',
    tech: ['Python', 'NLP', 'Voice UI', 'APIs', 'OOP'],
    color: 'from-purple-600/20 to-indigo-600/10',
    accent: '#7c3aed',
    year: '2023',
    type: 'Personal',
  },
  {
    id: 3,
    name: 'Spring Boot Microservices API',
    icon: '🌐',
    description: 'Designed RESTful APIs with Spring Boot, integrating Spring Data JPA and MySQL for persistent data storage. Architected scalable microservice patterns with secure endpoints.',
    tech: ['Spring Boot', 'REST API', 'MySQL', 'JPA', 'Microservices'],
    color: 'from-fuchsia-600/20 to-violet-600/10',
    accent: '#c084fc',
    year: '2024',
    type: 'Professional',
  },
  {
    id: 4,
    name: 'Google Data Analytics Capstone',
    icon: '📊',
    description: 'Applied data analytics methods covering data cleaning, visualization, and business insight extraction. Delivered actionable recommendations from complex datasets.',
    tech: ['Data Analytics', 'SQL', 'Python', 'Visualization', 'BigQuery'],
    color: 'from-indigo-600/20 to-purple-600/10',
    accent: '#818cf8',
    year: '2024',
    type: 'Certification',
  },
]

export const education = [
  {
    degree: 'B.Tech — Electronics & Communication Engineering',
    college: 'Mother Theresa Institute of Engineering and Technology',
    location: 'Palamaner',
    year: '2019 — 2023',
    grade: '70%',
    icon: '🎓',
  },
  {
    degree: 'Intermediate (XII)',
    college: 'Sree Sai Chaitanya Junior College',
    location: 'Palamaner',
    year: '2017 — 2019',
    grade: '80%',
    icon: '📚',
  },
  {
    degree: 'SSC (X)',
    college: 'Elena Bettini English Medium High School',
    location: 'Palamaner',
    year: '2017',
    grade: '78%',
    icon: '🏫',
  },
]

export const certifications = [
  {
    name: 'Java Full Stack Development',
    issuer: 'Professional Certification',
    icon: '☕',
    color: 'from-orange-500/20 to-amber-500/10',
  },
  {
    name: 'Google Data Analytics',
    issuer: 'Coursera — Google',
    icon: '📊',
    color: 'from-blue-500/20 to-cyan-500/10',
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]
