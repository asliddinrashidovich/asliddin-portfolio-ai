import React from 'react';

export interface BlogItem {
  title: string;
  paragraph: React.ReactNode;
  profile_img: string;
  main_img: string;
  author: string;
  date?: string;
  tags?: string[];
}

export interface EducationItem {
  duration: string;
  title: string;
  location: string;
  paragraph: string;
}

export interface ExperienceItem {
  duration: string;
  company: string;
  location: string;
  job: string;
  paragraph: string;
}

export interface PortfolioItem {
  title: string;
  description: string;
  demo: string;
  github: string;
  img: string;
  tags: string[];
}

export interface SkillItem {
  title: string;
  category: 'frontend' | 'backend' | 'testing' | 'other';
  iconName: string;
}

export const blogData: BlogItem[] = [
  {
    title: "@gdg_tashkent",
    paragraph: (
      <p className="text-gray-300 leading-relaxed text-sm">
        ✨ That’s a wrap on Build with AI 2025 in{" "}
        <a target="_blank" rel="noopener noreferrer" href="https://t.me/gdgtashkent" className="text-blue-400 hover:underline font-semibold">
          GDG Tashkent
        </a>!{" "}
        <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/aleks-denisov" className="text-blue-400 hover:underline font-semibold">
          Sasha Denisov
        </a>, Chief Software Engineer at{" "}
        <a target="_blank" rel="noopener noreferrer" href="https://www.epam.com" className="text-blue-400 hover:underline font-semibold">
          EPAM
        </a> and Google Developer Expert in Flutter, Dart, Firebase, and AI, shared his practical insights on building Mobile and Web Apps with GenAI tools.{" "}
        <span className="text-blue-400 font-medium">#gdg_tashkent</span>{" "}
        <a target="_blank" rel="noopener noreferrer" href="https://t.me/gdgtashkent" className="text-blue-400 hover:underline">
          @gdg_tashkent
        </a>!
      </p>
    ),
    profile_img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    main_img: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&q=80&w=800",
    author: "Asliddin Norboyev",
    date: "May 2025",
    tags: ["GDG Tashkent", "AI Tools", "Flutter"]
  },
  {
    title: "@pdp_university",
    paragraph: (
      <p className="text-gray-300 leading-relaxed text-sm">
        🏆 Republican Mathematics Olympiad — 2023. <br/> Fevral oyida{" "}
        <a target="_blank" rel="noopener noreferrer" href="https://university.pdp.uz/uz" className="text-blue-400 hover:underline font-semibold">
          PDP University
        </a> tomonidan 10-11-sinf va litsey o'quvchilari uchun Matematikadan Respublika fan olimpiadasi o'tkazildi! G'olib va sovrindorlar — 50, 20 va 10 mln so'mlik naqd pul mukofotlari, shuningdek, 20 televizor va 10 ta noutbuk bilan taqdirlandilar!{" "}
        <span className="text-blue-400 font-medium">#pdp_olympiad</span>{" "}
        <a target="_blank" rel="noopener noreferrer" href="https://university.pdp.uz/uz" className="text-blue-400 hover:underline">
          @pdp_university
        </a>!
      </p>
    ),
    profile_img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    main_img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800",
    author: "Asliddin Norboyev",
    date: "Feb 2023",
    tags: ["Olympiad", "Mathematics", "PDP"]
  },
  {
    title: "@najot_talim",
    paragraph: (
      <p className="text-gray-300 leading-relaxed text-sm">
        ✨ Najot Ta'limda super masterclass. Master-klass mehmoni Facebook, Amazon kabi kompaniyalarda ishlagan va hozir Google'da faoliyat yuritayotgan{" "}
        <a target="_blank" rel="noopener noreferrer" href="https://t.me/lazyprogrammer" className="text-blue-400 hover:underline font-semibold">
          Azim Pulat
        </a> bo'ldi. Yosh dasturchilar va bu sohaga endi qadam qo'yayotgan o'quvchilar master-klassda yangi bilimlarga ega bo'lishdi.{" "}
        <span className="text-blue-400 font-medium">#azim_pulat</span>{" "}
        <a target="_blank" rel="noopener noreferrer" href="https://t.me/najottalim" className="text-blue-400 hover:underline">
          @najot_talim
        </a>!
      </p>
    ),
    profile_img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
    main_img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800",
    author: "Asliddin Norboyev",
    date: "April 2025",
    tags: ["Masterclass", "Najot Ta'lim", "Google"]
  }
];

