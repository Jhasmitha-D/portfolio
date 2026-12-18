// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Jhasmitha D',
  role: 'Software Developer — AI, Automation and Full Stack',
  summary:
    'Computer Science undergraduate with internship experience in full-stack development and RTL design. Builds end-to-end web apps and AI-enabled tools that handle text, images, audio and video, and automates repetitive workflows. Tech-stack independent, quick to learn, and a confident communicator through debating and MUN leadership.',
  facts: ['B.E. CSE · Rajalakshmi Engineering College · 2028', 'Azure Fundamentals (AZ-900)', 'Debating Union board member'],
  cv: '/Jhasmitha_D_CV.pdf',
  photo: '/your-photo.jpg',
};

export const contact = {
  phone: '+91 9444819140',
  email: 'jhasmitha29@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jhasmitha-d-145705395/',
  github: [
    { label: 'github.com/Jhasmitha-D', url: 'https://github.com/Jhasmitha-D' },
    { label: 'github.com/JhasmithaD', url: 'https://github.com/JhasmithaD' },
  ],
};

export const experience = [
  {
    role: 'RTL Design Intern',
    org: 'Advanced RTL Training, Rajalakshmi Engineering College',
    date: 'Dec 2026',
    points: [
      'Designed a zone-aware overspeed warning system in Verilog, with filters that stop false alarms.',
      'Verified it with a self-checking testbench and cut missed alerts 3× compared with a fixed-limit alert.',
      'Took the design through synthesis to a Sky130 chip layout that passed DRC and LVS checks.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    org: 'ITSS (India) Pvt. Ltd., Chennai',
    date: 'Jun 2026',
    points: [
      'Co-built a recruitment management system with a teammate using React, Spring Boot and PostgreSQL.',
      'Automated candidate emails with templates and secured the APIs with JWT and role-based access.',
    ],
  },
  {
    role: 'Full Stack Developer Intern',
    org: 'Blue Silicon Infotech',
    date: 'Dec 2025',
    points: [
      'Built a candidate-profile module, modelled on a client recruitment platform, with one-toggle view and edit.',
      'Designed the MongoDB schemas and added JWT login with bcrypt password hashing.',
    ],
  },
];

// Shown in the pinned, sideways-scrolling section. Best first.
export const featured = [
  {
    title: 'Multi-modal Explainable RAG',
    blurb:
      'Turns PDFs, Office files, images, audio and video into searchable knowledge using OCR, vision models and Whisper. Switches between local and free cloud LLMs automatically and fact-checks the AI-generated tags.',
    tags: ['Python', 'PostgreSQL + pgvector', 'Groq', 'OpenRouter', 'LM Studio', 'Streamlit'],
    link: 'https://github.com/Jhasmitha-D/RAG',
    badge: 'In progress',
    accent: '#e8682a',
  },
  {
    title: 'OD-Pass',
    blurb:
      'Event attendance app built in Zoho Creator. Students check in by scanning a QR code that changes every few seconds, checked against their GPS location, with admin, event-manager and student roles, attendance appeals, email alerts and analytics.',
    tags: ['Zoho Creator', 'Deluge', 'Workflows', 'Zoho Cliq'],
    video: '/od-pass-demo.mp4',
    accent: '#9b6bd6',
  },
  {
    title: 'CampusNotice',
    blurb:
      'Brings campus notices into one web app with posting, groups, calendar, search and notifications. Role-based access, plus admin pages for user management, broadcasts and an analytics dashboard.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    link: 'https://github.com/JhasmithaD/Design-Rhinking-Notice-Board',
    accent: '#c9ced9',
  },
  {
    title: 'NourishMom',
    blurb:
      'Maternal health app that explains photographed medical reports using Gemini, with pregnancy tracking and SOS alerts in 6 languages. Finalist at the WeHacks inter-college hackathon.',
    tags: ['React Native (Expo)', 'Firebase', 'Gemini'],
    link: 'https://github.com/Jhasmitha-D/NourishMom',
    accent: '#e8682a',
  },
  {
    title: 'Recruitment Management System',
    blurb:
      'Built during the ITSS internship with a teammate. Recruiter dashboard with a view/edit toggle, candidate drawer, source management, analytics charts and template-based candidate emails.',
    tags: ['React', 'Spring Boot', 'JPA', 'PostgreSQL', 'JWT'],
    accent: '#9b6bd6',
  },
];

export const moreProjects = [
  {
    group: 'Full Stack',
    items: [
      {
        title: 'Internship Application Portal',
        blurb: 'A Glassdoor-style portal where students browse and apply for internships and startups post roles and track applicants on a dashboard.',
        tags: ['React', 'TypeScript', 'Tailwind CSS'],
        link: 'https://github.com/Jhasmitha-D/FullStack_1',
      },
      {
        title: 'Profile Manager',
        blurb: 'Applicant profile app with a one-toggle view/edit page, nested MongoDB schemas and JWT login.',
        tags: ['MongoDB', 'Express', 'React', 'Node.js'],
        link: 'https://github.com/Jhasmitha-D/Profile-Manager',
      },
      {
        title: 'Notes Sharing System',
        blurb: 'Web app for uploading, sharing and viewing study notes, backed by Supabase.',
        tags: ['JavaScript', 'Vite', 'Supabase'],
        link: 'https://github.com/Jhasmitha-D/notes-sharing-system',
      },
    ],
  },
  {
    group: 'AI and Machine Learning',
    items: [
      {
        title: 'Dialogue Text Summariser',
        blurb: 'Fine-tuned PEGASUS on the SAMSum dialogue dataset and evaluated the summaries with ROUGE.',
        tags: ['PyTorch', 'Hugging Face', 'NLP'],
        link: 'https://github.com/JhasmithaD/text-summarizer',
      },
      {
        title: 'Radar Signal Classification',
        blurb: 'Random Forest classifier on FFT features, reaching 90% accuracy on 17,000+ signals.',
        tags: ['Python', 'FFT', 'Random Forest'],
        link: 'https://github.com/JhasmithaD/Drone_Classification',
      },
      {
        title: 'LOGIClean',
        blurb: 'Cleaning-robot simulation built on classical AI: A* search, frontier exploration, rule-based reasoning and room scheduling.',
        tags: ['Python', 'Pygame', 'Classical AI'],
        link: 'https://github.com/JhasmithaD/FOAI-Final-Project',
      },
      {
        title: 'Art Generation GAN',
        blurb: 'Deep convolutional GAN trained on 8,600+ artworks to generate new 64×64 images.',
        tags: ['PyTorch', 'GAN', 'Computer Vision'],
        link: 'https://github.com/JhasmithaD/generative-model-for-art',
      },
      {
        title: 'Fashion VAE Generator',
        blurb: 'Variational autoencoder that compresses and generates Fashion-MNIST images, with a 2D latent-space map.',
        tags: ['TensorFlow', 'CNN', 'VAE'],
        link: 'https://github.com/JhasmithaD/autoencoder',
      },
    ],
  },
  {
    group: 'Hardware and RTL',
    items: [
      {
        title: 'Overspeed Warning System',
        blurb: 'Zone-aware three-stage speed alert in Verilog, verified with a self-checking testbench and taken to a Sky130 layout.',
        tags: ['Verilog', 'VCS', 'Yosys', 'Tiny Tapeout'],
        link: 'https://github.com/JhasmithaD/Automobile_Speed_Monitor',
      },
      {
        title: 'Clock Multiplier',
        blurb: 'Behavioural model of a PLL that turns a 10 MHz board clock into 2×, 4× or 8× clocks, with a lock signal driven by a state machine. Team of three.',
        tags: ['SystemVerilog', 'Icarus Verilog', 'GTKWave'],
      },
      {
        title: 'ShieldLink',
        blurb: 'Smart safety gear for welding trainees: an ESP32-S3 vest unit with motion sensing, SOS alerts and an instructor dashboard that works offline. SIH 2026 idea, selected at college level.',
        tags: ['ESP32-S3', 'ESP-NOW', 'FastAPI'],
      },
    ],
  },
];

export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'C', 'Verilog'] },
  { group: 'Full Stack', items: ['React.js', 'React Native', 'Spring Boot', 'JPA / Hibernate', 'Node.js', 'Express', 'REST APIs', 'JWT', 'Tailwind CSS'] },
  { group: 'Databases', items: ['PostgreSQL', 'pgvector', 'MongoDB', 'Firebase', 'Supabase'] },
  { group: 'AI / ML', items: ['Multi-modal LLMs', 'RAG', 'Embeddings', 'Hugging Face Transformers', 'Fine-tuning', 'PyTorch', 'NLP', 'Computer Vision', 'OCR', 'Whisper'] },
  { group: 'Data', items: ['Tableau', 'Data pre-processing', 'Data cleaning', 'Feature extraction', 'Streamlit'] },
  { group: 'Low-code and Cloud', items: ['Zoho Creator', 'Microsoft Azure', 'Azure DevOps', 'Git', 'GitHub Actions', 'Postman', 'Vercel'] },
  { group: 'Hardware', items: ['RTL design', 'FSMs', 'Testbenches', 'Synopsys VCS', 'Yosys', 'Sky130'] },
];

export const achievements = [
  'Microsoft Certified: Azure Fundamentals (AZ-900), with AI-200 in progress.',
  'Hackathon finalist at WeHacks (built NourishMom) and at VIT (lung disease detection device).',
  'Smart India Hackathon: selected at college level for 2026 and reached internal round 2 in 2025.',
  'Completed a 2-day AI workshop at IIT Madras.',
  'Board Member, Debating Union, REC: organised multiple events, including a 2-day inter-college MUN.',
];
