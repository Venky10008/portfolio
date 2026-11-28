const UserInfo = {
    name: "Pola Venkatesh",
    role: "AI & ML Engineer",
    shortDescription: "Aspiring AI & ML Engineer passionate about building innovative solutions. Experienced in Application Development, Web Development, and Generative AI.",
    bio: "B.Tech final-year Computer Science student specializing in Artificial Intelligence and Machine Learning, with hands-on experience in application and web development through workshops and self-driven projects. Interested in software development, testing, and cybersecurity, with strong problem-solving and leadership skills.",
    location: "Khammam, Telangana, India",
    email: "anonymous23636@gmail.com",
    phone: "9866342962",
    social: {
        github: "https://github.com/Venky10008",
        linkedin: "https://www.linkedin.com/in/venkatesh-pola-8b5797238/",
        instagram: "https://www.instagram.com/im_rare_143/",
    },
    skills: [
        "Application Development",
        "Web Development",
        "FlutterFlow",
        "AI Fundamentals",
        "Generative AI",
        "Problem Solving",
        "Leadership",
        "Research Skills"
    ],
    projects: [
        {
            id: 1,
            Title: "VoiceLink AI",
            Description: "VoiceLink AI is an emotion-aware AI voice companion that talks, listens and adapts to how you feel. It offers real-time voice calls, a library of AI voices, custom personalities, voice sharing with permission controls, and full conversation history — all inside one clean dashboard.",
            Link: "https://voicelinkai.vercel.app/",
            Img: "/voicelink_ai.webp",
            TechStack: ["React.js", "Tailwind CSS", "Vite", "JavaScript (ES6+)", "Firebase", "Vercel"],
            Features: [
                "Real-time Voice Calls — natural spoken conversations with low-latency AI responses",
                "Voice Library — browse and pick the AI voice that suits the moment",
                "Personalities — shape the assistant as a friend, mentor, coach or custom persona",
                "Emotion-Aware Engine — detects tone and sentiment to adapt its replies",
                "My Voice + Permissions — record, clone and share your voice safely with access control",
                "History and Profile — revisit past conversations and manage account settings in one place"
            ]
        },
        {
            id: 2,
            Title: "Voice2Task AI",
            Description: "Voice2Task AI is an autonomous task runner that turns a plain-English command into a real action on your own machine. It drives your logged-in Chrome to send WhatsApp messages, fill web forms and repair spreadsheets, while a live dashboard streams every agent step as it happens.",
            Link: "",
            Img: "/voice2task_ai.webp",
            TechStack: ["React.js", "TanStack Router", "Vite", "Tailwind CSS", "TypeScript", "Python", "FastAPI", "Playwright"],
            Features: [
                "Browser Automation — runs real tasks on live websites using your existing Chrome profile and logins",
                "WhatsApp Web Automation — compose and send a message to a contact by name, with retry and verification",
                "Spreadsheet Repair — detects numbers and dates stored as text plus rows shifted by a column, then writes a corrected copy",
                "Live Step Streaming — every agent action is pushed over Server-Sent Events as it happens, not after it finishes",
                "Single API Surface — three endpoints (/api/session_id, /api/chat, /api/stop) and the frontend talks to nothing else",
                "Local-First Design — the agent runs on your machine and reuses sessions you already have, with no QR re-scan"
            ]
        },
        {
            id: 3,
            Title: "HireLocal AI",
            Description: "AI-Powered Platform to Find Trusted Local Workers Across India. Developed for FlowZint AI Hackathon 2026. Understands home problems via text or photo, analyzes severity, provides DIY fixes or matches verified local workers near you. Supports multiple Indian languages with AI chat-based worker registration.",
            Link: "https://hirelocal-ai.vercel.app/",
            Img: "/hirelocal_ai.webp",
            TechStack: ["React.js", "Tailwind CSS", "Vite", "JavaScript (ES6+)", "AI Integration", "Firebase", "Google Places API"],
            Features: [
                "Smart AI Problem Analysis — describe issues in any Indian language or upload a photo",
                "DIY Solutions for small problems with step-by-step fix instructions and cost estimates",
                "Professional Worker Matching with verified profiles and AI-generated cost estimates",
                "Smart Fallback System — checks Firebase first, falls back to Google Places API",
                "AI Worker Registration — workers register via friendly AI chat in Hindi, Telugu, or English",
                "Multilingual Support — works in English, Hindi, Telugu, Tamil, Kannada, Malayalam, Bengali, Marathi"
            ]
        },
        {
            id: 4,
            Title: "Opportunity India",
            Description: "Opportunity India is a hyperlocal platform that helps students and job seekers discover opportunities in their city. It highlights jobs, hackathons, government notifications, free courses, and startup events through a clean and mobile-friendly web interface.",
            Link: "https://opportunity-india.netlify.app/",
            Img: "/opportunity_india.webp",
            TechStack: ["React.js", "Tailwind CSS", "Vite", "JavaScript (ES6+)", "Responsive UI Design"],
            Features: [
                "City-focused search experience to quickly find nearby opportunities",
                "Dedicated sections for jobs, hackathons, and government updates",
                "Curated free courses and startup event listings for learners",
                "Modern hero section with clear call-to-action and easy navigation",
                "Fully responsive layout optimized for desktop and mobile devices",
                "Clean visual design built for readability and quick exploration"
            ]
        }
    ],
    certificates: [
        {
            id: 1,
            Img: "/1.webp"
        },
        {
            id: 2,
            Img: "/2.webp"
        },
        {
            id: 3,
            Img: "/google_introduction_certificate.webp"
        },
        {
            id: 4,
            Img: "/4.webp"
        },
        {
            id: 6,
            Img: "/6.webp"
        },
        {
            id: 7,
            Img: "/tcs_ion_certificate.webp"
        },
        {
            id: 8,
            Img: "/ibm_skillsbuild_certificate.webp"
        }
    ]
};

export default UserInfo;