export const educationData: EducationItem[] = [
  {
    duration: "Oct 2024 - May 2025",
    title: "Najot Ta'lim",
    location: "Tashkent",
    paragraph: "• Student ranking: 150/3000\n• I took lessons in web programming from professional teachers, and I learned all the necessary knowledge for Frontend engineering. We developed many projects with developers in this course and I improved my soft skills and hard skills.\n• I graduated from this 8-month course as the best among my classmates, twice getting 100 out of 100 points in the monthly exams and always being first in the student rankings.\n• After completing the course, I received a certificate from Najot Talim and my parents were also awarded with a certificate."
  },
  {
    duration: "Sep 2024 - Present",
    title: "Tashkent State University of Economics",
    location: "Tashkent",
    paragraph: "• Cumulative GPA: 4.25 / 4.5\n• Student ranking in DTM test results: 2nd out of about 3,000 students (DTM score: 170.9 / 189)\n• My university is part-time (zauchno) and I study for 2 months a year. We participate in open classes, events, and laboratories in Economics at the university."
  }
];

export const experienceData: ExperienceItem[] = [
  {
    duration: "Jan 2026 - Present",
    company: "Albaraka Korea",
    location: "Remote",
    job: "Software Engineer",
    paragraph: "Albaraka.com, Albazaar.com - E-commerce platform selling halal meat products in South Korea.\n• Performed and developed ERP, Web, and Mobile applications for Albaraka.\n• Developed new components into existing internal UI package, Developed project architecture and project setup with Reactjs, Shadcn UI, Tailwind CSS, Zustand, Zod for ERP system.\n• Integrated direct bank transfer and card payment systems and Integrated daum API with Kakao for choosing address.\n• Developed backend using Node js and Express, updated controllers and modules and developed new REST APIs.\n• Improved code quality and stability with unit, integration and E2E tests in Jest and increased test coverage from 0% to 50%.\n• Optimized app performance by lazy loading components and improving responsiveness in an Expo-based React Native app.\n\nTechnologies: Typescript, React, Nextjs, Nodejs, Express, Vue, Nuxt, React Native, Expo, Unittest, Jest, Zustand, Zod, Tailwind css, Shadcn UI, MongoDB"
  },
  {
    duration: "Sep 2025 - Jan 2026",
    company: "Ibrat Digital",
    location: "Hybrid",
    job: "Frontend Developer",
    paragraph: "Project: Salaam Travel platform ERP system. One of the largest tourism companies in Uzbekistan.\n• Team size: 2 Frontend Developers, 1 Backend Developer, Project Manager\n• Developed responsive UI components using React, Typescript, Shadcn and Tailwind CSS, publishing MVP in 2 months.\n\nTechnologies: React, Typescript, Shadcn UI, Tailwind CSS, HTML, CSS, Nuqs, Tanstack query, react-i18next"
  },
  {
    duration: "May 2025 - Jul 2025",
    company: "Itransition",
    location: "Hybrid",
    job: "Fullstack Software Engineer (Internship)",
    paragraph: "Completed Software development internship training in Itransition company, one of the largest software development companies in the world.\n• Created a full stack project similar to Microsoft PowerPoint, and as a course project we built a clone of Google Forms.\n\nTechnologies: NodeJS, Express web framework, PostgreSQL, React, Typescript, MUI, Tailwind CSS, Tanstack query, react-i18next"
  },
  {
    duration: "Feb 2025 - Apr 2025",
    company: "NTD Group",
    location: "Hybrid",
    job: "Frontend Developer",
    paragraph: "Team size: 3 Frontend Developers, 1 Backend Developer\n• Developed and published MVP projects Greenshop, FindEdu, Ashyo, and Tayyor-biznes.\n• Designed and developed responsive UI components using mainly Next.js and Tailwind CSS in projects.\n\nTechnologies: React, Typescript, MUI, MagicUI, Tailwind CSS, HTML, CSS, Tanstack query, react-i18next, Zustand"
  }
];

