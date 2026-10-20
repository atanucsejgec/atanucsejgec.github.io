/* Shared content for atanu.tech. Edit here, every page updates. */
window.SITE = {
  name: 'Atanu Biswas',
  handle: 'atanucsejgec',
  email: 'atanubiswas7450@gmail.com',
  telegram: 'https://t.me/Atanucse',
  linkedin: 'https://www.linkedin.com/in/atanucsejgec',
  github: 'https://github.com/atanucsejgec',
  organizer: 'https://atanucsejgec.github.io/GitHub_Repository_Organizer/',
  formspreeId: '', // paste a Formspree form id to make the contact form post directly
  nav: [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'about.html', label: 'About', key: 'about' },
    { href: 'skills.html', label: 'Skills', key: 'skills' },
    { href: 'experience.html', label: 'Experience', key: 'experience' },
    { href: 'projects.html', label: 'Projects', key: 'projects' },
    { href: 'repositories.html', label: 'Repositories', key: 'repositories' },
    { href: 'now.html', label: 'Now', key: 'now' },
    { href: 'resume.html', label: 'Resume', key: 'resume' },
    { href: 'contact.html', label: 'Contact', key: 'contact' }
  ],
  location: 'Kolkata, India',
  timezone: 'Asia/Kolkata',
  availability: 'Open to internships now, full-time from 2027'
};

