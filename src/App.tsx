import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Terminal, 
  Mail, 
  Github, 
  ExternalLink, 
  GraduationCap, 
  Briefcase, 
  BookOpen, 
  Search, 
  Filter, 
  Code, 
  Award, 
  CheckCircle, 
  Smartphone, 
  Globe, 
  ArrowRight, 
  Cpu, 
  MessageSquare, 
  Send, 
  ChevronDown, 
  Trophy, 
  Building,
  MapPin,
  Calendar,
  Layers,
  ArrowUpRight,
  UserCheck,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  blogData, 
  educationData, 
  experienceData, 
  portfolioBigData, 
  portfolioMiniData, 
  skillsData,
  PortfolioItem,
  SkillItem
} from './data';

export default function App() {
  // Navigation active section
  const [activeTab, setActiveTab] = useState<'all' | 'big' | 'mini'>('all');
  const [skillFilter, setSkillFilter] = useState<'all' | 'frontend' | 'backend' | 'testing' | 'other'>('all');
  const [projectSearch, setProjectSearch] = useState('');
  const [skillSearch, setSkillSearch] = useState('');
  
  // Interactive Code IDE Workspace State
  const [ideTab, setIdeTab] = useState<'intro.ts' | 'experience.json' | 'education.json'>('intro.ts');

  // Experience expanding details state
  const [expandedExperience, setExpandedExperience] = useState<number[]>([0]); // First one open by default

  // AI Chat Bot state
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([
    { 
      role: 'assistant', 
      content: "Assalomu alaykum! Men Asliddinning raqamli AI yordamchisiman. Uning tajribasi, loyihalari va ko'nikmalari haqida so'rang, sizga istalgan tilda (Uzbek, English, Russian) javob bera olaman!" 
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Suggestion questions for recruiter chat
  const suggestions = [
    "Next.js tajribasi bormi?",
    "Najot Ta'lim natijalari qanday?",
    "Albaraka Koreyadagi loyihalari?",
    "Siz bilan qanday bog'lanish mumkin?"
  ];

  // Auto-scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isChatLoading]);

  // Handle toggle expanded experience
  const toggleExperience = (index: number) => {
    if (expandedExperience.includes(index)) {
      setExpandedExperience(expandedExperience.filter(i => i !== index));
    } else {
      setExpandedExperience([...expandedExperience, index]);
    }
  };

  // Filter projects
  const filteredProjects = [...portfolioBigData, ...portfolioMiniData].filter(project => {
    // Tab filter
    if (activeTab === 'big' && !portfolioBigData.some(p => p.title === project.title)) return false;
    if (activeTab === 'mini' && !portfolioMiniData.some(p => p.title === project.title)) return false;
    
    // Search filter
    const matchesSearch = 
      project.title.toLowerCase().includes(projectSearch.toLowerCase()) ||
      project.description.toLowerCase().includes(projectSearch.toLowerCase()) ||
      project.tags.some(t => t.toLowerCase().includes(projectSearch.toLowerCase()));
      
    return matchesSearch;
  });

  // Filter skills
  const filteredSkills = skillsData.filter(skill => {
    if (skillFilter !== 'all' && skill.category !== skillFilter) return false;
    if (skillSearch && !skill.title.toLowerCase().includes(skillSearch.toLowerCase())) return false;
    return true;
  });

  // Send message to Gemini AI Twin
  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isChatLoading) return;
    
    const newMessages = [...chatMessages, { role: 'user' as const, content: text }];
    setChatMessages(newMessages);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ messages: newMessages }),
      });
      
      const data = await response.json();
      if (data.reply) {
        setChatMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
      } else {
        setChatMessages(prev => [...prev, { role: 'assistant', content: "Kechirasiz, javob olishda muammo yuzaga keldi. Pochtadan bog'lanib ko'rishingiz mumkin: asliddinrashidovich7@gmail.com." }]);
      }
    } catch (err) {
      console.error(err);
      setChatMessages(prev => [...prev, { role: 'assistant', content: "Kechirasiz, tarmoq xatosi yuz berdi. Pochtadan bog'lanib ko'rishingiz mumkin: asliddinrashidovich7@gmail.com." }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Direct Contact Submit (local simulator + visual feedback)
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    
    // Simulate beautiful feedback
    setContactSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', email: '', message: '' });
    }, 4000);
  };

  // Dynamic aesthetic gradient backgrounds for custom mockup illustration cards
  const getProjectIllustration = (title: string, tags: string[]) => {
    const mainTag = tags[0] || 'React';
    let gradient = 'from-blue-600 to-indigo-900';
    let iconSymbol = <Code className="w-10 h-10 text-white" />;

    if (title.toLowerCase().includes('telegram')) {
      gradient = 'from-sky-500 to-blue-800';
      iconSymbol = <MessageSquare className="w-12 h-12 text-white/90" />;
    } else if (title.toLowerCase().includes('green')) {
      gradient = 'from-emerald-500 to-teal-900';
      iconSymbol = <Layers className="w-12 h-12 text-white/90" />;
    } else if (title.toLowerCase().includes('omon') || title.toLowerCase().includes('logistic')) {
      gradient = 'from-amber-500 to-orange-800';
      iconSymbol = <Globe className="w-12 h-12 text-white/90" />;
    } else if (title.toLowerCase().includes('edu')) {
      gradient = 'from-violet-500 to-purple-900';
      iconSymbol = <GraduationCap className="w-12 h-12 text-white/90" />;
    } else if (title.toLowerCase().includes('biznes')) {
      gradient = 'from-rose-500 to-red-900';
      iconSymbol = <Trophy className="w-12 h-12 text-white/90" />;
    } else if (title.toLowerCase().includes('youtube')) {
      gradient = 'from-red-600 to-stone-900';
      iconSymbol = <Smartphone className="w-12 h-12 text-white/90" />;
    } else if (title.toLowerCase().includes('dashboard') || title.toLowerCase().includes('admin')) {
      gradient = 'from-indigo-600 to-cyan-900';
      iconSymbol = <Cpu className="w-12 h-12 text-white/90" />;
    } else if (title.toLowerCase().includes('quiz')) {
      gradient = 'from-cyan-500 to-blue-900';
      iconSymbol = <Award className="w-12 h-12 text-white/90" />;
    } else if (title.toLowerCase().includes('calc')) {
      gradient = 'from-stone-700 to-slate-900';
      iconSymbol = <Terminal className="w-12 h-12 text-white/90" />;
    }

    return (
      <div className={`relative w-full h-44 bg-gradient-to-br ${gradient} flex flex-col justify-between p-4 overflow-hidden rounded-t-xl group`}>
        {/* Abstract grids and lights */}
        <div className="absolute inset-0 bg-grid-bg opacity-30 group-hover:scale-110 transition-transform duration-700"></div>
        <div className="absolute top-10 right-10 w-24 h-24 rounded-full bg-white/10 blur-xl"></div>
        
        {/* Micro browser controls */}
        <div className="flex gap-1.5 z-10">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-white/20"></span>
        </div>

        {/* Center graphics */}
        <div className="flex items-center gap-3 z-10 my-auto">
          <div className="p-3 rounded-lg bg-black/20 backdrop-blur-md">
            {iconSymbol}
          </div>
          <div>
            <h4 className="text-white font-semibold tracking-wide text-md">{title}</h4>
            <p className="text-white/75 text-xs font-mono">{mainTag}</p>
          </div>
        </div>

        {/* Floating elements */}
        <div className="flex justify-between items-center z-10">
          <div className="flex gap-1">
            {tags.slice(0, 2).map((t, i) => (
              <span key={i} className="text-[10px] font-mono text-white/80 bg-white/10 px-1.5 py-0.5 rounded">
                {t}
              </span>
            ))}
          </div>
          <span className="text-[9px] text-white/50 font-mono">asliddin.dev</span>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] font-sans relative select-none">
      {/* Visual background ambient blobs */}
      <div className="absolute top-0 left-1/4 w-[40rem] h-[40rem] rounded-full bg-blue-900/5 blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute top-[800px] right-1/4 w-[35rem] h-[35rem] rounded-full bg-zinc-900/10 blur-[120px] -z-10 pointer-events-none"></div>
      <div className="absolute bottom-[200px] left-1/3 w-[30rem] h-[30rem] rounded-full bg-blue-900/5 blur-[120px] -z-10 pointer-events-none"></div>

      {/* Decorative Grid Line BG */}
      <div className="absolute inset-0 grid-bg opacity-[0.25] pointer-events-none -z-20"></div>

      {/* Modern floating Navbar */}
      <header className="sticky top-4 z-50 max-w-7xl mx-auto px-4">
        <nav className="bg-[#121214]/85 backdrop-blur-md border border-white/5 rounded-2xl px-6 py-3.5 flex justify-between items-center transition-all duration-300 shadow-xl shadow-black/50">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center font-bold text-white shadow-inner">
              A
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">
              asliddin.dev
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
            <a href="#about" className="hover:text-blue-400 transition-colors">Overview</a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">Skills</a>
            <a href="#experience" className="hover:text-blue-400 transition-colors">Experience</a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">Projects</a>
            <a href="#blog" className="hover:text-blue-400 transition-colors">Blog</a>
            <a href="#ask-ai" className="hover:text-blue-400 transition-colors flex items-center gap-1.5 text-blue-400 font-semibold bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Ask AI Twin
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-white/5 text-white/80 border border-white/10">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Remote Available
            </span>
            <a 
              href="#ask-ai" 
              className="bg-white hover:bg-zinc-200 text-black font-semibold text-xs px-5 py-2.5 rounded-lg transition-all shadow-md hidden sm:block"
            >
              Contact Me
            </a>
          </div>
        </nav>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        
        {/* Section: Hero Banner */}
        <section id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-4 pb-20">
          <div className="lg:col-span-7 flex flex-col space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono tracking-wider text-blue-400 bg-blue-500/10 px-3 py-1 rounded-md border border-blue-500/20 uppercase">
                ✦ Software Engineer
              </span>
              <span className="text-xs font-mono tracking-wider text-white/50 bg-white/5 px-3 py-1 rounded-md border border-white/10 uppercase">
                ✦ Tashkent, Uzbekistan
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-display font-extrabold tracking-tight text-white leading-tight">
              Asliddin <br />
              <span className="text-blue-400">
                Norboyev
              </span>
            </h1>

            <p className="text-lg text-white/70 leading-relaxed max-w-2xl">
              I am a results-driven <strong className="text-white font-semibold font-sans">Fullstack Software Engineer</strong> specialized in React, Next.js, Node.js, and Expo. Known for graduating <strong className="text-white font-semibold">best in class</strong> at Najot Ta'lim and optimizing enterprise architectures, I focus on building high-performance, robust ERP systems and slick user-centric web applications.
            </p>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              <div className="glass-panel p-4 rounded-xl border border-white/5 shadow-inner">
                <p className="text-2xl font-display font-bold text-blue-400">2nd</p>
                <p className="text-[11px] font-mono text-white/40 uppercase tracking-wider mt-1">DTM Rank / 3K</p>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/5 shadow-inner">
                <p className="text-2xl font-display font-bold text-white">4.25</p>
                <p className="text-[11px] font-mono text-white/40 uppercase tracking-wider mt-1">GPA / TSUE</p>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/5 shadow-inner">
                <p className="text-2xl font-display font-bold text-blue-400">24+</p>
                <p className="text-[11px] font-mono text-white/40 uppercase tracking-wider mt-1">Projects Built</p>
              </div>
              <div className="glass-panel p-4 rounded-xl border border-white/5 shadow-inner">
                <p className="text-2xl font-display font-bold text-white">50%</p>
                <p className="text-[11px] font-mono text-white/40 uppercase tracking-wider mt-1">Test Cov. ERP</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-6">
              <a 
                href="#projects" 
                className="bg-white hover:bg-zinc-200 text-black font-semibold px-6 py-3.5 rounded-lg flex items-center gap-2 transition-all shadow-md group duration-200"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#ask-ai" 
                className="bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold px-6 py-3.5 rounded-lg flex items-center gap-2 transition-all duration-200"
              >
                <Sparkles className="w-4 h-4 text-blue-400" />
                Ask my AI Assistant
              </a>
              <div className="flex items-center gap-4 pl-2 mt-2 sm:mt-0">
                <a href="https://github.com/asliddinrashidovich" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors" title="GitHub">
                  <Github className="w-6 h-6" />
                </a>
                <a href="mailto:asliddinrashidovich7@gmail.com" className="text-gray-400 hover:text-white transition-colors" title="Email">
                  <Mail className="w-6 h-6" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Interactive Developer Workspace Mockup */}
          <div className="lg:col-span-5 w-full">
            <div className="w-full glass-panel rounded-2xl border border-white/10 overflow-hidden shadow-2xl shadow-black/40 glow-indigo">
              {/* IDE Header */}
              <div className="bg-[#18181B] px-4 py-3 flex justify-between items-center border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 block"></span>
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 block"></span>
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 block"></span>
                  </div>
                  <span className="text-xs font-mono text-white/50 ml-4">asliddin-portfolio-ide</span>
                </div>
                <div className="p-1 rounded bg-white/5 border border-white/10">
                  <Terminal className="w-3.5 h-3.5 text-white/70" />
                </div>
              </div>

              {/* IDE Tab Switcher */}
              <div className="flex bg-[#121214] border-b border-white/5 text-xs font-mono text-white/50">
                <button 
                  onClick={() => setIdeTab('intro.ts')}
                  className={`px-4 py-2.5 border-r border-white/5 flex items-center gap-1.5 transition-colors ${ideTab === 'intro.ts' ? 'bg-[#09090B] text-blue-400 border-t-2 border-t-blue-400' : 'hover:bg-white/5'}`}
                >
                  <span className="text-blue-400">TS</span> intro.ts
                </button>
                <button 
                  onClick={() => setIdeTab('experience.json')}
                  className={`px-4 py-2.5 border-r border-white/5 flex items-center gap-1.5 transition-colors ${ideTab === 'experience.json' ? 'bg-[#09090B] text-blue-400 border-t-2 border-t-blue-400' : 'hover:bg-white/5'}`}
                >
                  <span className="text-blue-400">{}</span> experience.json
                </button>
                <button 
                  onClick={() => setIdeTab('education.json')}
                  className={`px-4 py-2.5 border-r border-white/5 flex items-center gap-1.5 transition-colors ${ideTab === 'education.json' ? 'bg-[#09090B] text-blue-400 border-t-2 border-t-blue-400' : 'hover:bg-white/5'}`}
                >
                  <span className="text-blue-400">{}</span> education.json
                </button>
              </div>

              {/* IDE Content Area */}
              <div className="p-5 font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto bg-[#09090B] text-white/80 h-96">
                {ideTab === 'intro.ts' && (
                  <div className="space-y-1">
                    <p><span className="text-purple-400">import</span> {"{"} <span className="text-blue-400">Developer</span>, <span className="text-blue-400">Skillset</span> {"}"} <span className="text-purple-400">from</span> <span className="text-emerald-300">'asliddin'</span>;</p>
                    <p className="text-gray-500">// Personal bio representation</p>
                    <p><span className="text-purple-400">const</span> <span className="text-blue-300">asliddin</span> = <span className="text-purple-400">new</span> <span className="text-yellow-300">Developer</span>({"{"}</p>
                    <p className="pl-4">name: <span className="text-emerald-300">"Asliddin Norboyev"</span>,</p>
                    <p className="pl-4">role: <span className="text-emerald-300">"Fullstack Software Engineer"</span>,</p>
                    <p className="pl-4">gpa: <span className="text-amber-400">4.25 / 4.5</span>,</p>
                    <p className="pl-4">ranking: <span className="text-emerald-300">"Best student in Najot Ta'lim history"</span>,</p>
                    <p className="pl-4">coverage: <span className="text-emerald-300">"Increased test coverage from 0% to 50% on ERP"</span>,</p>
                    <p className="pl-4">availableForRemote: <span className="text-amber-400">true</span>,</p>
                    <p className="pl-4">currentFocus: [<span className="text-emerald-300">"Node.js"</span>, <span className="text-emerald-300">"Next.js"</span>, <span className="text-emerald-300">"Zustand"</span>, <span className="text-emerald-300">"Expo"</span>]</p>
                    <p>{"});"}</p>
                    <p className="pt-2"><span className="text-purple-400">export default</span> <span className="text-blue-300">asliddin</span>;</p>
                    <p className="text-gray-500 mt-4">// Click the tabs above to inspect education and experience data structures!</p>
                  </div>
                )}

                {ideTab === 'experience.json' && (
                  <div className="space-y-1">
                    <p className="text-gray-500">// Array of real experience timeline items</p>
                    <p>{"["}</p>
                    <p className="pl-4">{"{"}</p>
                    <p className="pl-8">"duration": <span className="text-emerald-300">"jan 2026 - present"</span>,</p>
                    <p className="pl-8">"company": <span className="text-emerald-300">"Albaraka korea (Halal meat E-com)"</span>,</p>
                    <p className="pl-8">"role": <span className="text-emerald-300">"Software Engineer (Remote)"</span>,</p>
                    <p className="pl-8">"achievements": [ <span className="text-emerald-300">"Built React setup"</span>, <span className="text-emerald-300">"Daum Address API"</span>, <span className="text-emerald-300">"Expo mobile app"</span> ]</p>
                    <p className="pl-4">{"},"}</p>
                    <p className="pl-4">{"{"}</p>
                    <p className="pl-8">"duration": <span className="text-emerald-300">"sep 2025 - jan 2026"</span>,</p>
                    <p className="pl-8">"company": <span className="text-emerald-300">"Ibrat digital (Salaam Travel platform)"</span>,</p>
                    <p className="pl-8">"role": <span className="text-emerald-300">"Frontend Developer (Hybrid)"</span>,</p>
                    <p className="pl-8">"stack": [ <span className="text-emerald-300">"React"</span>, <span className="text-emerald-300">"Typescript"</span>, <span className="text-emerald-300">"Shadcn"</span> ]</p>
                    <p className="pl-4">{"},"}</p>
                    <p className="pl-4">...</p>
                    <p>{"["}</p>
                  </div>
                )}

                {ideTab === 'education.json' && (
                  <div className="space-y-1">
                    <p className="text-gray-500">// Formal education details</p>
                    <p>{"["}</p>
                    <p className="pl-4">{"{"}</p>
                    <p className="pl-8">"institution": <span className="text-emerald-300">"Najot Ta'lim (Frontend)"</span>,</p>
                    <p className="pl-8">"duration": <span className="text-emerald-300">"oct 2024 - may 2025"</span>,</p>
                    <p className="pl-8">"ranking": <span className="text-emerald-300">"Best amongst classmates, Ranked 150/3000"</span>,</p>
                    <p className="pl-8">"exams": <span className="text-emerald-300">"Twice got 100 out of 100 points"</span></p>
                    <p className="pl-4">{"},"}</p>
                    <p className="pl-4">{"{"}</p>
                    <p className="pl-8">"institution": <span className="text-emerald-300">"Tashkent State University of Economics"</span>,</p>
                    <p className="pl-8">"duration": <span className="text-emerald-300">"sep 2024 - present"</span>,</p>
                    <p className="pl-8">"academic_rank": <span className="text-emerald-300">"Cumulative GPA 4.25 / 4.5"</span>,</p>
                    <p className="pl-8">"dtm_score": <span className="text-emerald-300">"170.9/189 (2nd out of 3,000 candidates)"</span></p>
                    <p className="pl-4">{"}"}</p>
                    <p>{"["}</p>
                  </div>
                )}
              </div>

              {/* IDE Status Bar */}
              <div className="bg-[#18181B] px-4 py-2 flex justify-between items-center text-[10px] font-mono text-white/40 border-t border-white/5">
                <div className="flex items-center gap-3">
                  <span className="text-blue-400">● Main</span>
                  <span>UTF-8</span>
                  <span>TypeScript</span>
                </div>
                <div>
                  <span>Line 15, Col 2</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Skills Section */}
        <section id="skills" className="py-20 border-t border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">Expertise & Stack</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-1">Professional Skills</h2>
              <p className="text-white/60 mt-2 max-w-xl">
                Comprehensive stack including cutting-edge frontend tools, powerful backend runtimes, and automated testing frameworks.
              </p>
            </div>

            {/* Quick Skill Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto items-center">
              <div className="relative w-full sm:w-60">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input 
                  type="text" 
                  placeholder="Search skill..." 
                  value={skillSearch}
                  onChange={(e) => setSkillSearch(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Skill Filter Category Pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            {(['all', 'frontend', 'backend', 'testing', 'other'] as const).map((category) => (
              <button
                key={category}
                onClick={() => setSkillFilter(category)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-semibold uppercase tracking-wider transition-all border ${
                  skillFilter === category 
                    ? 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-sm' 
                    : 'bg-white/5 text-white/50 border-white/10 hover:border-white/20 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <motion.div 
            layout
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filteredSkills.map((skill, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={skill.title}
                  className="glass-panel p-4 rounded-xl flex flex-col justify-between hover:border-blue-500/30 hover:bg-white/5 hover:shadow-lg transition-all border border-white/5 duration-300 group shadow-md"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/5 flex items-center justify-center border border-blue-500/15">
                      <Code className="w-4 h-4 text-blue-400 group-hover:rotate-6 transition-transform" />
                    </div>
                    <span className="text-[10px] font-mono uppercase bg-white/5 px-1.5 py-0.5 rounded text-white/40">
                      {skill.category}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-white/90 group-hover:text-white text-sm tracking-wide">
                      {skill.title}
                    </h3>
                    <p className="text-[10px] text-white/30 font-mono mt-0.5 uppercase">Stable</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredSkills.length === 0 && (
            <div className="text-center py-12 text-gray-500 font-mono">
              No skills found matching "{skillSearch}"
            </div>
          )}
        </section>

        {/* Section: Work Experience */}
        <section id="experience" className="py-20 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Summary */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">Career History</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
                Professional Experience
              </h2>
              <p className="text-white/60 leading-relaxed max-w-md">
                Asliddin has worked across Remote, Hybrid, and Internship environments, contributing directly to robust software architectures, high-coverage testing modules, and successful MVP deployments.
              </p>
              
              {/* Highlight Box */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5 bg-white/5 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <Award className="w-4 h-4 text-blue-400" />
                  </div>
                  <h4 className="font-semibold text-blue-400 text-sm font-mono">Core Highlights</h4>
                </div>
                <ul className="text-xs text-gray-300 space-y-2 font-mono">
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-0.5">✔</span>
                    <span>Designed full-stack PowerPoint clone and Google Forms clone at Itransition</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-0.5">✔</span>
                    <span>Implemented card payments and address choosing Daum APIs at Albaraka</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400 mt-0.5">✔</span>
                    <span>Increased enterprise test coverage from 0% to 50% using Jest</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column: Interactive Timeline List */}
            <div className="lg:col-span-7 space-y-6">
              {experienceData.map((exp, idx) => {
                const isOpen = expandedExperience.includes(idx);
                return (
                  <div 
                    key={idx} 
                    className={`glass-panel rounded-2xl border transition-all duration-300 ${isOpen ? 'border-blue-500/20 bg-white/5 shadow-xl shadow-black/30' : 'border-white/5 hover:border-white/10 hover:bg-white/5'}`}
                  >
                    {/* Header bar click triggers collapse */}
                    <button 
                      onClick={() => toggleExperience(idx)}
                      className="w-full text-left p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 focus:outline-none"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-blue-400 bg-blue-500/10 px-2.5 py-0.5 rounded border border-blue-500/20">
                            {exp.duration}
                          </span>
                          <span className="text-xs font-mono text-gray-400 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {exp.location}
                          </span>
                        </div>
                        <h3 className="font-display font-extrabold text-lg text-white mt-1">
                          {exp.job} <span className="text-blue-400 font-normal">@ {exp.company}</span>
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 mt-2 sm:mt-0">
                        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-blue-400' : ''}`} />
                      </div>
                    </button>

                    {/* Expandable details panel */}
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 pt-2 border-t border-white/5 text-gray-300 space-y-4 text-sm">
                            <p className="whitespace-pre-line leading-relaxed">
                              {exp.paragraph}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* Section: Education & Achievements */}
        <section className="py-20 border-t border-white/5">
          <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">Knowledge Base</span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-1 mb-12">Education</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {educationData.map((edu, idx) => (
              <div key={idx} className="glass-panel p-8 rounded-2xl border border-white/5 hover:border-blue-500/20 hover:shadow-lg transition-all duration-300 space-y-4">
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded border border-emerald-500/20">
                      {edu.duration}
                    </span>
                    <h3 className="font-display font-bold text-xl text-white mt-2">
                      {edu.title}
                    </h3>
                    <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5" /> {edu.location}
                    </p>
                  </div>
                  <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl">
                    <GraduationCap className="w-6 h-6 text-blue-400" />
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4">
                  <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
                    {edu.paragraph}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Projects Gallery */}
        <section id="projects" className="py-20 border-t border-white/5">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12">
            <div>
              <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">Interactive Showroom</span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-1">Verified Portfolio</h2>
              <p className="text-white/60 mt-2 max-w-xl">
                A structured gallery of commercial MVP solutions, open-source utilities, and complex interactive web systems. Use search and tabs to filter.
              </p>
            </div>

            {/* Project Search Box */}
            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
              <input 
                type="text" 
                placeholder="Search projects or tags..." 
                value={projectSearch}
                onChange={(e) => setProjectSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-400 transition-colors"
              />
            </div>
          </div>

          {/* Project Filtering Tabs */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold font-mono tracking-wider uppercase border transition-all ${activeTab === 'all' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-white/5 text-white/50 border-white/10 hover:border-white/20'}`}
            >
              All Projects ({portfolioBigData.length + portfolioMiniData.length})
            </button>
            <button
              onClick={() => setActiveTab('big')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold font-mono tracking-wider uppercase border transition-all ${activeTab === 'big' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-white/5 text-white/50 border-white/10 hover:border-white/20'}`}
            >
              Featured Apps ({portfolioBigData.length})
            </button>
            <button
              onClick={() => setActiveTab('mini')}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold font-mono tracking-wider uppercase border transition-all ${activeTab === 'mini' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' : 'bg-white/5 text-white/50 border-white/10 hover:border-white/20'}`}
            >
              Mini Utilities ({portfolioMiniData.length})
            </button>
          </div>

          {/* Projects Grid Layout */}
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                  key={project.title}
                  className="glass-panel rounded-2xl overflow-hidden hover:border-blue-500/30 hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
                >
                  {/* Visual Premium Mockup card instead of relative local paths which could be broken */}
                  {getProjectIllustration(project.title, project.tags)}

                  {/* Text Contents */}
                  <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-display font-extrabold text-lg text-white group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-white/60 text-xs leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Tech tag pills */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] font-mono font-medium text-white/50 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Footer Actions */}
                    <div className="flex gap-4 pt-4 border-t border-white/5">
                      {project.demo && project.demo !== '#' && (
                        <a 
                          href={project.demo} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex-1 bg-blue-500/10 hover:bg-blue-500 text-blue-400 hover:text-white font-mono text-xs font-semibold py-2 px-3 rounded-lg text-center transition-all flex items-center justify-center gap-1.5"
                        >
                          <Globe className="w-3.5 h-3.5" /> Demo Live
                        </a>
                      )}
                      {project.github && project.github !== '#' ? (
                        <a 
                          href={project.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex-1 bg-white/5 hover:bg-white/10 text-white font-mono text-xs font-semibold py-2 px-3 rounded-lg text-center transition-all flex items-center justify-center gap-1.5 border border-white/10"
                        >
                          <Github className="w-3.5 h-3.5" /> Code source
                        </a>
                      ) : (
                        <span className="flex-1 bg-amber-500/10 text-amber-400 font-mono text-[10px] py-2 px-3 rounded-lg text-center border border-amber-500/15">
                          Enterprise Closed Source
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16 text-gray-500 font-mono border border-dashed border-white/5 rounded-2xl">
              No projects found matching "{projectSearch}"
            </div>
          )}
        </section>

        {/* Section: Blog & Community events */}
        <section id="blog" className="py-20 border-t border-white/5">
          <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">Community & Events</span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white mt-1 mb-12">Blog Posts & Activity</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {blogData.map((blog, idx) => (
              <div key={idx} className="glass-panel rounded-2xl overflow-hidden hover:border-blue-500/30 hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-white/5">
                
                {/* Blog Banner Image Mock */}
                <div className="h-48 w-full overflow-hidden relative">
                  <img 
                    src={blog.main_img} 
                    alt={blog.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      // Fallback premium unsplash if custom image fails
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=600';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-transparent"></div>
                  <span className="absolute top-4 right-4 bg-blue-500 text-white font-mono text-[9px] font-bold px-2 py-1 rounded">
                    {blog.date}
                  </span>
                </div>

                {/* Blog Info */}
                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <img 
                        src={blog.profile_img} 
                        alt={blog.author}
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 rounded-full border border-white/20"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100';
                        }}
                      />
                      <span className="text-xs font-mono text-white/70 font-semibold">{blog.author}</span>
                    </div>

                    <h3 className="font-display font-extrabold text-lg text-white group-hover:text-blue-400 transition-colors">
                      {blog.title}
                    </h3>

                    {/* Paragraph */}
                    <div className="text-white/70 text-sm leading-relaxed">
                      {blog.paragraph}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 pt-4 border-t border-white/5">
                    {blog.tags?.map((t, i) => (
                      <span key={i} className="text-[9px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">
                        {t}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Dual Contact + Recruiter AI Assistant Chatbot */}
        <section id="ask-ai" className="py-20 border-t border-white/5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Traditional Contacts Panel */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-2">
                <span className="text-xs font-mono tracking-widest text-blue-400 uppercase">Collaboration</span>
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">Let's Connect</h2>
                <p className="text-white/60 text-sm leading-relaxed max-w-md">
                  Whether you are a recruiter looking for a premium Software Engineer, a developer interested in open-source collabs, or just want to say hi, feel free to send a message!
                </p>
              </div>

              {/* Direct Info List */}
              <div className="space-y-4">
                <a 
                  href="mailto:asliddinrashidovich7@gmail.com" 
                  className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-white/5 hover:border-blue-500/20 hover:bg-white/5 transition-all duration-300"
                >
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-white/40 uppercase">Send Email</p>
                    <p className="text-sm font-semibold text-white/90">asliddinrashidovich7@gmail.com</p>
                  </div>
                </a>

                <a 
                  href="https://github.com/asliddinrashidovich" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-white/5 hover:border-blue-500/20 hover:bg-white/5 transition-all duration-300"
                >
                  <div className="p-3 bg-white/5 text-white/70 rounded-lg">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-white/40 uppercase">Github Profile</p>
                    <p className="text-sm font-semibold text-white/90">github.com/asliddinrashidovich</p>
                  </div>
                </a>

                <a 
                  href="https://asliddinnorboyev.uz" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-white/5 hover:border-blue-500/20 hover:bg-white/5 transition-all duration-300"
                >
                  <div className="p-3 bg-white/5 text-white/70 rounded-lg">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-white/40 uppercase">Original Website</p>
                    <p className="text-sm font-semibold text-white/90">asliddinnorboyev.uz</p>
                  </div>
                </a>
              </div>

              {/* Classic contact form */}
              <form onSubmit={handleContactSubmit} className="glass-panel p-6 rounded-2xl border border-white/5 space-y-4">
                <h4 className="font-display font-bold text-white text-md">Direct Message Form</h4>
                
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-white/40 uppercase">Your Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Enter name"
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-400 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-white/40 uppercase">Your Email</label>
                  <input 
                    type="email" 
                    required
                    placeholder="Enter email address"
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-400 transition-colors"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-white/40 uppercase">Message</label>
                  <textarea 
                    rows={3}
                    required
                    placeholder="Tell me about your project or vacancy..."
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-400 transition-colors resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-white hover:bg-zinc-200 text-black font-semibold font-mono text-xs py-3 rounded-xl transition-all duration-200 shadow-md shadow-white/5"
                >
                  Send Direct Message
                </button>

                {contactSubmitted && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 rounded-xl text-xs font-mono flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" /> Message saved successfully! Thank you!
                  </motion.div>
                )}
              </form>
            </div>

            {/* Right Column: AI Rep Chatbot Assistant Panel */}
            <div className="lg:col-span-7 flex flex-col h-[650px] bg-[#121214] rounded-2xl border border-white/5 shadow-2xl overflow-hidden shadow-black/50">
              {/* Chat Header */}
              <div className="bg-[#18181B] p-5 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                      <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
                    </div>
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-[#09090B]"></span>
                  </div>
                  <div>
                    <h4 className="font-display font-extrabold text-sm text-white">AI Candidate Representative</h4>
                    <p className="text-[10px] font-mono text-blue-400">Powered by Gemini 2.5 Flash</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[9px] font-mono bg-white/5 text-white/60 border border-white/10 px-2.5 py-1 rounded">
                    Uzbek | English | Russian
                  </span>
                </div>
              </div>

              {/* Chat Messages Panel */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-[#09090B] min-h-[300px]">
                {chatMessages.map((msg, idx) => (
                  <div 
                    key={idx} 
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] rounded-xl p-4 text-xs leading-relaxed ${
                      msg.role === 'user' 
                        ? 'bg-blue-500 text-white rounded-tr-none' 
                        : 'bg-[#121214] text-white/95 border border-white/10 rounded-tl-none'
                    }`}>
                      <p className="whitespace-pre-line">{msg.content}</p>
                    </div>
                  </div>
                ))}

                {isChatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-[#121214] border border-white/10 rounded-xl rounded-tl-none p-4 max-w-[80%] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></span>
                      <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce delay-100"></span>
                      <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce delay-200"></span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Quick suggestions chips */}
              <div className="bg-[#121214] px-4 py-2 border-t border-white/5 flex flex-wrap gap-1.5 items-center">
                <span className="text-[10px] font-mono text-white/40 mr-1 uppercase">Sizni qiziqtirishi mumkin:</span>
                {suggestions.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(s)}
                    className="text-[10px] font-mono font-medium text-blue-400 hover:text-white bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 hover:border-blue-500/40 transition-all text-left"
                  >
                    {s}
                  </button>
                ))}
              </div>

              {/* Chat Input Input Field */}
              <div className="bg-[#121214] p-4 border-t border-white/5 flex gap-2">
                <input 
                  type="text" 
                  placeholder="Ask Asliddin's AI twin any career question..." 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(chatInput)}
                  className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none focus:border-blue-400 transition-colors"
                />
                <button
                  onClick={() => handleSendMessage(chatInput)}
                  disabled={isChatLoading || !chatInput.trim()}
                  className="bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white p-3.5 rounded-xl transition-all flex items-center justify-center shadow-lg shadow-blue-500/25"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* Modern minimal footer */}
      <footer className="bg-[#09090B] border-t border-white/5 py-12 text-center text-xs font-mono text-white/40">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-6">
          <p>© 2026 Asliddin Norboyev. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="https://asliddinnorboyev.uz" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">Original site</a>
            <a href="https://github.com/asliddinrashidovich" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors">GitHub</a>
            <a href="mailto:asliddinrashidovich7@gmail.com" className="hover:text-blue-400 transition-colors">Email</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