export const portfolioBigData: PortfolioItem[] = [
  {
    title: "Telegram Clone",
    description: "Fully featured chat interface clone mirroring Telegram web features and animations.",
    demo: "https://telegram-h22w-sepia.vercel.app",
    github: "https://github.com/asliddinrashidovich/telegram",
    img: "telegram",
    tags: ["React", "Typescript", "Tailwind CSS", "Websockets"]
  },
  {
    title: "Greenshop",
    description: "E-commerce platform for ordering indoor and outdoor plants with beautiful animations and cart management.",
    demo: "https://green-shop-nine-iota.vercel.app",
    github: "https://github.com/asliddinrashidovich/green-shop",
    img: "greenshop",
    tags: ["Next.js", "Zustand", "Tailwind CSS", "Tanstack Query"]
  },
  {
    title: "Omon Logistics",
    description: "Enterprise transport & logistics monitoring platform in Uzbekistan.",
    demo: "https://omonlogistics.uz",
    github: "#",
    img: "omonlogistics",
    tags: ["React", "Tailwind CSS", "Leaflet Maps", "Responsive UI"]
  },
  {
    title: "FindEdu",
    description: "Course and educational center recommendation search engine.",
    demo: "https://find-edu-i75x.vercel.app",
    github: "https://github.com/asliddinrashidovich/find-edu",
    img: "findedu",
    tags: ["React", "Tailwind CSS", "Search & Filters", "Zustand"]
  },
  {
    title: "Tayyor Biznes",
    description: "Business planning and ready-made business catalog listing platform.",
    demo: "https://tayyor-biznes.vercel.app",
    github: "https://github.com/asliddinrashidovich/tayyor-biznes",
    img: "tayyorbiznes",
    tags: ["Next.js", "Typescript", "Tailwind CSS", "Form Validation"]
  },
  {
    title: "YouTube Lite Clone",
    description: "Lite, super-fast clone of YouTube using rapid mock APIs and lightweight player states.",
    demo: "https://heroic-yeot-38b858.netlify.app",
    github: "https://github.com/asliddinrashidovich/youtube-lite-clone",
    img: "youtubeclone",
    tags: ["React", "Tailwind CSS", "YouTube API"]
  },
  {
    title: "Next.js Blog",
    description: "SEO optimized dynamic software engineering and technology blog platform.",
    demo: "https://nextjs-project-chi-two.vercel.app",
    github: "https://github.com/asliddinrashidovich/nextjs-project",
    img: "nextjsblog",
    tags: ["Next.js", "Typescript", "Markdown", "SEO"]
  },
  {
    title: "Frontend Quiz",
    description: "Interactive UI/UX coding challenges with progress tracking, score card, and timers.",
    demo: "https://dapper-hotteok-9faae6.netlify.app",
    github: "https://github.com/asliddinrashidovich/react-projects-quiz-app",
    img: "quizapp",
    tags: ["React", "Tailwind CSS", "Quiz Engine"]
  },
  {
    title: "Book Shopping",
    description: "Online bookstore with robust search, filters, ratings, and checkout funnel.",
    demo: "https://book-shopping-livid.vercel.app",
    github: "https://github.com/asliddinrashidovich/book-shopping",
    img: "bookshopping",
    tags: ["React", "Tailwind CSS", "Context API"]
  },
  {
    title: "Netevia Industry",
    description: "Corporate industrial landing and management layout mirroring Netevia designs.",
    demo: "https://netevia-industry.netlify.app",
    github: "https://github.com/asliddinrashidovich/netevia-industry",
    img: "netevia",
    tags: ["HTML", "CSS", "Javascript", "AOS Animations"]
  },
  {
    title: "Admin Dashboard",
    description: "Comprehensive administration control panel featuring sales metrics, student tracking, and rating visualizations.",
    demo: "https://admin-dashboard-tau-dun.vercel.app",
    github: "https://github.com/asliddinrashidovich/najot-talim-5-month-imtoxon",
    img: "adminpanel",
    tags: ["React", "Recharts", "Tailwind CSS", "Datagrid"]
  },
  {
    title: "Monito",
    description: "Pet adoption catalog & boutique store featuring highly polished UI and grid structure.",
    demo: "https://monito-six.vercel.app",
    github: "https://github.com/asliddinrashidovich/Monito",
    img: "monito",
    tags: ["Next.js", "Tailwind CSS", "Responsive Grid"]
  }
];