/* Categories mirror GitHub_Repository_Organizer so both tools agree. */
window.PROJECTS = [
  {
    slug: 'netpulse',
    name: 'NetPulse',
    tagline: 'See the cell tower your phone is talking to.',
    summary: 'Network diagnostics for Android: live cell-tower details, signal history, speed analysis and 4G/5G band tuning for Jio, Airtel and Vi users.',
    category: 'Android',
    stack: ['Kotlin', 'Jetpack Compose', 'Telephony API'],
    repo: 'https://github.com/atanucsejgec/NetPluse',
    live: 'https://drive.google.com/file/d/17m_9x7JinKp1uFVeT750XAtcRB0cc3L4/view?usp=sharing',
    liveLabel: 'Download APK',
    featured: true,
    year: 2026
  },
  {
    slug: 'yt-downloader',
    name: 'YouTube Downloader',
    tagline: '4K video and audio, queued and downloaded in the background.',
    summary: 'A Jetpack Compose front end over yt-dlp: playlist selection, smart queue, background downloads with notifications, MP3 and M4A audio modes.',
    category: 'Android',
    stack: ['Kotlin', 'Jetpack Compose', 'yt-dlp', 'WorkManager'],
    repo: 'https://github.com/atanucsejgec/Youtube_Video_Downloader_Best_Quality',
    live: 'https://drive.google.com/file/d/13HQLQyJaN9MdxW8BPM3dLOZNOvq-98J3/view?usp=drive_link',
    liveLabel: 'Download APK',
    featured: true,
    year: 2026
  },
  {
    slug: 'voicestock',
    name: 'VoiceStock',
    tagline: 'Speak a product, get a structured inventory row.',
    summary: 'Voice-driven product entry. Speech is turned into structured product data with the NVIDIA NIM API, stored in Room and synced to a Supabase table. MVVM, Hilt, Retrofit, StateFlow.',
    category: 'Android',
    stack: ['Kotlin', 'Compose', 'Room', 'Supabase', 'NVIDIA NIM'],
    repo: 'https://github.com/atanucsejgec/Voice-_To_Text_Ai_App',
    featured: true,
    year: 2026
  },
  {
    slug: 'repo-organizer',
    name: 'GitHub Repository Organizer',
    tagline: 'Your GitHub as a file manager.',
    summary: 'Fetches any user\'s repositories and files them into language folders with a VS Code-style tree explorer, instant search, PAT support for private repos and live stats. Pure HTML, CSS and JavaScript.',
    category: 'Web',
    stack: ['JavaScript', 'GitHub REST API', 'Hash router'],
    repo: 'https://github.com/atanucsejgec/GitHub_Repository_Organizer',
    live: 'https://atanucsejgec.github.io/GitHub_Repository_Organizer/',
    liveLabel: 'Open the app',
    page: 'repositories.html',
    featured: true,
    year: 2026
  },
  {
    slug: 'telegram-drive',
    name: 'Telegram Drive',
    tagline: 'Unlimited cloud storage, with Telegram as the backend.',
    summary: 'A Drive-style web app that talks to Telegram data centres directly over MTProto WebSockets through GramJS. Folders, search, uploads and session data stay in the browser. No third-party server.',
    category: 'Web',
    stack: ['JavaScript', 'GramJS', 'Vite', 'MTProto'],
    repo: 'https://github.com/atanucsejgec/Telegram.com',
    live: 'https://atanucsejgec.github.io/Telegram.com/',
    liveLabel: 'Open the app',
    featured: true,
    year: 2026
  },
  {
    slug: 'local-share',
    name: 'Local Share',
    tagline: 'Turn a phone into a wireless file server.',
    summary: 'An Android app that serves your files to any browser on the same network. Browse, stream and transfer without cables. NanoHTTPD engine with a Compose control panel.',
    category: 'Android',
    stack: ['Kotlin', 'NanoHTTPD', 'Jetpack Compose'],
    repo: 'https://github.com/atanucsejgec/File_Server',
    live: 'https://drive.google.com/file/d/1Pcy3T98kIuYMelswqC-w-M6W7IuWy4-y/view?usp=sharing',
    liveLabel: 'Download APK',
    featured: true,
    year: 2026
  },
  {
    slug: 'notisync',
    name: 'NotiSync',
    tagline: 'Two phones, one notification shade.',
    summary: 'Two-app system. The Sender captures notifications, call logs and location into Firebase; the Receiver mirrors them on a second device in real time.',
    category: 'Android',
    stack: ['Kotlin', 'Firebase', 'Foreground services'],
    repo: 'https://github.com/atanucsejgec/NotiSync_Sender',
    live: 'https://github.com/atanucsejgec/NotiSync_Reciver',
    liveLabel: 'Receiver repo',
    year: 2026
  },
  {
    slug: 'markdown-printable',
    name: 'Markdown to Printable',
    tagline: 'Markdown in, print-ready pages out, nothing uploaded.',
    summary: 'Converts Markdown into paginated, print-ready documents entirely in the browser. Themes, page sizes and code highlighting with no server round trip.',
    category: 'Web',
    stack: ['JavaScript', 'Print CSS'],
    repo: 'https://github.com/atanucsejgec/Markdown_to_Printable',
    live: 'https://atanucsejgec.github.io/Markdown_to_Printable/',
    liveLabel: 'Open the app',
    year: 2026
  },
  {
    slug: 'pdf-builder-pro',
    name: 'PDF Builder Pro',
    tagline: 'Dense, clean PDFs from any web page.',
    summary: 'A browser extension that compacts web content for printing and screenshots MathJax, KaTeX, chemistry formulas and complex tables natively so they survive the conversion.',
    category: 'Web',
    stack: ['JavaScript', 'Browser extension', 'Canvas'],
    repo: 'https://github.com/atanucsejgec/pdf-builder-pro',
    year: 2026
  },
  {
    slug: 'linkedin-banner',
    name: 'LinkedIn Banner Designer',
    tagline: 'A design tool that fits in one HTML file.',
    summary: 'Browser design tool for LinkedIn post banners: 28 templates, 16 reusable components, phone and laptop mockups, live editing and one-click 1200 by 627 PNG export.',
    category: 'Web',
    stack: ['JavaScript', 'Canvas', 'Templates'],
    repo: 'https://github.com/atanucsejgec/LinkedIn_Banner_Designer',
    year: 2026
  },
  {
    slug: 'autopilot',
    name: 'AutoPilot',
    tagline: 'Record once, replay forever.',
    summary: 'Desktop automation suite for Windows. Records mouse and keyboard actions, then replays them with precise timing across any application. OpenCV, PyAutoGUI and pynput.',
    category: 'Python',
    stack: ['Python', 'OpenCV', 'PyAutoGUI', 'pynput'],
    repo: 'https://github.com/atanucsejgec/Automation_Bot',
    year: 2026
  },
  {
    slug: 'image-to-text',
    name: 'Image to Text',
    tagline: 'On-device OCR with ML Kit.',
    summary: 'Point the camera at printed text and get an editable copy. Built on Google ML Kit text recognition, so it works offline.',
    category: 'Android',
    stack: ['Kotlin', 'ML Kit', 'CameraX'],
    repo: 'https://github.com/atanucsejgec/Image_to_Text_ML_Kit',
    year: 2026
  },
  {
    slug: 'railone',
    name: 'RailOne',
    tagline: 'A rail ticketing app, built as three modules.',
    summary: 'Ticket, UI and Logic split into separate Kotlin repositories so each layer can evolve on its own. Gradle Kotlin DSL throughout.',
    category: 'Android',
    stack: ['Kotlin', 'Gradle KTS', 'Modular'],
    repo: 'https://github.com/atanucsejgec/RailOne_Ui',
    live: 'https://github.com/atanucsejgec/RailOne_Logic',
    liveLabel: 'Logic module',
    year: 2026
  },
  {
    slug: 'quicktouch',
    name: 'QuickTouch Widget',
    tagline: 'Home-screen shortcuts that do one thing fast.',
    summary: 'A set of Android home-screen widgets for one-tap actions, with a documented prompt for adding new widgets to the set.',
    category: 'Android',
    stack: ['Kotlin', 'App Widgets'],
    repo: 'https://github.com/atanucsejgec/QuickTouch_Widget',
    year: 2026
  },
  {
    slug: 'files-text-exporter',
    name: 'Files Text Exporter',
    tagline: 'Dump a Kotlin project into one readable text file.',
    summary: 'Drop in .kt and .xml files and get a single, clean text export, handy for code review and sharing context with AI tools.',
    category: 'Web',
    stack: ['JavaScript', 'File API'],
    repo: 'https://github.com/atanucsejgec/Files-Text-Exporter-kt-and-xml-',
    live: 'https://atanucsejgec.github.io/Files-Text-Exporter-kt-and-xml-/',
    liveLabel: 'Open the app',
    year: 2026
  },
  {
    slug: 'barcode-printer',
    name: 'Barcode Label Printer',
    tagline: 'Two-up 38 by 38 mm labels on a TSC TE244.',
    summary: 'Web page plus a precise driver setup guide for printing barcode stamp rolls on a TSC TE244 without shifted or half-cut labels.',
    category: 'Web',
    stack: ['HTML', 'Print CSS', 'Hardware'],
    repo: 'https://github.com/atanucsejgec/Barcode_Printer_Website',
    year: 2026
  }
];

