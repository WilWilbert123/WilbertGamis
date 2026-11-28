export const personalProjects = [
  {
    title: "MINGLE",
    link: "https://readytomingle.vercel.app/",
    image: "/asset/personalproject/mingle/mingle-web-3d.jpg",
    images: [
      "/asset/personalproject/mingle/mingle-web-3d.jpg",
      "/asset/personalproject/mingle/mingle-mobile-3d.jpg",
      "/asset/personalproject/mingle/mingle-web-hero.jpg",
    ],
    subtext: "Location-Based Community, Events & Live Social Radar Platform for Sorsogon",
    description:
      "A real-time location-based community and social discovery platform connecting events, people, places, and group circles across Sorsogon. Features an interactive Live Map & Radar powered by Leaflet, OpenStreetMap, and Mapbox GL, live community home feeds, real-time event chat rooms, direct messaging via Supabase Realtime, Web Push notifications via Firebase Cloud Messaging (FCM Client + Admin SDK), signed Cloudinary media optimization, and an engagement analytics dashboard.",
    tech: [
      "Next.js 16.3.8 (App Router & Server Actions)",
      "React 19.2.8",
      "TypeScript 5",
      "Tailwind CSS v4 (@tailwindcss/postcss)",
      "shadcn/ui 4.21 & Base UI (@base-ui/react)",
      "Supabase PostgreSQL",
      "Supabase Auth (SSR & OAuth)",
      "Supabase Realtime (Live Feed, Chat & Map Sync)",
      "Firebase Cloud Messaging (FCM Client & Admin SDK)",
      "Leaflet 1.9 & OpenStreetMap",
      "Mapbox GL 3.32 & react-map-gl 8.1",
      "Cloudinary 2.11 (Signed Uploads & Webhooks)",
      "TanStack React Query 5.104",
      "React Hook Form 7.89",
      "Zod 4.6",
      "Recharts 3.10",
      "Lucide React 1.52",
      "next-themes & Sonner",
      "date-fns 4.4",
      "Vercel & ESLint 9",
    ],
  },
  {
    title: "GEKO - SMART BUDGET TRACKER",
    link: "#",
    image: "/asset/personalproject/geko/geko-3d-mobile-trio.jpg",
    images: [
      "/asset/personalproject/geko/geko-3d-mobile-trio.jpg",
      "/asset/personalproject/geko/geko-3d-playstore-showcase.jpg",
      "/asset/personalproject/geko/geko-playstore-listing.jpg",
    ],
    subtext: "100% Offline Smart Budget Tracker • C++20/JSI, Local Hybrid LLaMA & Ollama, RAG & Custom GLSL 3D Shaders (Google Play Closed Testing)",
    description:
      "A 100% offline-first personal finance and smart budget tracker built for Philippine banks and e-wallets (GCash, Maya, GoTyme, BPI, BDO, MariBank, etc.). Features bespoke 3D holographic cards powered by custom GLSL shaders & Three.js, an on-device Local Hybrid LLaMA & Ollama AI engine with a custom RAG retriever, ChatML prompt builder, 384-D vector embeddings, and sqlite-vec cosine similarity search for natural Taglish/English expense & debt logging, plus a specialized Philippine Receipt OCR scanner and SQLCipher AES-256 encrypted local C++/JSI SQLite storage.",
    tech: [
      "React Native 0.74.2",
      "Expo SDK 51 (Bare / Prebuild)",
      "TypeScript 5.1.3",
      "C++20 / JSI (CMake & NDK)",
      "OpenCL / GGML",
      "Local Hybrid LLaMA (GGUF / llama.rn)",
      "Ollama Streaming Engine",
      "Custom RAG Pipeline & ChatML",
      "LangChain",
      "sqlite-vec (384-D Cosine Vector Search)",
      "@op-engineering/op-sqlite (SQLCipher AES-256)",
      "Taglish & English NLP Parser",
      "@react-native-voice/voice (Speech-to-Text)",
      "Philippine Receipt OCR Parser",
      "Three.js (v0.185)",
      "React Three Fiber & Drei",
      "Expo GL (OpenGL ES)",
      "Custom GLSL Vertex & Fragment Shaders",
      "Zustand (v5)",
      "React Navigation 6",
      "React Native Reanimated 3 (60/120 FPS)",
      "React Native Gesture Handler",
      "@shopify/flash-list",
      "AsyncStorage",
      "Expo Blur & Haptics",
      "Lucide React Native",
      "date-fns",
    ],
  },
  {
    title: "GUARDIAN",
    link: "#",
    image: "/asset/personalproject/guardian/firstimage.jpg",
    images: [
      "/asset/personalproject/guardian/firstimage.jpg",
      "/asset/personalproject/guardian/viber_image_2026-10-26_11-18-41-349.png",
      "/asset/personalproject/guardian/viber_image_2026-10-26_11-18-42-507.png",
      "/asset/personalproject/guardian/viber_image_2026-10-26_11-18-43-623.png",
      "/asset/personalproject/guardian/viber_image_2026-10-26_11-18-44-880.png"
    ],
    subtext: "Personal Laptop Security, Real-Time Telemetry Defense & Grounded Local AI",
    description: "Cross-Platform Defense for Windows 10/11 and macOS (Apple Silicon & Intel). Features 100% local privacy, strict loopback daemon, real-time WebSocket telemetry streaming, automated test suites, PE entropy analysis, SHA-256 evidence hashing, and an offline local RAG engine powered by Ollama grounded directly in live system telemetry.",
    tech: [
      "Node.js 20+ LTS",
      "Express.js",
      "Socket.IO",
      "SQLite3 (WAL Mode)",
      "HTML5",
      "Vanilla CSS3",
      "Vanilla JavaScript (ES6+)",
      "Chromium App Mode",
      "Web App Manifest (PWA)",
      "Ollama",
      "Local RAG Engine",
      "PowerShell",
      "macOS (lsof, ps, pfctl, spctl, csrutil, launchd)",
      "Crypto & Buffer APIs"
    ]
  },
  {
    title: "PENEAIR",
    link: "#",
    image: "/asset/personalproject/peneair/peneair-soc-3d-1.jpg",
    images: [
      "/asset/personalproject/peneair/peneair-soc-3d-1.jpg",
      "/asset/personalproject/peneair/peneair-soc-3d-2.jpg",
      "/asset/personalproject/peneair/peneair-soc-3d-3.jpg",
    ],
    subtext: "Offline Enterprise SOC, Ethical Hacking, DDoS Defense & AI Cybersecurity Platform",
    description:
      "An offline-capable full-stack Security Operations Center (SOC), 6-phase scoped Penetration Testing workspace, DDoS Defense & Availability Monitoring Center, API Security auditor, and Malware Analysis Lab. Architected with 3 isolated Docker network zones (including a zero-egress malware sandbox), 30 FastAPI REST routers + live WebSocket telemetry, tamper-evident SHA-256 audit log hash chaining, multi-engine security adapters (OWASP ZAP, Burp Suite, Nuclei v3.2, Nmap, Semgrep, YARA, Suricata, Zeek, Wazuh), and an AI Cybersecurity Analyst powered by local Ollama (llama3.1:8b) and Google Gemini.",
    tech: [
      "Next.js 15.1.6 (App Router + Turbopack)",
      "React 19",
      "TypeScript 5.7",
      "Tailwind CSS 3.4 & shadcn/ui",
      "Framer Motion 12.4 & Recharts 2.15",
      "Zustand 5 & TanStack React Query 5.66",
      "React Hook Form & Zod",
      "Python 3.12 / 3.14",
      "FastAPI (30 REST Routers + WebSockets)",
      "Uvicorn ASGI & Pydantic v2",
      "SQLAlchemy 2.0 & Alembic",
      "PostgreSQL 16 & SQLite Fallback",
      "Redis 7 & Celery Task Queue",
      "Docker Compose (3 Isolated Network Zones)",
      "PyJWT (HS256), bcrypt & Fernet / SHA-256 Hash Chaining",
      "HTTPX, Python socket & SSL/TLS Probing",
      "OWASP ZAP, Burp Suite, Nuclei v3.2, Nmap & WPScan",
      "Semgrep (SAST), Bandit, Gitleaks, Trivy & pip-audit",
      "YARA Rule Engine, ClamAV, Wazuh FIM & osquery",
      "Suricata, Zeek, OpenSearch, Prometheus & Grafana",
      "VirusTotal, Shodan, AbuseIPDB, AlienVault OTX & URLhaus",
      "Local Ollama (llama3.1:8b) & Google Gemini AI Analyst",
      "Pytest, pytest-asyncio & Playwright E2E",
    ],
  },
  {
    title: "BANTAY AI",
    link: "#",
    image: "/asset/personalproject/bantayai/Screenshot 2026-10-10 at 1.02.07 PM.png",
    images: [
      "/asset/personalproject/bantayai/Screenshot 2026-10-10 at 1.01.34 PM.png",
      "/asset/personalproject/bantayai/Screenshot 2026-10-10 at 1.02.07 PM.png",
      "/asset/personalproject/bantayai/Screenshot 2026-10-10 at 1.02.13 PM.png",
      "/asset/personalproject/bantayai/Screenshot 2026-10-10 at 1.02.27 PM.png",
      "/asset/personalproject/bantayai/Screenshot 2026-10-10 at 1.02.39 PM.png",
      "/asset/personalproject/bantayai/Screenshot 2026-10-10 at 1.02.53 PM.png"
    ],
    description: "Offline Local Disaster Intelligence System. An offline-first emergency intelligence platform and bilingual AI assistant designed for the Philippines during natural disasters.",
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "SQLite3", "FTS5", "Leaflet.js", "Ollama", "llama3:8b", "mistral", "qwen", "PWA", "Node.js", "LangChain", "RAG"]
  },
  {
    title: "OKEKARAOKE",
    link: "https://www.okekaraoke.sbs/",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.okekaraoke.app&hl=en",
    image: "/asset/personalproject/okekaraoke/okekaraoke-web-3d.jpg",
    images: [
      "/asset/personalproject/okekaraoke/okekaraoke-web-3d.jpg",
      "/asset/personalproject/okekaraoke/okekaraoke-mobile-3d.jpg",
      "/asset/personalproject/okekaraoke/okekaraoke-playstore-3d.jpg",
    ],
    subtext: "Live on Web & Google Play Store",
    description: "Interactive real-time web & mobile karaoke platform featuring live song search, synchronized lyrics player, room song queue reservations, TV screen pairing, room chat, and floating reactions.",
    tech: [
      "Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Three.js", "Lucide React", "qrcode.react", "ESLint",
      "React Native 0.76", "Expo 52", "React Navigation", "Expo Camera", "react-native-qrcode-svg", "react-native-webview", "react-native-youtube-iframe", "AsyncStorage", "Expo Linear Gradient", "EAS",
      "Supabase", "PostgreSQL", "Supabase Auth", "Supabase Realtime", "Supabase SSR"
    ]
  },
  {
    title: "ECHO STAMP APP",
    link: "#",
    playStoreLink: "https://play.google.com/store/apps/details?id=com.wilbert03.EchoStamp",
    image: "/asset/personalproject/echostamp/echostamp-playstore-3d.jpg",
    images: [
      "/asset/personalproject/echostamp/echostamp-playstore-3d.jpg",
      "/asset/personalproject/echostamp/echostamp-mobile-3d.jpg",
      "/asset/personalproject/echostamp/echostamp-suite-3d.jpg",
    ],
    subtext: "Live on Google Play Store • Geo-Stamped Daily Journal, Atlas Map & Echo AI",
    description: "Interactive geo-stamped daily journal, social map atlas, real-time messaging, and location/weather AI assistant mobile application.",
    tech: ["React 19.1", "React Native 0.81", "Expo 54", "Expo Router", "React Navigation", "Redux Toolkit", "AsyncStorage", "Three.js", "React Three Fiber", "Expo-GL", "Lottie", "Lucide React Native", "React Native Maps", "Node.js", "Express.js", "MongoDB", "Mongoose", "JWT", "Bcrypt", "Jest", "Google Gemini API", "Cloudinary", "Firebase", "Resend", "Nodemailer"]
  },
  {
    title: "FILIFLIX",
    link: "https://filiflix.wilbert.pro/",
    image: "/asset/personalproject/filiflix/filiflix-web-3d.jpg",
    images: [
      "/asset/personalproject/filiflix/filiflix-web-3d.jpg",
      "/asset/personalproject/filiflix/filiflix-mobile-3d.jpg",
      "/asset/personalproject/filiflix/filiflix-web-hero.jpg",
    ],
    description: "A streaming and movie discovery platform featuring local and global content.",
    tech: ["Next.js 16.3", "React 19", "TypeScript", "Tailwind CSS 4", "Framer Motion", "Lucide React", "Tailwind Merge", "CLSX", "Recharts", "Zustand", "Supabase", "Supabase JS", "Supabase SSR", "Axios", "TMDB API", "@movie-web/providers", "yt-search", "ua-parser-js"]
  },
  {
    title: "GIFTER",
    link: "https://gifter.wilbert.pro/",
    image: "/asset/personalproject/gifter.png",
    description: "Zero-login, privacy-first media processing WebApp running completely in your browser.",
    tech: ["Next.js 16.3", "React 19", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "@base-ui/react", "Lucide React", "next-themes", "tw-animate-css", "@dnd-kit", "FFmpeg WASM", "@distube/ytdl-core", "@imgly/background-removal", "@jsquash", "Fabric.js", "@resvg/resvg-js", "Gifsicle WASM", "pdf-lib", "PDF.js", "html2pdf.js", "docx", "Mammoth", "docx-preview", "xlsx", "Tesseract.js", "JSZip", "qrcode.react", "ESLint"]
  },
  {
    title: "ECHO STAMP WEBSITE",
    link: "https://echo-stamp-journey-666.vercel.app/",
    image: "/asset/personalproject/echoweb.png",
    description: "Marketing and landing page for the Echo Stamp application ecosystem.",
    tech: ["HTML", "CSS", "JSX / JavaScript", "React 19", "Vite", "ESLint 9", "Vercel"]
  },
  {
    title: "SADAKO",
    link: "https://sadako.wilbert.pro/",
    image: "/asset/personalproject/Sadako.png",
    description: "An interactive AI emotional analysis and chat interface.",
    tech: ["React 19", "Vite", "TypeScript", "React Router", "Tailwind CSS 4", "Lucide React", "Zustand", "Three.js", "Postprocessing", "Supabase", "Google GenAI", "OpenAI", "Date-fns", "UUID", "Oxlint"]
  },
  {
    title: "UPPERCHAT",
    link: "https://upperchat.wilbert.pro/",
    image: "/asset/personalproject/UpperChat.png",
    description: "Real-time student collaboration and messaging platform.",
    tech: ["Next.js", "React 19", "TypeScript", "Supabase", "Tailwind CSS 4", "Tailwind Merge", "clsx", "Next Themes", "Lucide React", "Framer Motion", "Canvas Confetti", "ESLint", "Google Gemini AI"]
  },
  {
    title: "IROSINHUB",
    link: "https://irosinhub.wilbert.pro/",
    image: "/asset/personalproject/IrosinHub.png",
    description: "A modern web application featuring advanced declarative animations, fluid 3D graphics, and robust form validation.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Google Gemini API", "React Hook Form", "Zod", "Framer Motion", "Tailwind Animate CSS", "OGL", "ESLint", "PostCSS"]
  },
  {
    title: "PHOTOBOOTH",
    link: "https://photobooth.wilbert.pro/",
    image: "/asset/personalproject/photobooth.png",
    description: "An interactive browser-based virtual photobooth application for capturing, styling, and customizing photo strips.",
    tech: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Lucide React", "Canvas API", "Framer Motion"]
  },
  {
    title: "PORTFOLIO",
    link: "https://wilbert.pro/",
    image: "/asset/personalproject/portfolio.png",
    description: "My personal portfolio highlighting my latest builds and technical stack.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Framer Motion", "GSAP", "OGL WebGL", "Google Gemini API", "Vercel AI SDK", "UAParser.js", "WebSockets"]
  },
  {
    title: "PREVIOUS PORTFOLIO",
    link: "https://portfolio.wilbert.pro/",
    image: "/asset/personalproject/wilbertgamis.png",
    description: "My legacy developer portfolio demonstrating previous design iterations.",
    tech: ["React 19", "Vite 8", "Vanilla CSS", "Three.js", "React Three Fiber", "React Three Drei", "React Three Rapier", "OGL", "Meshline", "Framer Motion", "GSAP", "React Use Gesture", "React Intersection Observer", "React Icons", "FontAwesome", "React GitHub Calendar"]
  },
  {
    title: "INSTANGALOG",
    link: "https://instangalog.online/",
    image: "/asset/personalproject/instangalog/instangalog-web-3d.jpg",
    images: [
      "/asset/personalproject/instangalog/instangalog-web-3d.jpg",
      "/asset/personalproject/instangalog/instangalog-mobile-3d.jpg",
      "/asset/personalproject/instangalog/instangalog-suite-3d.jpg",
    ],
    description: "Real-time communication and instant messaging platform with Supabase authentication, Google confirmation, WebSockets, and Resend email integration.",
    tech: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Supabase", "Supabase Auth", "Google OAuth", "Resend", "WebSockets", "Realtime"]
  }
];
