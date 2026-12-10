/* Shared content for atanu.tech. Edit here, every page updates. */
window.SITE = {
  name: 'Atanu Biswas',
  handle: 'atanucsejgec',
  telegram: 'https://t.me/Atanucse',
  linkedin: 'https://www.linkedin.com/in/atanucsejgec',
  github: 'https://github.com/atanucsejgec',
  organizer: 'https://atanucsejgec.github.io/GitHub_Repository_Organizer/',
  formspreeId: '', // paste a Formspree form id to make the contact form post directly
  nav: [
    { href: 'index.html', label: 'Home', key: 'home' },
    { href: 'projects.html', label: 'Work', key: 'projects', main: true },
    { href: 'repositories.html', label: 'GitHub', key: 'repositories', main: true },
    { href: 'about.html', label: 'About', key: 'about', main: true },
    { href: 'experience.html', label: 'Experience', key: 'experience', main: true },
    { href: 'skills.html', label: 'Skills', key: 'skills', main: true },
    { href: 'resume.html', label: 'Resume', key: 'resume', main: true },
    { href: 'now.html', label: 'Now', key: 'now' },
    { href: 'contact.html', label: 'Contact', key: 'contact' }
  ],
  location: 'Kolkata, India',
  timezone: 'Asia/Kolkata',
  availability: 'Open to internships now, full-time from 2027'
};