window.TIMELINE = [
  {
    kind: 'work',
    org: 'Crontel Technologies',
    role: 'App Developer and AWS Architecture',
    period: '2024 to present',
    short: 'Internship, two years',
    body: 'Built native Android features and designed the cloud behind them: Lambda services, RDS PostgreSQL, S3 storage and IAM policies. Owned the path from a screen in Compose to the query it ends up running.',
    tags: ['Kotlin', 'AWS Lambda', 'RDS PostgreSQL', 'S3', 'IAM']
  },
  {
    kind: 'work',
    org: 'Smart Class Connect',
    role: 'UI/UX Designer and Frontend Developer',
    period: 'Internship',
    short: 'Design and front end',
    body: 'Designed and shipped the interactive web platform that students and teachers use every day: layouts, motion and the front-end code.',
    tags: ['UI/UX', 'JavaScript', 'Responsive web']
  },
  {
    kind: 'award',
    org: 'GATE CS 2026',
    role: 'Qualified, score 278',
    period: 'February 2026',
    short: 'National exam',
    body: 'Graduate Aptitude Test in Engineering, Computer Science. Covers algorithms, operating systems, networks, databases, compilers and discrete mathematics.',
    tags: ['Algorithms', 'OS', 'Databases', 'Networks']
  },
  {
    kind: 'education',
    org: 'Jalpaiguri Government Engineering College',
    role: 'B.Tech, Computer Science and Engineering',
    period: '2023 to 2027',
    short: 'Undergraduate',
    body: 'Jalpaiguri, West Bengal. Expected graduation 2027.',
    tags: ['Computer Science']
  },
  {
    kind: 'education',
    org: 'Bongaon High School',
    role: 'Higher Secondary (WBCHSE) 80%, Secondary (WBBSE) 85%',
    period: '2020 to 2022',
    short: 'School',
    body: 'Bongaon, West Bengal.',
    tags: []
  }
];

