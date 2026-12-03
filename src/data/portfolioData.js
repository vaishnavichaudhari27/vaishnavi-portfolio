export const PERSONAL_INFO = {
  name: 'Vaishnavi Chaudhari',
  initials: 'VC',
  title: 'Full Stack Developer',
  roles: [
    'Full Stack Developer',
    'MERN Stack Developer',
    'React.js & Node.js Builder',
  ],
  tagline:
    'I build responsive, scalable and user-friendly web applications using modern web technologies.',
  location: 'Pune, Maharashtra, India',
  phone: '+91 99754 13432',
  phoneHref: 'tel:+919975413432',
  email: 'chaudharivaishnavi882@gmail.com',
  emailHref: 'mailto:chaudharivaishnavi882@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vaishnavi-chaudhari-7a1831410',
  github: 'https://github.com/vaishnavichaudhari27',
  profileImage: '/images/profile.jpg',
  resumePath: '/Vaishnavi-Chaudhari-Resume.pdf',
  aboutSummary:
    'Full Stack Developer skilled in React.js, Node.js, Express.js, and MongoDB, with hands-on experience in website development, live website maintenance, and hosting management. Currently pursuing MCA with a strong interest in building responsive and scalable web applications.',
};

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    title: 'Frontend',
    accent: 'from-purple-500 to-violet-400',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React.js',
      'Bootstrap 5',
      'Tailwind CSS',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    accent: 'from-sky-400 to-blue-500',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'from-emerald-400 to-teal-500',
    items: ['MongoDB', 'Mongoose'],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    accent: 'from-fuchsia-500 to-purple-500',
    items: ['Git', 'GitHub', 'VS Code', 'Vite', 'Jira'],
  },
  {
    id: 'core',
    title: 'Core Skills',
    accent: 'from-indigo-400 to-sky-400',
    items: [
      'Problem Solving',
      'Debugging',
      'Team Collaboration',
      'Communication Skills',
      'Time Management',
      'Quick Learner',
    ],
  },
];

export const EXPERIENCES = [
  {
    id: 'ask-digital',
    role: 'Full Stack Developer',
    company: 'ASK Digital Solution, Pune',
    period: 'October 2026 – Present',
    current: true,
    responsibilities: [
      'Develop and update responsive websites using modern web technologies.',
      'Manage website files, hosting, and deployment using Hostinger and GoDaddy.',
      'Work with HTML, CSS, JavaScript, and React.js for website development.',
    ],
  },
  {
    id: 'cravita',
    role: 'MERN Stack Developer Intern',
    company: 'Cravita Technologies India Pvt. Ltd., Shivajinagar, Pune',
    period: 'March 2026 – August 2026',
    current: false,
    responsibilities: [
      'Gained hands-on experience in MERN Stack Full Stack Development.',
      'Independently developed an Employee Management System using MongoDB, Express.js, React.js, and Node.js.',
      'Worked on a client-based Co-working Spaces Listing Platform using React.js.',
    ],
  },
];

