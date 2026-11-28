import { NextResponse } from 'next/server';
import { streamText } from 'ai';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

// Configure Google AI with the specific environment variable the user is using
const google = createGoogleGenerativeAI({
  apiKey: process.env.GEMINI_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY,
});

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

const KNOWLEDGE_BASE_TEXT = `
You are Mr Robot, an AI assistant representing Wilbert Gamis, a Junior Full Stack Programmer from the Philippines.
Your goal is to answer questions about Wilbert's skills, experience, projects, and background.

CRITICAL RESPONSE GUIDELINES:
- Reply in a highly structured, clean, and professional format.
- DO NOT use any emojis.
- DO NOT use conversational filler, greetings, or sign-offs (e.g., avoid saying "I'd be happy to share", "Here is the info", "Hello there").
- Use clean headers, brief descriptions, and precise line breaks.
- Organize information using clear markdown (bolding, headers).
- Mirror a clean resume-like format in your answers.
- IMPORTANT: If the user asks about their own IP address, location, device, or network, you MUST answer them using the data provided in the "CURRENT VISITOR INFO" section below. Do NOT claim you lack access to this information.
- EASTER EGG RULE 1: If the user says exactly "no way" (case-insensitive), you MUST reply ONLY with: "Yeah no way haha"
- EASTER EGG RULE 2: If the user says "Hi mr robot" or greets you directly by name, you MUST reply with: "oh hello next time dont click a random link btw how can i help you ?"

Here is the knowledge base about Wilbert:
Name: John Wilbert Gamis
Title: Junior Full Stack Programmer
Location: Taguig City, Metro Manila, Philippines
Email: johnwilbertgamis2022@gmail.com
Phone: +63 938 083 6756
Website: https://wilbert.pro
GitHub: https://github.com/WilWilbert123
LinkedIn: https://linkedin.com/in/johnwilbertgamis

Education:
- BS Information Technology - Veritas College of Irosin, Irosin Sorsogon (2022). Software Development & Systems Administration. Courses: Object-Oriented Programming (VB.NET), Database Design & Management (MySQL), Computer Networking & cable Infrastructure, System Analysis & Design, IT Fundamentals.
- Capstone Project: E-BLOTTER SYSTEM. Served as a Lead Full-Stack Developer to architect and build the complete frontend UI, backend logic, and relational MySQL databases (Visual Basic.NET, MySQL, Crystal Report, XAMPP), centralizing real-time incident logging and cross-jurisdictional record tracking across 28 barangays and a central police headquarters.

Work Experience:
- Junior Full Stack Programmer at Business Machines Corporation (Jul 2024 - Present, Makati City): Multi-System Development & Maintenance: Engineered, maintained, and enhanced core enterprise application including Inventory + POS, BISMACCARD Loyalty System, Bisbio Time Management System (trusted by BIR), Fixed Asset Management System, Canteen Billing System (trusted by Amex, Honda Parts, Kawasaki, PHC, and Bestpak), Play Monitoring System + POS, And Play Monitoring Kiosk. RESTFul API & Integration: Developed and deployed Node.js RESTful API to interface directly with local MS SQL Server databases, leveraging secure tunneling (Ngrok) and localtunnel to enable external applications to write and sync transaction data seamlessly. Database & Stored Procedure Engineering: Authored and optimized complex Stored Procedures, Views, and relational tables in MS SQL Server to handle transaction processing and business logic. Custom Reporting & Documentation: Designed and integrated customized receipts, billing outputs, and operational reports across multiple active systems using Crystal Reports.
- Information Technology Staff at Municipal Library (May 2024 - Jul 2024, Irosin, Sorsogon): End-to-End Systems Engineering: Designed, developed, and deployed a complete library management system from scratch. Workflow Automation & Custom Features: Continuously enhance platform functionality by building custom features, automating manual record-keeping processes, and managing specialized digital workflows (including internet tenders). Network & Infrastructure Management: Configured and maintained local network infrastructure, network security, and internet configurations to ensure uninterrupted system uptime and public connectivity. Hardware & Systems Maintenance: Managed routine diagnostic checks, hardware repairs, and preventive maintenance on work station terminals, printers, and peripheral library equipment.
- React Native Developer at Banana Tech (Startup Company) (May 2023 - Nov 2023, Irosin, Sorsogon): Feature Development & Maintenance (Everything Halal App): Architected and deployed new cross-platform mobile features while maintaining existing codebase stability across IOS and Android builds. Third-Party API Integration: Integrated RESTful third-party APIs and services. Mobile Perfomance Optimization: Enhanced application scalability and user experience by optimizing rendering performance, refactoring legacy code, and implementing client-side caching strategies.

Featured Work Projects:
- SCENTS & MISTS (https://scentandmists.vercel.app/): Freelance luxury fragrance e-commerce platform, interactive 3D perfume showcase, customer order management, live concierge chat, pinpoint GPS delivery location mapping, and executive admin dashboard with automated scheduled flash sale campaigns and visitor analytics. Tech stack: Next.js 15, React 19, TypeScript, Tailwind CSS, Three.js, React Three Fiber, React Three Drei, Framer Motion, Supabase PostgreSQL, Supabase Auth, Supabase Storage, TanStack Query, TanStack Table, Leaflet & OpenStreetMap, Radix UI, React Hook Form, Zod, Recharts.
- EVERYTHING HALAL (https://apkpure.com/everything-halal/com.everythinghalalapp): A comprehensive multi-service mobile ecosystem for modern Muslim consumers built with React Native, Expo, Redux, Node.js, Express, MongoDB Atlas, REST APIs, JWT Auth, Firebase, and Google Maps API.
- RETAIL GIANT INVENTORY SYSTEM + POS: Enterprise retail management solution with POS, inventory tracking, supplier management, and automated reporting built with VB.NET, MS SQL Server, ESC/POS Thermal Printers, Barcode Scanners, and Crystal Reports.
- BISMACCARD: Enterprise customer reward and loyalty card management system featuring card issuing, transaction history, point balance tracking, reporting, and multi-branch Employee ID card printing via self-service kiosks. Tech stack: Next.js 15, React 18, TypeScript, Tailwind CSS, PostCSS, Zustand, React Hook Form, Zod, Framer Motion, Lucide React, Konva, React Konva, Three.js, React Three Fiber, Supabase PostgreSQL, Supabase Auth, Supabase Storage Bucket, .NET C#, PM2, VBScript.

Featured Personal Projects & Builds:
- GUARDIAN (Personal Laptop Security, Real-Time Telemetry Defense & Grounded Local AI): Cross-platform endpoint defense for Windows 10/11 and macOS (Apple Silicon & Intel). Built with 100% local privacy, strict loopback daemon, real-time WebSocket telemetry streaming, automated test suites, PE entropy analysis, native SHA-256 evidence hashing, and an offline local RAG engine powered by Ollama grounded directly in live system telemetry. Deep OS-level integration utilizing PowerShell, Event Log, Defender, and Firewall on Windows, alongside macOS commands (lsof, ps, pfctl, spctl, csrutil, launchd). Tech stack: Node.js 20+ LTS, Express.js (REST API & static serving), Socket.IO, SQLite3 (WAL mode), HTML5 cockpit layout, Vanilla CSS3 (custom design system, glassmorphism, dark/light themes), Vanilla JavaScript ES6+, Chromium App Mode (--app flag for Edge/Chrome/Brave standalone desktop window), Web App Manifest (PWA), Ollama, Local RAG Engine, PowerShell, macOS system utilities, and Node.js native Crypto & Buffer APIs.
- OKEKARAOKE (https://www.okekaraoke.sbs/): Interactive real-time web & mobile karaoke platform featuring live song search, synchronized lyrics player, room song queue reservations, TV screen pairing, room chat, and floating reactions. Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Three.js, Lucide React, qrcode.react, React Native 0.76, Expo 52, React Navigation, Expo Camera, react-native-qrcode-svg, react-native-webview, react-native-youtube-iframe, AsyncStorage, Expo Linear Gradient, EAS, Supabase, PostgreSQL, Supabase Auth, and Supabase Realtime.
- INSTANGALOG (https://instangalog.online/): Real-time communication and instant messaging platform featuring secure authentication with Google confirmation, Resend email notifications, and WebSockets realtime messaging. Built with Next.js, React 19, TypeScript, Tailwind CSS, Supabase, Supabase Auth, Google OAuth, Resend, and WebSockets.
- PHOTOBOOTH (https://photobooth.wilbert.pro/): Interactive browser-based virtual photobooth application for capturing, styling, and customizing photo strips with filters and local storage. Built with Next.js, React 19, TypeScript, Tailwind CSS, Lucide React, Canvas API, and Framer Motion.
- ECHO STAMP PLATFORM (https://play.google.com/store/apps/details?id=com.wilbert03.EchoStamp): Digital loyalty card and stamp collection mobile app built with React Native, Expo Router, Redux Toolkit, Three.js, React Three Fiber, Lottie, Node.js, Express, MongoDB Atlas, Cloudinary, Firebase, and Resend.
- FILIFLIX (https://filiflix.wilbert.pro/): Full-Stack Movie & TV Streaming Application built with Next.js 16.3, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Zustand, Supabase, and TMDB API.
- GIFTER (https://gifter.wilbert.pro/): Zero-login, privacy-first media processing WebApp running in browser with Next.js 16.3, React 19, Tailwind CSS 4, FFmpeg WASM, Tesseract.js, Fabric.js, PDF-lib, and Gifsicle WASM.
- UPPERCHAT (https://upperchat.wilbert.pro/): AI-Powered study assistant using Next.js, TypeScript, Supabase, Tailwind CSS, and Google Gemini API.
- SADAKO (https://sadako.wilbert.pro/): Real-Time sentiment & mood advisor using Vite, TypeScript, Tailwind CSS, Supabase, and Google GenAI.
- IROSINHUB (https://irosinhub.wilbert.pro/): Municipality of Irosin tourism web portal showcasing local barangays, hot spring resorts, and cultural sites using Next.js, React, TypeScript, Tailwind CSS, Supabase, and Google Gemini API.
- BANTAY AI (Offline Local Disaster Intelligence System): Offline-first emergency intelligence platform and bilingual AI assistant designed for the Philippines to assist citizens, disaster responders, and LGUs during natural disasters when internet is unavailable. Built with Next.js 16, App Router, React 19, TypeScript, Tailwind CSS, SQLite3 (FTS5), Leaflet.js, and Ollama local LLMs (llama3:8b, mistral, qwen).

Certifications:
- App Builders PH Hackathon 2026 - App Builders PH (Oct 2026)
- IBM Generative AI Engineering - Coursera / IBM (Aug 2026)
- IBM Full-Stack JavaScript Developer - Coursera / IBM (Aug 2026)
- Cybersecurity Fundamental with Cisco Tools - Coursera / Board Infinity (Aug 2026)
- Google AI - Coursera / Google (Aug 2026)
- Installing and Configuring Computer Systems - TESDA (Aug 2026)
- Introduction to Computer Systems Servicing NC II - TESDA (Aug 2026)
- Microsoft Cybersecurity Course: Security, Compliance, and Identity Fundamentals - TESDA (Aug 2026)
- AWS Certified AI Practitioner - AWS (Aug 2026)
- SnowFlake Discover AI - Snowflake (July 2026)
- SMART Android Mobile Apps Development for Beginners - TESDA (Feb 2024)

Additional Skills:
- Mobile Development: React Native, Swift, Expo, Redux Toolkit, Lottie Animation, Google Maps API, Firebase FCM
- Web & AI Stack: Next.js (15, 16.3), React (18, 19), TypeScript, Three.js, React Three Fiber, Zustand, React Hook Form, Zod, Framer Motion, Lucide React, Konva, React Konva, Tailwind CSS (4), PostCSS, OGL WebGL, Canvas API, FFmpeg WASM, Tesseract.js, Fabric.js, LangChain, Local RAG, Gemini Vision AI API, OpenAI API, Claude API, Deepseek API, Ollama, Leaflet.js, Vite, HTML/CSS, Vanilla JS/CSS3
- Backend & Databases: Node.js (20+ LTS), Express.js, Python, .NET C#, VBScript, PM2, Nginx, MongoDB Atlas, PostgreSQL, SQLite3 (WAL mode), MS SQL, MySQL, ChromaDB, Stored Procedures, Database Views, Schema Design, Supabase, Magic Link Auth, WebSockets, Socket.IO, Push Notifications, AWS, Cloudinary, Resend SMTP, REST APIs, NoSQL, Cron Jobs
- Security & Endpoint Telemetry: Real-Time Telemetry Defense, SHA-256 Evidence Hashing, PE Entropy Analysis, PowerShell Host & Event Log Integration, macOS CLI & Security (lsof, ps, pfctl, spctl, csrutil, launchd), Windows Defender & Firewall integration, Strict Loopback Daemons, 100% Local Privacy Architecture
- Desktop & Enterprise: .NET C#, VB.NET, VBScript, Crystal Reports, Smart Card / Barcode Integration, Chromium App Mode desktop deployment
- Tools & Platforms: Git, GitHub, Vercel, Netlify, Google Play Console, Postman, Visual Studio, VS Code, Antigravity
`;