export const portfolioMiniData: PortfolioItem[] = [
  {
    title: "Calculator",
    description: "Neumorphic glassmorphism calculator with advanced functional operators.",
    demo: "https://javascript-projects-calculator.vercel.app",
    github: "https://github.com/asliddinrashidovich/javascript-projects-calculator",
    img: "calculator",
    tags: ["HTML", "CSS", "Javascript"]
  },
  {
    title: "Dice Game",
    description: "Two-player dynamic dice game utilizing state management and real-time score accumulation.",
    demo: "https://javascript-project-mini-two-dice-game.vercel.app",
    github: "https://github.com/asliddinrashidovich/javascript-project-minidice-game",
    img: "dicegame",
    tags: ["Javascript", "CSS Grid"]
  },
  {
    title: "Expense Tracker",
    description: "Personal budget planner with local storage, chart visualizer, and categorical tagging.",
    demo: "https://javascript-projects-expense-tracker.vercel.app",
    github: "https://github.com/asliddinrashidovich/javascript-projects-expense-tracker",
    img: "expensetracker",
    tags: ["HTML", "CSS", "Javascript", "Local Storage"]
  },
  {
    title: "Movie App",
    description: "Movie searching, ranking, and details catalog connected with TMDB APIs.",
    demo: "https://movie-app-react-js-javascript.netlify.app",
    github: "https://github.com/asliddinrashidovich/samarbadriddinov-project",
    img: "movieapp",
    tags: ["React", "TMDB API", "CSS Modules"]
  },
  {
    title: "Todo List CRUD",
    description: "Interactive task board with priority sorting, search functionality, and subtask trees.",
    demo: "https://javascript-projects-todolist.vercel.app",
    github: "https://github.com/asliddinrashidovich/javascript-projects-todolist",
    img: "todolist",
    tags: ["HTML", "CSS", "Javascript", "CRUD"]
  },
  {
    title: "Rock Paper Scissors",
    description: "Interactive rock paper scissors game with rich scoreboard and winning animation effects.",
    demo: "https://roaring-paletas-0efcad.netlify.app",
    github: "https://github.com/asliddinrashidovich/javascript-projects-rock-paper-scissors-game",
    img: "rockpaperscissors",
    tags: ["Javascript", "Audio FX", "CSS Keyframes"]
  },
  {
    title: "Weather App",
    description: "Real-time weather forecaster with geo-location detection and meteorological indexes.",
    demo: "https://javascript-projects-weather-app.vercel.app",
    github: "https://github.com/asliddinrashidovich/javascript-projects-weather-app",
    img: "weatherapp",
    tags: ["Javascript", "Weather API", "Geolocation"]
  },
  {
    title: "Random User Generator",
    description: "Dynamic user profile generation interface for mock-up validation and testing.",
    demo: "https://javascript-projects-random-user.vercel.app",
    github: "https://github.com/asliddinrashidovich/react-projects-create-user",
    img: "randomuser",
    tags: ["React", "RandomUser API", "Interactions"]
  },
  {
    title: "Quote Generator",
    description: "Beautiful clean interface for searching, generating, and tweeting quotes.",
    demo: "https://javascript-projects-random-quote.vercel.app",
    github: "https://github.com/asliddinrashidovich/javascript-projects-random-quote",
    img: "quote",
    tags: ["HTML", "CSS", "Javascript", "Quotes API"]
  },
  {
    title: "Najot Talim Rating",
    description: "Student progress and rating leaderboard with score trends and batch filterings.",
    demo: "https://najot-talim-project-rating.vercel.app",
    github: "https://github.com/asliddinrashidovich/najot-talim-project-rating",
    img: "studentrating",
    tags: ["React", "Zustand", "Tailwind CSS"]
  },
  {
    title: "Todo App v5",
    description: "Advanced lightweight offline-first todo list manager.",
    demo: "https://najottalim-5-oy-todo-list.vercel.app",
    github: "https://github.com/asliddinrashidovich/najottalim-5-oy-todo-list",
    img: "todov5",
    tags: ["React", "Local Storage", "CSS Modifiers"]
  },
  {
    title: "Word Counter",
    description: "Real-time text analytics, word/character counting, and spelling density analyzer.",
    demo: "https://javascript-projects-word-counter.vercel.app",
    github: "https://github.com/asliddinrashidovich/javascript-projects-word-counter",
    img: "wordcounter",
    tags: ["HTML", "CSS", "Javascript"]
  }
];

export const skillsData: SkillItem[] = [
  { title: "Node JS", category: "backend", iconName: "nodejs" },
  { title: "Express js", category: "backend", iconName: "express" },
  { title: "React JS", category: "frontend", iconName: "react" },
  { title: "Javascript", category: "frontend", iconName: "javascript" },
  { title: "Typescript", category: "frontend", iconName: "typescript" },
  { title: "Python", category: "backend", iconName: "python" },
  { title: "Next js", category: "frontend", iconName: "nextjs" },
  { title: "Vue", category: "frontend", iconName: "vue" },
  { title: "Nuxt", category: "frontend", iconName: "nuxt" },
  { title: "Redux", category: "frontend", iconName: "redux" },
  { title: "MongoDB", category: "backend", iconName: "mongodb" },
  { title: "Firebase", category: "backend", iconName: "firebase" },
  { title: "Shadcn UI", category: "frontend", iconName: "shadcn" },
  { title: "Ant Design", category: "frontend", iconName: "antdesign" },
  { title: "Tailwindcss", category: "frontend", iconName: "tailwindcss" },
  { title: "Material UI", category: "frontend", iconName: "materialui" },
  { title: "Webpack", category: "other", iconName: "webpack" },
  { title: "Git & Github", category: "other", iconName: "git" },
  { title: "HTML", category: "frontend", iconName: "html" },
  { title: "CSS", category: "frontend", iconName: "css" },
  { title: "Bootstrap", category: "frontend", iconName: "bootstrap" },
  { title: "Sass", category: "frontend", iconName: "sass" },
  { title: "Figma", category: "other", iconName: "figma" },
  { title: "Socket.IO", category: "backend", iconName: "socketio" },
  { title: "Jest", category: "testing", iconName: "jest" },
  { title: "Cypress", category: "testing", iconName: "cypress" }
];