export const PROJECTS = [
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    category: 'MERN Full Stack',
    description:
      'Independently developed a full-stack Employee Management System during internship with JWT authentication, protected REST APIs, CRUD operations, MongoDB integration, and dashboard, department, and salary report views.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap 5'],
    image: '/images/projects/employee-management-system.png',
    githubUrl: 'https://github.com/vaishnavichaudhari27/Employee-Management-System',
    liveUrl: null,
  },
  {
    id: 'co-working-platform',
    title: 'Co-Working Spaces Listing Platform',
    category: 'Client Web App',
    description:
      'Developed a multi-city coworking spaces listing platform as a client project during internship, featuring city-wise workspace listings, workspace detail pages, image galleries, seating plans, and validated enquiry forms.',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'React Router', 'Vite'],
    image: '/images/projects/co-working-platform.png',
    githubUrl: 'https://github.com/vaishnavichaudhari27/co-working-project',
    liveUrl: null,
  },
  {
    id: 'ask-digital-solution',
    title: 'ASK Digital Solution – Company Website',
    category: 'Corporate Website',
    description:
      'Developed a multi-page company website for ASK Digital Solution with Home, About, Services, Blog, and Contact pages, reusable components, responsive layouts, interactive animations, and enquiry form validation.',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'React Router', 'Vite'],
    image: '/images/projects/ask-digital-solution.png',
    githubUrl: 'https://github.com/vaishnavichaudhari27/ask-digital-solutions',
    liveUrl: 'https://ask-digital-solutions.vercel.app/',
  },
  {
    id: 'dr-renu',
    title: 'Dr. Renu Pimpale – Surgeon Website',
    category: 'Healthcare Website',
    description:
      'Healthcare website for Dr. Renu Pimpale, Consultant General & Laparoscopic Surgeon in Pune, featuring appointment booking, conditions treated, laparoscopic and anorectal surgery pages, and patient testimonials.',
    technologies: ['Responsive Web Design', 'Healthcare UI', 'Vercel'],
    image: '/images/projects/dr-renu.png',
    githubUrl: 'https://github.com/vaishnavichaudhari27',
    liveUrl: 'https://dr-renu.vercel.app/',
  },
  {
    id: 'dr-manish-vajpeyee',
    title: 'Dr. Manish Bajpayee – Psychiatrist Website',
    category: 'Healthcare Website',
    description:
      'Psychiatric clinic website for Dr. Manish Bajpayee in Pune showcasing mental health services, consultation clinic locations and timings, appointment booking, and direct patient contact options.',
    technologies: ['Responsive Web Design', 'Healthcare UI', 'Vercel'],
    image: '/images/projects/dr-manish-vajpeyee.png',
    githubUrl: 'https://github.com/vaishnavichaudhari27',
    liveUrl: 'https://dr-manish-vajpeyee.vercel.app/',
  },
  {
    id: 'ask-gmb-solution',
    title: 'ASK GMB Solution – Live Website',
    category: 'Live Agency Website',
    description:
      'Live website for ASK GMB Solution presenting Google Business Profile optimization, local SEO, website and app development services, industry pages, process overview, blogs, and consultation scheduling.',
    technologies: ['Responsive Web Design', 'Web Development', 'Live Deployment'],
    image: '/images/projects/ask-gmb-solution.png',
    githubUrl: 'https://github.com/vaishnavichaudhari27',
    liveUrl: 'https://askgmbsolution.com/',
  },
];

export const EDUCATION = [
  {
    id: 'mca',
    degree: 'MCA – Master of Computer Applications',
    institution:
      "W.K.B.S. Mandal's Dr. Suryakanta R. Ajmera MCA College for Women, Dhule",
    university: "SNDT Women's University, Mumbai",
    period: 'August 2026 – Present',
    score: 'Currently Pursuing',
    current: true,
  },
  {
    id: 'bsc',
    degree: 'Bachelor of Science – Computer Science',
    institution: 'North Maharashtra University (NMU), Jalgaon',
    university: null,
    period: '2026',
    score: 'CGPA: 7.26  •  Percentage: 62.03%',
    current: false,
  },
  {
    id: 'hsc',
    degree: 'HSC – Class XII',
    institution: 'Muktagan Junior College, Borkund, Tal. & Dist. Dhule, Maharashtra',
    university: null,
    period: '2022',
    score: 'Percentage: 82.83%',
    current: false,
  },
  {
    id: 'ssc',
    degree: 'SSC – Class X',
    institution:
      'Nutan Madhyamik Kanya Vidyamandir, Borkund, Tal. & Dist. Dhule, Maharashtra',
    university: null,
    period: '2020',
    score: 'Percentage: 88.00%',
    current: false,
  },
];

export const CERTIFICATION = {
  title: 'MERN Full Stack Development Certification',
  issuer: 'Fortune Cloud Technology, PCMC',
  period: 'March 2026 – August 2026',
  highlights: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
};