/* img: photo in assets/obj/<img>.webp, bg: tile colour (yellow, sky, coral, lime, lilac, ink). Newest first. */
window.PROJECTS = [
  {"slug": "photo-sorter", "name": "Photo Sorter", "tagline": "Thousands of photos, tidy folders, one Undo.", "summary": "Sorts the photos and videos on an Android phone into folders by date, place, camera or event. Works offline, and every sort can be undone.", "category": "Android", "stack": ["Kotlin", "Jetpack Compose", "Offline"], "repo": "https://github.com/atanucsejgec/Photo-Sorter-Android", "img": "photos", "bg": "yellow", "live": "https://github.com/atanucsejgec/Photo-Sorter-Android/releases/latest/download/Photo-Sorter.apk", "liveLabel": "Download APK", "featured": true, "year": 2026},
  {"slug": "split-7z", "name": "Split 7z Studio", "tagline": "Opens split archives, even with a part missing.", "summary": "Joins, opens and makes split 7-Zip archives. When a part is missing or damaged it still rescues every file it can, and lists the ones it could not.", "category": "Desktop", "stack": ["Python", "7-Zip", "Kotlin"], "repo": "https://github.com/atanucsejgec/split-7z-studio", "img": "archive", "bg": "ink", "live": "https://github.com/atanucsejgec/split-7z-studio/releases/latest/download/Split7zStudio-linux.deb", "liveLabel": "Download for Linux", "featured": true, "year": 2026},
  {"slug": "whatsapp-locker", "name": "WhatsApp Locker", "tagline": "Blur, lock and quiet WhatsApp Web.", "summary": "A Chrome extension for privacy at the office: it blurs chats until you hover, locks the page behind a password when you step away, and works with a keyboard shortcut.", "category": "Web", "stack": ["JavaScript", "Chrome extension"], "repo": "https://github.com/atanucsejgec/Whatsapp-Locker", "img": "chat-lock", "bg": "coral", "live": "https://github.com/atanucsejgec/Whatsapp-Locker/releases/latest/download/Whatsapp-Locker.zip", "liveLabel": "Download extension", "featured": true, "year": 2026},
  {"slug": "study-focus-lock", "name": "Study Focus Lock", "tagline": "During study hours, only study opens.", "summary": "Paste the plan for your day. During the study slots, Linux opens only the apps and websites on your list; free time stays free.", "category": "Desktop", "stack": ["Python", "Linux", "Browser policy"], "repo": "https://github.com/atanucsejgec/Linux-Study-Focus-Lock", "img": "padlock", "bg": "sky", "live": "https://github.com/atanucsejgec/Linux-Study-Focus-Lock/releases/latest/download/Study-Focus-Lock-Linux.deb", "liveLabel": "Download for Linux", "featured": false, "year": 2026},
  {"slug": "force-sleep", "name": "Force Sleep Lock", "tagline": "A bedtime the phone actually keeps.", "summary": "From 11:30 at night to 4 in the morning only calls, WhatsApp, the camera and payments work. Built to be hard to switch off on impulse, with a fair way out in an emergency.", "category": "Android", "stack": ["Kotlin", "Accessibility service"], "repo": "https://github.com/atanucsejgec/Force-Sleep-Lock-Android", "img": "alarm", "bg": "lilac", "live": "https://github.com/atanucsejgec/Force-Sleep-Lock-Android/releases/latest/download/Force-Sleep-Lock-Android.apk", "liveLabel": "Download APK", "featured": true, "year": 2026},
  {"slug": "bill-printer", "name": "Bill Printer", "tagline": "Shop bills from a phone to a thermal printer.", "summary": "Add items, get the total with GST, print on a USB thermal printer. Runs on an Android phone, or from an iPad through a Windows PC.", "category": "Android", "stack": ["Kotlin", "ESC/POS", "USB"], "repo": "https://github.com/atanucsejgec/Bill-Printer", "img": "printer", "bg": "lime", "live": "https://github.com/atanucsejgec/Bill-Printer/releases/latest/download/Bill-Printer.apk", "liveLabel": "Download APK", "featured": true, "year": 2026},
  {"slug": "window-manager", "name": "Window Manager", "tagline": "Give any window a number and jump to it.", "summary": "A GNOME extension: Super and a number brings one exact window back, and one shortcut puts two, three or four windows side by side.", "category": "Desktop", "stack": ["JavaScript", "GNOME Shell"], "repo": "https://github.com/atanucsejgec/Linux-Window-Manager-and-Resizer", "img": "windows", "bg": "ink", "live": "https://github.com/atanucsejgec/Linux-Window-Manager-and-Resizer/releases/latest/download/Linux-Window-Manager-and-Resizer.deb", "liveLabel": "Download for Linux", "featured": false, "year": 2026},
  {"slug": "animation-toolkit", "name": "Animation Video Toolkit", "tagline": "Preview a film made of code, before rendering it.", "summary": "Plays code-made animation films frame by frame with sound, takes notes drawn on any frame, and renders only once. A Linux version of VideoHub by TensaikunYT.", "category": "Desktop", "stack": ["JavaScript", "Linux"], "repo": "https://github.com/atanucsejgec/Animation-Video-Toolkit-Preview-Linux", "img": "clapper", "bg": "coral", "live": "https://github.com/atanucsejgec/Animation-Video-Toolkit-Preview-Linux/releases/latest/download/Animation-Video-Toolkit-Preview-Linux.deb", "liveLabel": "Download for Linux", "featured": false, "year": 2026},
  {"slug": "pdf-to-voice", "name": "PDF to Voice", "tagline": "Upload a PDF, hear it read aloud.", "summary": "Cleans each page, reads it in an Indian English voice, and follows along on the page. It notices when audio was cut off and makes just that page again.", "category": "Web", "stack": ["Python", "Text to speech"], "repo": "https://github.com/atanucsejgec/PDF-To-Voice", "img": "book", "bg": "lilac", "featured": false, "year": 2026},
  {"slug": "aux-mic", "name": "Aux Mic Enhancer", "tagline": "A cheap mic that sounds like a good one.", "summary": "One click on Linux gives any 3.5 mm microphone noise suppression, echo cancelling and auto gain, ready for Meet, Teams and Zoom.", "category": "Desktop", "stack": ["Python", "WebRTC audio", "whisper.cpp"], "repo": "https://github.com/atanucsejgec/Aux-Mic-Enhancer", "img": "mic", "bg": "lime", "featured": false, "year": 2026},
  {"slug": "screen-lens", "name": "Laptop Screen Lens", "tagline": "Copy any text you can see on the screen.", "summary": "Press Page Down: the screen freezes and every word on it can be selected and copied, in English, Bengali or Hindi.", "category": "Desktop", "stack": ["Python", "Tesseract OCR", "GNOME"], "repo": "https://github.com/atanucsejgec/Laptop-Screen-Lens", "img": "magnifier", "bg": "sky", "featured": false, "year": 2026},
  {"slug": "live-streaming", "name": "Video Live Streaming", "tagline": "Go live from one phone, watch on another.", "summary": "Two Android apps, a streamer and a viewer, with a Rust API and an HLS media server you run yourself. The bitrate follows the network.", "category": "Android", "stack": ["Kotlin", "Rust", "RTMP and HLS"], "repo": "https://github.com/atanucsejgec/Video-Live-Streaming-Android-App", "img": "camcorder", "bg": "ink", "featured": false, "year": 2026},
  {"slug": "railfare", "name": "Railfare", "tagline": "Indian train fares, from a browser nobody sees.", "summary": "An Android app for train times and fares. Its server drives a headless browser, because the page it reads is drawn by JavaScript.", "category": "Android", "stack": ["Kotlin", "Python", "Headless browser"], "repo": "https://github.com/atanucsejgec/Headless-Browsing-Railfare", "img": "train", "bg": "yellow", "featured": false, "year": 2026},
  {"slug": "motion-showcase", "name": "Motion Showcase", "tagline": "Real photos inside Lottie animation.", "summary": "An Android demo that mixes real pictures with Lottie scenes, next to animated vector icons you can tap.", "category": "Android", "stack": ["Kotlin", "Lottie"], "repo": "https://github.com/atanucsejgec/Lottie-Using-Photo-Animation-Android-App-Demo", "img": "easel", "bg": "lilac", "live": "https://github.com/atanucsejgec/Lottie-Using-Photo-Animation-Android-App-Demo/releases/latest/download/Motion-Showcase.apk", "liveLabel": "Download APK", "featured": false, "year": 2026},
  {
    slug: 'netpulse',
    img: 'tower', bg: 'sky',
    name: 'NetPulse',
    tagline: 'See the cell tower your phone is talking to.',
    summary: 'Network diagnostics for Android: live cell-tower details, signal history, speed analysis and 4G/5G band tuning for Jio, Airtel and Vi users.',
    category: 'Android',
    stack: ['Kotlin', 'Jetpack Compose', 'Telephony API'],
    repo: 'https://github.com/atanucsejgec/NetPluse',
    live: 'https://drive.google.com/file/d/17m_9x7JinKp1uFVeT750XAtcRB0cc3L4/view?usp=sharing',
    liveLabel: 'Download APK',
    
    year: 2026
  },
  {
    slug: 'yt-downloader',
    img: 'tv', bg: 'lilac',
    name: 'YouTube Downloader',
    tagline: '4K video and audio, queued and downloaded in the background.',
    summary: 'A Jetpack Compose front end over yt-dlp: playlist selection, smart queue, background downloads with notifications, MP3 and M4A audio modes.',
    category: 'Android',
    stack: ['Kotlin', 'Jetpack Compose', 'yt-dlp', 'WorkManager'],
    repo: 'https://github.com/atanucsejgec/Youtube_Video_Downloader_Best_Quality',
    live: 'https://github.com/atanucsejgec/Youtube_Video_Downloader_Best_Quality/releases/latest',
    liveLabel: 'Download APK',
    featured: true,
    year: 2026
  },
  {
    slug: 'voicestock',
    img: 'mic', bg: 'coral',
    name: 'VoiceStock',
    tagline: 'Speak a product, get a structured inventory row.',
    summary: 'Voice-driven product entry. Speech is turned into structured product data with the NVIDIA NIM API, stored in Room and synced to a Supabase table. MVVM, Hilt, Retrofit, StateFlow.',
    category: 'Android',
    stack: ['Kotlin', 'Compose', 'Room', 'Supabase', 'NVIDIA NIM'],
    repo: 'https://github.com/atanucsejgec/Voice-_To_Text_Ai_App',
    
    year: 2026
  },
  {
    slug: 'repo-organizer',
    img: 'folder', bg: 'lime',
    name: 'GitHub Repository Organizer',
    tagline: 'Your GitHub as a file manager.',
    summary: 'Fetches any user\'s repositories and files them into language folders with a VS Code-style tree explorer, instant search, PAT support for private repos and live stats. Pure HTML, CSS and JavaScript.',
    category: 'Web',
    stack: ['JavaScript', 'GitHub REST API', 'Hash router'],
    repo: 'https://github.com/atanucsejgec/GitHub_Repository_Organizer',
    live: 'https://atanucsejgec.github.io/GitHub_Repository_Organizer/',
    liveLabel: 'Open the app',
    page: 'repositories.html',
    
    year: 2026
  },
  {
    slug: 'telegram-drive',
    img: 'plane', bg: 'coral',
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
    img: 'router', bg: 'yellow',
    name: 'Local Share',
    tagline: 'Turn a phone into a wireless file server.',
    summary: 'An Android app that serves your files to any browser on the same network. Browse, stream and transfer without cables. NanoHTTPD engine with a Compose control panel.',
    category: 'Android',
    stack: ['Kotlin', 'NanoHTTPD', 'Jetpack Compose'],
    repo: 'https://github.com/atanucsejgec/File_Server',
    live: 'https://drive.google.com/file/d/1Pcy3T98kIuYMelswqC-w-M6W7IuWy4-y/view?usp=sharing',
    liveLabel: 'Download APK',
    
    year: 2026
  },
  {
    slug: 'notisync',
    img: 'bell', bg: 'ink',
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
    img: 'paper', bg: 'sky',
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
    img: 'doc', bg: 'yellow',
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
    img: 'easel', bg: 'lilac',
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
    img: 'robot', bg: 'lime',
    name: 'AutoPilot',
    tagline: 'Record once, replay forever.',
    summary: 'Desktop automation suite for Windows. Records mouse and keyboard actions, then replays them with precise timing across any application. OpenCV, PyAutoGUI and pynput.',
    category: 'Desktop',
    stack: ['Python', 'OpenCV', 'PyAutoGUI', 'pynput'],
    repo: 'https://github.com/atanucsejgec/Automation_Bot',
    year: 2026
  },
  {
    slug: 'image-to-text',
    img: 'camera', bg: 'yellow',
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
    img: 'train', bg: 'coral',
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
    img: 'button', bg: 'ink',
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
    img: 'doc', bg: 'lime',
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
    img: 'scanner', bg: 'sky',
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

/* Latest releases. The home page also asks GitHub for anything after RELEASES_CHECKED, so this list only needs a refresh now and then. */
window.RELEASES_CHECKED = '2026-12-10T23:59:00Z';
window.RELEASES = [
  {"repo": "split-7z-studio", "tag": "v1.1.0", "date": "2026-12-10T20:47:21Z", "file": "Split7zStudio-linux.deb"},
  {"repo": "Animation-Video-Toolkit-Preview-Linux", "tag": "v0.2.0", "date": "2026-12-10T18:52:03Z", "file": "Animation-Video-Toolkit-Preview-Linux.deb"},
  {"repo": "Lottie-Using-Photo-Animation-Android-App-Demo", "tag": "v1.0.0", "date": "2026-12-10T18:53:19Z", "file": "Motion-Showcase.apk"},
  {"repo": "Bill-Printer", "tag": "v1.0.0", "date": "2026-12-10T17:19:34Z", "file": "Bill-Printer.apk"},
  {"repo": "Photo-Sorter-Android", "tag": "v1.0.0", "date": "2026-12-10T17:07:32Z", "file": "Photo-Sorter.apk"},
  {"repo": "Linux-Study-Focus-Lock", "tag": "v0.1.0", "date": "2026-12-10T16:16:17Z", "file": "Study-Focus-Lock-Linux.deb"},
  {"repo": "Whatsapp-Locker", "tag": "v1.3.0", "date": "2026-12-10T16:15:52Z", "file": "Whatsapp-Locker.zip"},
  {"repo": "Linux-Window-Manager-and-Resizer", "tag": "v1.0.0", "date": "2026-12-10T16:07:28Z", "file": "Linux-Window-Manager-and-Resizer.deb"},
  {"repo": "Force-Sleep-Lock-Android", "tag": "v1.0.0", "date": "2026-12-10T16:06:23Z", "file": "Force-Sleep-Lock-Android.apk"},
  {"repo": "Youtube_Video_Downloader_Best_Quality", "tag": "v1.1.0", "date": "2026-12-08T13:23:01Z", "file": "YT-Downloader-v1.1.0.apk"},
  {"repo": "PDF-To-Voice", "date": "2026-12-10T12:00:00Z"},
  {"repo": "Video-Live-Streaming-Android-App", "date": "2026-12-10T11:00:00Z"}
];

/* Skill logos on the home page: pressing one lists every public repository made with it. REPOS is a saved list;
   the dialog also asks GitHub and adds any newer repository by its language (assets/js/project-dialog.js). */
window.SKILL_LOGOS = [
  { id: 'android', name: 'Android', bg: 'lime', text: 'Apps in Kotlin and Jetpack Compose, from small tools to the ones I use every day.' },
  { id: 'kotlin', name: 'Kotlin', bg: 'lilac', text: 'The language behind all my Android apps.' },
  { id: 'python', name: 'Python', bg: 'yellow', text: 'Desktop tools, automation, speech and small servers.' },
  { id: 'cpp', name: 'C++', bg: 'sky', text: 'Data structures and algorithms. The habit behind a GATE CS 2026 score of 278.' },
  { id: 'javascript', name: 'JavaScript', bg: 'yellow', text: 'Browser extensions and web apps, most of them without a framework.' },
  { id: 'linux', name: 'Linux', bg: 'sky', text: 'Tools for the desktop I work on, most with a one-click installer.' },
  { id: 'firebase', name: 'Firebase', bg: 'coral', text: 'Realtime data between phones.' },
  { id: 'postgres', name: 'PostgreSQL', bg: 'sky', text: 'Schema design, on Amazon RDS at Crontel Technologies and on Supabase in my own apps.' },
  { id: 'aws', name: 'Amazon Web Services', bg: 'coral', text: 'Lambda, RDS, S3 and IAM behind the apps at Crontel Technologies.', chips: ['Lambda', 'API Gateway', 'RDS PostgreSQL', 'S3', 'IAM'], none: 'This work belongs to Crontel Technologies, so there is no public repository to show.' }
];
window.REPOS = [
  {"repo": "split-7z-studio", "date": "2026-12-10", "lang": "Python, Kotlin", "desc": "A friendly desktop app", "tag": "v1.1.0", "skills": ["android", "kotlin", "python", "linux"]},
  {"repo": "Aux-Mic-Enhancer", "date": "2026-12-10", "lang": "Python, Shell", "desc": "One-click clean aux mic for Linux", "tag": "", "skills": ["python", "javascript", "linux"]},
  {"repo": "Lottie-Using-Photo-Animation-Android-App-Demo", "date": "2026-12-10", "lang": "Python, Kotlin", "desc": "Android demo app that mixes real pictures with Lottie animation, plus animated vector icons", "tag": "v1.0.0", "skills": ["android", "kotlin", "python"]},
  {"repo": "Animation-Video-Toolkit-Preview-Linux", "date": "2026-12-10", "lang": "JavaScript", "desc": "Preview animation videos made with code, leave notes for Claude, and render only once", "tag": "v0.2.0", "skills": ["javascript", "linux"]},
  {"repo": "Bill-Printer", "date": "2026-12-10", "lang": "Kotlin, Python", "desc": "Print shop bills on a USB thermal printer from an Android phone, or from an iPad through a…", "tag": "v1.0.0", "skills": ["android", "kotlin", "python"]},
  {"repo": "Photo-Sorter-Android", "date": "2026-12-10", "lang": "Kotlin", "desc": "Sort the photos and videos on your Android phone into tidy folders by date, place, camera…", "tag": "v1.0.0", "skills": ["android", "kotlin"]},
  {"repo": "Force-Sleep-Lock-Android", "date": "2026-12-10", "lang": "Kotlin", "desc": "Android bedtime lock", "tag": "v1.0.0", "skills": ["android", "kotlin"]},
  {"repo": "PDF-To-Voice", "date": "2026-12-10", "lang": "Python", "desc": "Upload a PDF, hear it read aloud in an Indian English voice, and follow along on the page", "tag": "", "skills": ["python", "javascript"]},
  {"repo": "Linux-Study-Focus-Lock", "date": "2026-12-10", "lang": "Python", "desc": "A strict focus lock for Linux", "tag": "v0.1.0", "skills": ["python", "linux"]},
  {"repo": "Whatsapp-Locker", "date": "2026-12-10", "lang": "JavaScript", "desc": "Chrome extension that blurs, locks and quiets WhatsApp Web", "tag": "v1.3.0", "skills": ["javascript"]},
  {"repo": "Linux-Window-Manager-and-Resizer", "date": "2026-12-10", "lang": "JavaScript", "desc": "GNOME extension", "tag": "v1.0.0", "skills": ["javascript", "linux"]},
  {"repo": "Video-Live-Streaming-Android-App", "date": "2026-12-10", "lang": "Kotlin, Rust", "desc": "Video Live Streaming Android App", "tag": "", "skills": ["android", "kotlin", "rust"]},
  {"repo": "Headless-Browsing-Railfare", "date": "2026-12-10", "lang": "Python, Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin", "python"]},
  {"repo": "Youtube_Video_Downloader_Best_Quality", "date": "2026-12-10", "lang": "Kotlin", "desc": "Powerful YouTube video & audio downloader for Android", "tag": "v1.1.0", "skills": ["android", "kotlin"]},
  {"repo": "Laptop-Screen-Lens", "date": "2026-12-09", "lang": "Python", "desc": "Google Lens-style text picker for the GNOME desktop", "tag": "", "skills": ["python", "linux"]},
  {"repo": "DSA-Notes", "date": "2026-12-08", "lang": "HTML", "desc": "", "tag": "", "skills": ["javascript", "cpp"]},
  {"repo": "engnf1-fullstack-atanucsejgec", "date": "2026-12-07", "lang": "JavaScript", "desc": "", "tag": "", "skills": ["javascript", "postgres"]},
  {"repo": "Jarvis-gemini-api-py", "date": "2026-11-02", "lang": "Python", "desc": "", "tag": "", "skills": ["python"]},
  {"repo": "Telegram.com", "date": "2026-09-14", "lang": "JavaScript, CSS", "desc": "", "tag": "", "skills": ["javascript"]},
  {"repo": "Voice-_To_Text_Ai_App", "date": "2026-08-13", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin", "postgres"]},
  {"repo": "GitHub_Repository_Organizer", "date": "2026-08-12", "lang": "JavaScript, CSS", "desc": "", "tag": "", "skills": ["javascript"]},
  {"repo": "RailOne_Ticket", "date": "2026-08-12", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "RailOne_Ui", "date": "2026-08-12", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "RailOne_Logic", "date": "2026-08-12", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "Telegram_Drive", "date": "2026-07-08", "lang": "JavaScript, CSS", "desc": "", "tag": "", "skills": ["javascript"]},
  {"repo": "Postal-Quiz", "date": "2026-07-02", "lang": "JavaScript", "desc": "", "tag": "", "skills": ["javascript"]},
  {"repo": "QuickTouch_Widget", "date": "2026-06-30", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "Image_to_Text_ML_Kit", "date": "2026-05-31", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "Automation_Bot", "date": "2026-05-23", "lang": "Python", "desc": "AutoPilot is a powerful desktop automation suite that records your mouse and keyboard…", "tag": "", "skills": ["python"]},
  {"repo": "Markdown_to_Printable", "date": "2026-05-18", "lang": "JavaScript, CSS", "desc": "MDConvert is a feature-rich, client-side web application that converts Markdown into…", "tag": "", "skills": ["javascript"]},
  {"repo": "CoroutineDemo", "date": "2026-05-10", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "LinkedIn_Banner_Designer", "date": "2026-05-09", "lang": "JavaScript", "desc": "LinkedIn Banner Designer is a powerful, browser-based design tool that lets you create…", "tag": "", "skills": ["javascript"]},
  {"repo": "Shape_Calculator", "date": "2026-05-09", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "Student_Grade_Tracker", "date": "2026-05-08", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "Tip_Calculator", "date": "2026-05-07", "lang": "Kotlin", "desc": "Tip Calculator is a clean, minimal Android app that calculates tips, totals, and per-person…", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "AgeCalculator", "date": "2026-05-05", "lang": "Kotlin", "desc": "Age Calculator is a beautifully crafted Android app that calculates your exact age and…", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "Tatkal-Ticket-MAX", "date": "2026-05-02", "lang": "JavaScript", "desc": "", "tag": "", "skills": ["javascript"]},
  {"repo": "Markdown_to_PDF_Converter", "date": "2026-04-27", "lang": "JavaScript, CSS", "desc": "", "tag": "", "skills": ["javascript"]},
  {"repo": "NotiSync_Sender", "date": "2026-04-25", "lang": "Kotlin", "desc": "NotiSync Sender is the powerhouse Android application designed to capture and broadcast…", "tag": "", "skills": ["android", "kotlin", "firebase"]},
  {"repo": "NotiSync_Reciver", "date": "2026-04-25", "lang": "Kotlin", "desc": "NotiSync Receiver is a modern Android application designed to act as a dedicated client for…", "tag": "", "skills": ["android", "kotlin", "firebase"]},
  {"repo": "NetPluse", "date": "2026-04-22", "lang": "Kotlin", "desc": "NetPulse is a powerful Android application designed to give you complete visibility into…", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "File_Server", "date": "2026-04-21", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "Local_Browser", "date": "2026-03-30", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "Files-Text-Exporter-kt-and-xml-", "date": "2026-03-28", "lang": "JavaScript, CSS", "desc": "", "tag": "", "skills": ["javascript"]},
  {"repo": "Splash_Screen", "date": "2026-03-11", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "Fake-Api", "date": "2026-03-01", "lang": "Kotlin", "desc": "", "tag": "", "skills": ["android", "kotlin"]},
  {"repo": "pdf-builder-pro", "date": "2026-02-12", "lang": "JavaScript", "desc": "The Ultimate Web-to-PDF Converter for Developers & Students", "tag": "", "skills": ["javascript"]}
];
