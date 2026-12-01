export const RESUME_PDF_URL = '/Ramesh_M_MERN_Stack_Dev_2YOE.pdf';
export const RESUME_PDF_FILENAME = 'Ramesh_M_MERN_Stack_Dev_2YOE.pdf';
export const RESUME_TXT_FILENAME = 'Ramesh_M_Resume.txt';

export const RESUME_DATA = {
  name: 'RAMESH M',
  title: 'MERN Stack Developer | React.js Developer',
  phone: '+91 7010251221',
  location: 'Chennai, Tamil Nadu',
  email: 'rameshmanohar2001m@gmail.com',
  linkedin: 'https://linkedin.com/in/ramesh-m-758a111aa',
  linkedinDisplay: 'linkedin.com/in/ramesh-m-758a111aa',
  summary:
    'MERN Stack and React.js Developer with 2+ years of experience building scalable web applications with React.js, Node.js, Express.js, and MongoDB. Reduced API response time by 25% through MongoDB indexing and aggregation pipelines, and improved page load time by 35% through React.js performance optimization. Built real-time and Web3 applications using Socket.IO, Web3.js, and MetaMask, with JWT authentication and RBAC, delivered in Agile/Scrum teams.',
  education: [
    {
      degree: 'Master of Computer Applications',
      school: 'KLN College Of Engineering',
      cgpa: '7.8',
      period: '2021 - 2023',
    },
    {
      degree: 'Bachelor of Computer Applications',
      school: 'Thiagarajar Arts and Science College',
      cgpa: '8.59',
      period: '2018 - 2021',
    },
  ],
  skills: [
    {
      label: 'Frontend',
      items: 'React.js (ReactJS), Redux Toolkit, JavaScript (ES6+), TypeScript, HTML5, CSS3, Tailwind CSS, Material UI',
    },
    {
      label: 'Backend',
      items: 'Node.js, Express.js, REST API Design & Integration, Socket.IO, Middleware, Centralized Error Handling',
    },
    {
      label: 'Database',
      items: 'MongoDB (Indexing, Aggregation Pipelines, Query Optimization), MySQL',
    },
    {
      label: 'Auth/Security',
      items: 'JWT Authentication, Authorization, RBAC, Route Guards',
    },
    {
      label: 'Web3',
      items: 'Web3.js, MetaMask, Smart Contract Integration',
    },
    {
      label: 'Tools',
      items: 'Git, GitHub, Postman, Jira, VS Code, Agile/Scrum',
    },
    {
      label: 'Testing/Build',
      items: 'Vitest, Webpack, ESLint, Prettier, Unit Testing',
    },
  ],
  experience: [
    {
      role: 'Software Developer',
      company: 'Deerak Solutions',
      location: 'Chennai, India',
      period: 'Aug 2026 - Oct 2026',
      bullets: [
        'Built scalable enterprise ERP web applications with TypeScript and reusable, modular component architecture using Angular, RxJS, and Angular Material.',
        'Integrated REST APIs with JWT authentication, RBAC, route guards, interceptors, and validated reactive forms.',
        'Contributed to HR, inventory, purchase, sales, order management, dashboard, and reporting modules, with a focus on performance and maintainability.',
      ],
    },
    {
      role: 'Programmer',
      company: 'Osiz Technologies Private Limited',
      location: 'Madurai, India',
      period: 'Jul 2023 - May 2025',
      bullets: [
        'Developed full-stack MERN features, building Node.js/Express.js REST APIs with JWT authentication, RBAC middleware, and centralized error handling.',
        'Reduced API response time by 25% through MongoDB indexing, query optimization, and aggregation pipelines.',
        'Improved average page load time by 35% in React.js through performance optimization: lazy loading, memoization, and code splitting.',
        'Integrated RESTful APIs and third-party services into the React.js frontend, managing complex data flows with consistent error handling.',
        'Delivered features in Agile/Scrum sprints, collaborating with senior developers on code reviews and issue resolution.',
      ],
    },
  ],
  projects: [
    {
      name: 'WOR-NFT',
      stack: 'MongoDB, React.js, Node.js, Express.js, Web3.js, MetaMask',
      bullets: [
        'Developed a scalable NFT marketplace using the MERN stack, Web3.js, and MetaMask authentication with smart contract integration and real-time blockchain transactions.',
        'Built marketplace functionality for buying, selling, and trading NFTs using cryptocurrency, supporting auctions, fixed-price listings, and multiple bidding mechanisms.',
        'Implemented user profiles with owned NFT displays, transaction history, buying/selling history, and activity tracking.',
      ],
    },
    {
      name: 'House of Plinko',
      stack: 'MERN Stack, Socket.IO',
      bullets: [
        'Developed a real-time crypto gaming application using MERN and Socket.IO, supporting low-latency live updates and multi-chain payment integration.',
        'Built Plinko gaming functionality supporting cryptocurrency deposits, coin selection, betting amounts, gameplay, and wallet withdrawals.',
        'Developed an admin panel for managing betting amounts, fee percentages, and betting plans.',
      ],
    },
    {
      name: 'Live Scores',
      stack: 'React.js, Node.js, RapidAPI',
      bullets: [
        'Developed a real-time sports application using React.js and Node.js, integrating RapidAPI for live scores, schedules, commentary, and personalized player/team tracking.',
        'Built live, scheduled, and completed match views across 9 sports, including soccer, tennis, volleyball, badminton, golf, and basketball.',
        'Implemented favorite team/player tracking, commentary, news sections, and live game streaming features.',
      ],
    },
  ],
  certifications: [
    {
      name: 'IBM Developer Skills Certificate | MERN Full Stack Development',
      period: 'Sep 2025 - Apr 2026',
    },
  ],
};

export function formatResumePlainText() {
  const { name, title, phone, location, email, linkedinDisplay, summary, education, skills, experience, projects, certifications } = RESUME_DATA;
  const lines = [
    name,
    title,
    `${phone} | ${location}`,
    `${email} | ${linkedinDisplay}`,
    '',
    'SUMMARY',
    summary,
    '',
    'EDUCATION',
    ...education.map((e) => `${e.degree}, ${e.school}, CGPA: ${e.cgpa} (${e.period})`),
    '',
    'SKILLS',
    ...skills.map((s) => `${s.label}: ${s.items}`),
    '',
    'EXPERIENCE',
    ...experience.flatMap((exp) => [
      `${exp.role} — ${exp.company} (${exp.location}) | ${exp.period}`,
      ...exp.bullets.map((b) => `  - ${b}`),
    ]),
    '',
    'PROJECTS',
    ...projects.flatMap((proj) => [
      `${proj.name} (${proj.stack})`,
      ...proj.bullets.map((b) => `  - ${b}`),
    ]),
    '',
    'CERTIFICATIONS',
    ...certifications.map((c) => `- ${c.name} (${c.period})`),
  ];
  return lines.join('\n');
}