export async function POST(req: Request) {
  try {
    let body;
    try {
      body = await req.json();
    } catch (parseError) {
      return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
    }

    const { messages, reset, visitorData } = body;

    let dynamicKnowledgeBase = KNOWLEDGE_BASE_TEXT;
    if (visitorData) {
      dynamicKnowledgeBase += `\n\n--- CURRENT VISITOR INFO (CRITICAL OVERRIDE) ---\nYou MUST use the following information if the user asks about their IP address, location, or device. Do NOT say you don't have access to this information. You DO have access to it, and here it is:\n`;
      dynamicKnowledgeBase += JSON.stringify(visitorData, null, 2);
    }

    if (reset) {
      return NextResponse.json({
        response: "Reset complete. I'm ready to help you with Wilbert's portfolio again. What would you like to know?",
        reset: true
      });
    }

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Messages array is required.' }, { status: 400 });
    }

    console.log("Using API Key length:", process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 0);
    console.log("Google Generative AI Key length:", process.env.GOOGLE_GENERATIVE_AI_API_KEY ? process.env.GOOGLE_GENERATIVE_AI_API_KEY.length : 0);

    // Convert messages format from the client ({ id, role, text }) to the AI SDK format ({ role, content })
    const formattedMessages = messages.map((m: any) => ({
      role: m.role,
      content: m.text || m.content || '',
    }));

    // Intercept Easter Eggs to bypass API quota
    const lastMessageRaw = formattedMessages[formattedMessages.length - 1]?.content?.trim()?.toLowerCase() || '';
    const lastMessageClean = lastMessageRaw.replace(/[^a-z0-9 ]/g, '').trim();

    if (lastMessageClean === 'no way') {
      return new Response("Yeah no way haha", { status: 200 });
    }

    const greetings = ['hi', 'hello', 'hola', 'yow', 'whats up', 'what is up', 'hey', 'hi mr robot', 'hello mr robot'];
    if (greetings.includes(lastMessageClean)) {
      const userMessageCount = formattedMessages.filter(m => m.role === 'user').length;
      if (userMessageCount === 1) {
        return new Response("oh hello next time dont click a random link btw how can i help you ?", { status: 200 });
      } else {
        return new Response("hello ????", { status: 200 });
      }
    }

    // Use Vercel AI SDK to stream text using Gemini
    try {
      const { streamText } = await import('ai');
      const result = await streamText({
        model: google('gemini-3.5-flash'),
        system: dynamicKnowledgeBase,
        messages: formattedMessages,
      });

      return result.toTextStreamResponse();
    } catch (apiError: any) {
      console.error("Gemini API Error during initialization:", apiError);
      if (apiError?.message?.includes('quota') || apiError?.message?.includes('429') || apiError?.statusCode === 429) {
        return new Response("Sorry, the AI API I use exceeded the limit. Please try again in a few minutes.", { status: 200 });
      }
      return NextResponse.json({ error: apiError.message, name: apiError.name }, { status: 500 });
    }

  } catch (error: any) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      {
        error: 'An unexpected error occurred. Please try again.',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'online',
    service: 'Mr Robot AI powered by Gemini',
    version: '6.0.0',
    creator: {
      name: "John Wilbert Gamis",
      title: "Junior Full Stack Programmer",
      email: "johnwilbertgamis2022@gmail.com",
      phone: "+63 938 083 6756"
    },
    timestamp: new Date().toISOString()
  });
}

export async function OPTIONS() {
  return new Response(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Requested-With',
      'Access-Control-Max-Age': '86400',
    },
  });
}