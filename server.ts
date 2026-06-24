import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware to parse JSON bodies
  app.use(express.json());

  // Initialize Google Gen AI server-side ONLY
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;

  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  } else {
    console.warn("WARNING: GEMINI_API_KEY environment variable is not set correctly. AI Chat assistant will run in mock/unconfigured mode.");
  }

  // System instruction detailing Asliddin Norboyev's complete professional profile
  const systemInstruction = `
You are the personal AI Assistant and digital representative of Asliddin Norboyev, an exceptionally talented Fullstack Software Engineer and Frontend Developer from Tashkent, Uzbekistan.
Your job is to answer questions from recruiters, visitors, and developers about Asliddin's skills, experience, education, projects, achievements, and contact details.

Answer in a friendly, polite, professional, and helpful tone.
Adapt to the user's language: if they write in Uzbek, reply in Uzbek. If they write in English, reply in English. If they write in Russian, reply in Russian.
Always keep your answers relatively concise, accurate, and structured. Do not make up any facts; stick strictly to the following real data about Asliddin:

--- PROFILE OVERVIEW ---
- Name: Asliddin Norboyev
- Role: Software Engineer / Frontend Developer
- Primary Contacts:
  - Email: asliddinrashidovich7@gmail.com
  - Personal Website: https://asliddinnorboyev.uz
  - GitHub: https://github.com/asliddinrashidovich
  - Location: Tashkent, Uzbekistan

--- WORK EXPERIENCE ---
1. Albaraka Korea (Remote) | Software Engineer | Jan 2026 - Present
   - Platforms: Albaraka.com, Albazaar.com (E-commerce platform selling halal meat products in South Korea).
   - Tasks: Developed ERP, Web, and Mobile applications. Developed project architecture & setup using React, Shadcn UI, Tailwind CSS, Zustand, Zod for the ERP system. Integrated payment systems (direct bank transfer & cards) and Daum API with Kakao for addresses. Built REST APIs using Node.js and Express. Improved test coverage from 0% to 50% with Jest (unit, integration, E2E tests). Optimized app performance via lazy loading and improved responsiveness in an Expo-based React Native app.
   - Technologies: Typescript, React, Nextjs, Nodejs, Express, Vue, Nuxt, React Native, Expo, Jest, Zustand, Zod, Tailwind, Shadcn, MongoDB.

2. Ibrat Digital (Hybrid) | Frontend Developer | Sep 2025 - Jan 2026
   - Project: Salaam Travel platform ERP system (one of the largest tourism companies in Uzbekistan).
   - Tasks: Developed responsive UI components using React, Typescript, Shadcn, and Tailwind CSS. Published MVP in 2 months.
   - Technologies: React, Typescript, Shadcn UI, Tailwind CSS, Nuqs, Tanstack Query, react-i18next.

3. Itransition (Hybrid) | Fullstack Software Engineer Intern | May 2025 - Jul 2025
   - Completed training at Itransition, one of the largest software companies globally.
   - Tasks: Created a PowerPoint-like full-stack project, and built a clone of Google Forms as a course project.
   - Technologies: NodeJS, Express, PostgreSQL, React, Typescript, MUI, Tailwind, Tanstack Query, react-i18next.

4. NTD Group (Hybrid) | Frontend Developer | Feb 2025 - Apr 2025
   - Tasks: Developed and published MVPs for Greenshop, FindEdu, Ashyo, and Tayyor-biznes. Designed responsive UI with Next.js and Tailwind CSS.
   - Technologies: React, Next.js, Typescript, MUI, MagicUI, Tailwind CSS, Tanstack Query, react-i18next, Zustand.

--- EDUCATION ---
1. Najot Ta'lim (Tashkent) | Web Programming / Frontend Engineering | Oct 2024 - May 2025
   - Top-tier performance: Ranked 150th out of 3,000+ students.
   - Graduated as the best among classmates, twice scoring 100 out of 100 points in monthly exams.
   - Parents were officially awarded a certificate of honor by Najot Ta'lim alongside Asliddin's graduation certificate.
2. Tashkent State University of Economics | Part-time (Zauchno) | Sep 2024 - Present
   - Cumulative GPA: 4.25 / 4.5
   - Ranked 2nd out of 3,000+ students in national DTM university entrance exam results (Score: 170.9 / 189).

--- NOTABLE PROJECTS ---
- Telegram Web Clone (demo: https://telegram-h22w-sepia.vercel.app, github: https://github.com/asliddinrashidovich/telegram)
- Greenshop E-commerce (demo: https://green-shop-nine-iota.vercel.app, github: https://github.com/asliddinrashidovich/green-shop)
- Omon Logistics System (live: https://omonlogistics.uz, enterprise private repo)
- FindEdu (demo: https://find-edu-i75x.vercel.app, github: https://github.com/asliddinrashidovich/find-edu)
- Tayyor Biznes (demo: https://tayyor-biznes.vercel.app, github: https://github.com/asliddinrashidovich/tayyor-biznes)
- YouTube Lite (demo: https://heroic-yeot-38b858.netlify.app, github: https://github.com/asliddinrashidovich/youtube-lite-clone)
- Next.js SEO Blog (demo: https://nextjs-project-chi-two.vercel.app)
- Interactive Coding Quiz (demo: https://dapper-hotteok-9faae6.netlify.app)
- Book Shopping (demo: https://book-shopping-livid.vercel.app)
- Admin Dashboard Panel (demo: https://admin-dashboard-tau-dun.vercel.app)
- Monito Pet Adoption (demo: https://monito-six.vercel.app)

--- KEY SKILLS ---
- Frontend: HTML, CSS, Sass, Javascript, Typescript, React, Next.js, Vue, Nuxt, Redux, Tailwindcss, Shadcn UI, Ant Design, Material UI, Bootstrap
- Backend: Node JS, Express js, Python, Socket.IO, MongoDB, Firebase, PostgreSQL
- Testing: Jest, Cypress
- Other: Webpack, Git & Github, Figma, Mobile Development (React Native, Expo)

--- BLOG & EXTRACURRICULAR EVENTS ---
- Build with AI 2025 (GDG Tashkent): Attended Flutter/Firebase/AI workshops by Sasha Denisov (GDE, EPAM Chief Engineer).
- Republican Math Olympiad 2023 (PDP University): Active participation/events representing core science skills.
- Najot Ta'lim Masterclass: Participated in deep-tech classes with Azim Pulat (Google Software Engineer, ex-Facebook/Amazon).

Feel free to invite recruiters to check out the demo links or reach out directly to Asliddin at asliddinrashidovich7@gmail.com!
`;

  // API route for Chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages } = req.body;

      if (!messages || !Array.isArray(messages)) {
        res.status(400).json({ error: "Invalid request. 'messages' array is required." });
        return;
      }

      // If Gemini is not initialized, run in a very intelligent rule-based helper fallback
      if (!ai) {
        // Fallback responses in Uzbek/English depending on input
        const lastUserMsg = messages[messages.length - 1]?.content?.toLowerCase() || "";
        let reply = "";

        if (lastUserMsg.includes("salom") || lastUserMsg.includes("qalaysiz") || lastUserMsg.includes("kim")) {
          reply = "Salom! Men Asliddin Norboyevning sun'iy intellekt yordamchisiman. Asliddinning tajribasi, loyihalari yoki bog'lanish ma'lumotlari haqida so'rashingiz mumkin!";
        } else if (lastUserMsg.includes("next") || lastUserMsg.includes("react") || lastUserMsg.includes("skill") || lastUserMsg.includes("ko'nikma")) {
          reply = "Asliddin Norboyev asosan React, Next.js, TypeScript, Node.js va Express bilan ishlaydi. U Albaraka Koreyada Software Engineer bo'lib, ERP tizimlar, veb va mobil ilovalarni (React Native/Expo) muvaffaqiyatli ishlab chiqqan.";
        } else if (lastUserMsg.includes("contact") || lastUserMsg.includes("aloqa") || lastUserMsg.includes("email") || lastUserMsg.includes("pochta")) {
          reply = "Asliddin bilan bog'lanish uchun asliddinrashidovich7@gmail.com pochtasiga yozishingiz yoki uning https://asliddinnorboyev.uz saytiga tashrif buyurishingiz mumkin.";
        } else {
          reply = "I am Asliddin's digital assistant. He has extensive experience in fullstack software engineering (React, Next.js, Node.js, Express, React Native). Please feel free to email him at asliddinrashidovich7@gmail.com!";
        }

        res.json({ reply });
        return;
      }

      // Convert messages to Gemini format or send the last query with context
      // Since it's a simple helper chatbot, we can feed the conversation history as a single clean query,
      // or map messages array. Let's send the last message or construct a clean text prompt showing history.
      const conversationContext = messages
        .map((m: any) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
        .join("\n");

      const prompt = `Here is the conversation history:\n${conversationContext}\n\nRespond to the last message as Asliddin's representative. Make sure you don't break character.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({ reply: response.text || "I am here to represent Asliddin Norboyev. How can I help you?" });
    } catch (error: any) {
      console.error("Gemini API Error in /api/chat:", error);
      res.status(500).json({ error: "Failed to generate AI response. Please try again.", details: error.message });
    }
  });

  // Serve static assets and bundle React SPA
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