window.SKILLS = [
  {
    domain: 'Android',
    lead: 'Kotlin and Jetpack Compose, shipped to real users.',
    items: [
      { name: 'Kotlin', level: 92 },
      { name: 'Jetpack Compose', level: 90 },
      { name: 'Room and Coroutines', level: 85 },
      { name: 'Hilt, Retrofit, StateFlow', level: 80 },
      { name: 'ML Kit and CameraX', level: 72 }
    ]
  },
  {
    domain: 'Cloud and backend',
    lead: 'AWS services wired to the apps, with PostgreSQL underneath.',
    items: [
      { name: 'AWS Lambda', level: 82 },
      { name: 'Amazon RDS and S3', level: 80 },
      { name: 'IAM and networking', level: 70 },
      { name: 'PostgreSQL schema design', level: 84 },
      { name: 'FastAPI and Python services', level: 78 }
    ]
  },
  {
    domain: 'Computer science',
    lead: 'The fundamentals a GATE score is built on.',
    items: [
      { name: 'Data structures and algorithms (C++)', level: 88 },
      { name: 'Operating systems', level: 80 },
      { name: 'Databases and SQL', level: 86 },
      { name: 'Computer networks', level: 76 }
    ]
  },
  {
    domain: 'AI and machine learning',
    lead: 'Models trained and used inside products.',
    items: [
      { name: 'PyTorch', level: 70 },
      { name: 'TensorFlow and Scikit-Learn', level: 68 },
      { name: 'LLM APIs in apps (NVIDIA NIM)', level: 74 }
    ]
  },
  {
    domain: 'Web',
    lead: 'Dependency-free tools that run entirely in the browser.',
    items: [
      { name: 'JavaScript (ES modules)', level: 86 },
      { name: 'HTML and CSS', level: 90 },
      { name: 'Canvas and print CSS', level: 78 },
      { name: 'GitHub REST API', level: 82 }
    ]
  }
];

window.TOOLS = ['Android Studio', 'Git and GitHub', 'Linux', 'Docker', 'Kubernetes', 'Firebase', 'Supabase', 'Material 3', 'WorkManager', 'yt-dlp', 'NanoHTTPD', 'GramJS', 'OpenCV', 'Vite', 'Figma'];

/* The Now page (nownownow.com idea): what is true this month. Update the date when you edit it. */
window.NOW = {
  updated: '2026-10-20',
  building: [
    { t: 'Android and AWS at Crontel Technologies', d: 'Compose screens, Lambda services and the RDS PostgreSQL schema behind them. Two years in.' },
    { t: 'NetPulse band tuning', d: 'Making the 4G/5G band selection reliable across Jio, Airtel and Vi handsets.' },
    { t: 'VoiceStock sync', d: 'Conflict handling between the on-device Room cache and the Supabase table.' }
  ],
  learning: [
    { t: 'Final-year computer science', d: 'Operating systems, compilers and distributed systems coursework at JGEC.' },
    { t: 'Graph algorithms in C++', d: 'One problem most mornings. The GATE habit I decided to keep.' },
    { t: 'PostgreSQL query planning', d: 'Reading EXPLAIN output until index choices stop being a surprise.' }
  ],
  looking: [
    { t: 'An Android or backend internship', d: 'Available now, remote or in Kolkata, with a team that reviews code properly.' },
    { t: 'Full-time from 2027', d: 'Graduation is mid 2027. Happy to relocate for the right team.' }
  ],
  uses: [
    { k: 'Editor and IDE', v: ['Android Studio', 'VS Code', 'JetBrains Mono'] },
    { k: 'Android', v: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Room', 'Hilt', 'Retrofit', 'WorkManager'] },
    { k: 'Cloud and data', v: ['AWS Lambda', 'RDS PostgreSQL', 'S3', 'IAM', 'Supabase', 'Firebase'] },
    { k: 'Desktop', v: ['Linux', 'Git and GitHub', 'Docker', 'Python 3'] },
    { k: 'Design', v: ['Figma', 'Hand-drawn SVG'] }
  ]
};
