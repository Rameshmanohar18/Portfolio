export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend Development',
    filterKey: 'Frontend',
    level: 'Core',
    accent: 'green',
    summary:
      'Production SPA architecture, state management, performance optimization, and responsive UI engineering.',
    skills: [
      {
        name: 'React.js',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Personal Projects',
        whatBuilt:
          'Built production single-page apps and improved average page load time by 35% through lazy loading, memoization, and code splitting.',
        projects: ['SkillTrack – Developer OS', 'Time Tracker', 'House of Plinko', 'WOR-NFT', 'Live Scores', 'Habit Tracking App', 'Portfolio'],
      },
      {
        name: 'JavaScript (ES6+)',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Async/await data pipelines, modular utilities, custom hooks, and clean client-server state orchestration.',
        projects: ['House of Plinko', 'WOR-NFT', 'Live Scores', 'Habit Tracking App'],
      },
      {
        name: 'TypeScript',
        level: 'Core',
        whereUsed: 'Deerak Solutions · SkillTrack',
        whatBuilt:
          'Typed enterprise ERP modules, strict API response contracts, and full-stack TypeScript architecture across React 19 & Express 5.',
        projects: ['SkillTrack – Developer OS', 'Time Tracker', 'Enterprise ERP Modules'],
      },
      {
        name: 'Redux Toolkit',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Centralized global store slices for complex async API flows, auth state, and real-time UI updates.',
        projects: ['House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'HTML5',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Semantic, accessible markup, ARIA landmarks, and SEO-friendly page structures.',
        projects: ['Portfolio', 'Live Scores'],
      },
      {
        name: 'CSS3',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Personal Projects',
        whatBuilt:
          'Custom design token systems, glassmorphic cards, CSS Grid/Flexbox layouts, and smooth animations.',
        projects: ['Portfolio', 'Habit Tracking App'],
      },
      {
        name: 'Tailwind CSS',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Rapid responsive UI composition with consistent utility spacing, dark/light theming, and mobile-first grids.',
        projects: ['WOR-NFT', 'Live Scores'],
      },
      {
        name: 'Material UI',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Data tables, modals, form controls, and dashboard themes for admin panels.',
        projects: ['House of Plinko'],
      },
      {
        name: 'Angular',
        level: 'Working Knowledge',
        whereUsed: 'Deerak Solutions',
        whatBuilt:
          'Modular enterprise ERP components covering HR, inventory, purchase, sales, order management, and reporting.',
        projects: ['Enterprise ERP Modules'],
      },
      {
        name: 'RxJS',
        level: 'Working Knowledge',
        whereUsed: 'Deerak Solutions',
        whatBuilt:
          'Reactive HTTP streams, operator pipelines, and route/form state handling in Angular ERP screens.',
        projects: ['Enterprise ERP Modules'],
      },
      {
        name: 'Angular Material',
        level: 'Working Knowledge',
        whereUsed: 'Deerak Solutions',
        whatBuilt:
          'Enterprise data grids, dialogs, and validated reactive forms across ERP workflows.',
        projects: ['Enterprise ERP Modules'],
      },
    ],
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend Development',
    filterKey: 'Backend',
    level: 'Core',
    accent: 'blue',
    summary:
      'Scalable Node.js/Express REST APIs, real-time Socket.IO event engines, and resilient middleware architecture.',
    skills: [
      {
        name: 'Node.js',
        level: 'Core',
        whereUsed: 'Osiz Technologies · SkillTrack',
        whatBuilt:
          'Built scalable backend services powering SkillTrack Developer OS (25 modular domain APIs), NFT marketplaces, real-time crypto gaming, and live sports APIs.',
        projects: ['SkillTrack – Developer OS', 'Time Tracker', 'House of Plinko', 'WOR-NFT', 'Live Scores'],
      },
      {
        name: 'Express.js',
        level: 'Core',
        whereUsed: 'Osiz Technologies · SkillTrack',
        whatBuilt:
          'Designed 5-tier layered REST API routes (Routes → Controllers → Services → Repositories → Models), JWT/RBAC middleware chains, and admin endpoints.',
        projects: ['SkillTrack – Developer OS', 'Time Tracker', 'House of Plinko', 'WOR-NFT', 'Live Scores'],
      },
      {
        name: 'REST APIs',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Designed and integrated end-to-end RESTful endpoints with structured status codes, pagination, and validation.',
        projects: ['House of Plinko', 'WOR-NFT', 'Live Scores'],
      },
      {
        name: 'Middleware',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Custom auth verification, RBAC role guards, request validation, and logging middleware in Express.',
        projects: ['House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'Socket.IO',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Time Tracker',
        whatBuilt:
          'Low-latency bidirectional WebSocket rooms for real-time tracker sync, user presence, live Plinko gameplay, and betting updates.',
        projects: ['Time Tracker', 'House of Plinko'],
      },
      {
        name: 'Third-party API Integration',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Integrated RapidAPI live sports feeds across 9 sports, Web3/MetaMask providers, and external ERP services.',
        projects: ['Live Scores', 'WOR-NFT'],
      },
      {
        name: 'Centralized Error Handling',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Unified Express error middleware and frontend error boundaries for predictable, debuggable API failures.',
        projects: ['House of Plinko', 'WOR-NFT'],
      },
    ],
  },
  {
    id: 'database',
    number: '03',
    title: 'Database & Data Management',
    filterKey: 'Database',
    level: 'Core',
    accent: 'green',
    summary:
      'Schema modeling, high-throughput MongoDB queries, indexing, and aggregation pipelines for faster APIs.',
    skills: [
      {
        name: 'MongoDB',
        level: 'Core',
        whereUsed: 'Osiz Technologies · SkillTrack',
        whatBuilt:
          'Modeled collections and aggregation pipelines for SkillTrack analytics/heatmaps, NFT listings, transaction histories, gaming bets, and user profiles.',
        projects: ['SkillTrack – Developer OS', 'Time Tracker', 'House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'Mongoose',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Schema validation, population, lean queries, and reusable model hooks across MERN services.',
        projects: ['House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'Aggregation Pipelines',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Built multi-stage $match/$group/$lookup pipelines that contributed to a 25% reduction in API response time.',
        projects: ['House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'Indexing',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Applied compound and single-field indexes on high-traffic lookups to eliminate full collection scans.',
        projects: ['House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'Query Optimization',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Cut API latency by 25% using projection narrowing, lean reads, and indexed filtering.',
        projects: ['House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'MySQL',
        level: 'Working Knowledge',
        whereUsed: 'Academic & Relational Modeling',
        whatBuilt:
          'Relational schema design, normalized joins, and structured SQL queries.',
        projects: [],
      },
    ],
  },
  {
    id: 'security',
    number: '04',
    title: 'Authentication & Security',
    filterKey: 'Security',
    level: 'Core',
    accent: 'blue',
    summary:
      'Role-based access control, token authentication, route protection, and static security scanning.',
    skills: [
      {
        name: 'JWT Authentication',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions · SkillTrack',
        whatBuilt:
          'Stateless access/refresh token flows with HTTP-only cookies, HTTP interceptors, and protected API verification.',
        projects: ['SkillTrack – Developer OS', 'Time Tracker', 'House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'Authorization',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Resource-level ownership checks and permission enforcement across user and admin endpoints.',
        projects: ['House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'RBAC',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions · SkillTrack',
        whatBuilt:
          'Role-Based Access Control separating admin dashboards and ERP management panels from standard user routes.',
        projects: ['SkillTrack – Developer OS', 'House of Plinko', 'Enterprise ERP Modules'],
      },
      {
        name: 'Protected Routes',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Frontend route guards and Angular HTTP interceptors preventing unauthorized navigation or API calls.',
        projects: ['House of Plinko', 'Enterprise ERP Modules'],
      },
      {
        name: 'Password Hashing',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Salted cryptographic password hashing and credential validation in Node.js auth pipelines.',
        projects: ['House of Plinko'],
      },
      {
        name: 'Input Validation',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Validated reactive forms and server-side payload sanitization to reject malformed or unsafe inputs.',
        projects: ['House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'SonarQube',
        level: 'Working Knowledge',
        whereUsed: 'Engineering Quality & Security Gates',
        whatBuilt:
          'Static code analysis to detect security hotspots, OWASP risks, bugs, and maintainability code smells before merge.',
        projects: ['Enterprise ERP Modules'],
      },
    ],
  },
  {
    id: 'tools',
    number: '05',
    title: 'Tools & Development',
    filterKey: 'Tools',
    level: 'Working Knowledge',
    accent: 'green',
    summary:
      'Version control, API verification, containerization, cloud deployment, and sprint collaboration tools.',
    skills: [
      {
        name: 'Git',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions · Personal',
        whatBuilt:
          'Feature branching, clean commit history, conflict resolution, and Agile sprint releases.',
        projects: ['Habit Tracking App', 'Portfolio'],
      },
      {
        name: 'GitHub',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Personal Projects',
        whatBuilt:
          'Pull requests, peer code reviews, repository management, and Vercel deployment triggers.',
        projects: ['Habit Tracking App', 'Portfolio'],
      },
      {
        name: 'Postman',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Organized REST collections with environment variables and Bearer token automation for endpoint testing.',
        projects: ['House of Plinko', 'WOR-NFT', 'Live Scores'],
      },
      {
        name: 'VS Code',
        level: 'Core',
        whereUsed: 'Daily Development Environment',
        whatBuilt:
          'Configured ESLint, Prettier, GitLens, and debugging launch profiles across React and Node workspaces.',
        projects: ['Portfolio', 'Habit Tracking App'],
      },
      {
        name: 'npm',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Dependency management, script automation, and production bundle builds.',
        projects: ['Portfolio', 'Habit Tracking App'],
      },
      {
        name: 'Docker',
        level: 'Working Knowledge',
        whereUsed: 'Containerized Dev & DevSecOps Workflows',
        whatBuilt:
          'Containerizing React/Node.js apps and MongoDB services with Dockerfiles, Docker Compose, and Trivy image vulnerability scanning in CI/CD.',
        projects: ['SkillTrack – Developer OS'],
      },
      {
        name: 'AWS',
        level: 'Working Knowledge',
        whereUsed: 'Cloud Hosting & Static Asset Delivery',
        whatBuilt:
          'Deploying full-stack workloads and React static builds using EC2, S3, and IAM access policies.',
        projects: [],
      },
      {
        name: 'Jira',
        level: 'Working Knowledge',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Sprint ticket estimation, bug triage, and Agile delivery tracking with product and senior dev teams.',
        projects: ['House of Plinko'],
      },
    ],
  },
  {
    id: 'practices',
    number: '06',
    title: 'Engineering Practices',
    filterKey: 'Practices',
    level: 'Working Knowledge',
    accent: 'blue',
    summary:
      'Production habits that keep codebases fast, maintainable, collaborative, and reliable in interviews and teams.',
    skills: [
      {
        name: 'Performance Optimization',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Delivered 35% faster React page loads (lazy loading, memoization, code splitting) and 25% faster MongoDB APIs.',
        projects: ['House of Plinko', 'WOR-NFT'],
      },
      {
        name: 'API Design',
        level: 'Core',
        whereUsed: 'Osiz Technologies',
        whatBuilt:
          'Consistent REST resource naming, middleware separation, and clean error contracts.',
        projects: ['House of Plinko', 'WOR-NFT', 'Live Scores'],
      },
      {
        name: 'Responsive Design',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Personal Projects',
        whatBuilt:
          'Mobile-first CSS Grid/Flexbox layouts tested across desktop, tablet, and smartphone viewports.',
        projects: ['Portfolio', 'Habit Tracking App', 'Live Scores'],
      },
      {
        name: 'Code Reusability',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Modular UI components, custom React hooks, and shared Express middlewares that accelerated feature delivery.',
        projects: ['Habit Tracking App', 'Portfolio'],
      },
      {
        name: 'Debugging',
        level: 'Core',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Root-cause tracing across browser DevTools, network payloads, and Node.js server logs.',
        projects: ['House of Plinko', 'Live Scores'],
      },
      {
        name: 'Agile / Scrum',
        level: 'Working Knowledge',
        whereUsed: 'Osiz Technologies · Deerak Solutions',
        whatBuilt:
          'Delivered sprint commitments with daily standups, peer code reviews, and iterative issue resolution.',
        projects: ['House of Plinko'],
      },
      {
        name: 'Unit Testing (Vitest)',
        level: 'Working Knowledge',
        whereUsed: 'Frontend & Utility Verification',
        whatBuilt:
          'Component and utility unit tests alongside ESLint and Prettier automated formatting checks.',
        projects: [],
      },
    ],
  },
];

export const SKILL_FILTERS = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Security',
  'Tools',
  'Practices',
];
