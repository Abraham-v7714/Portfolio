"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Copy, 
  CheckCircle2, 
  ArrowUpRight, 
  Layout, 
  Server, 
  Database, 
  Terminal, 
  FileText, 
  Download, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  ExternalLink,
  ChevronRight
} from "lucide-react";

// --- Custom Brand Icons ---

const GithubIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// --- Data Arrays ---

const PROJECTS = [
  {
    id: 1,
    title: "Sahshi Photography",
    description: "A premium photography portfolio showcasing visual artistry. Built with a bespoke masonry layout, lazy loading for high-res images, and an elegant dark-themed UI.",
    tags: ["Next.js", "Framer Motion", "TypeScript", "Tailwind"],
    features: ["Custom Masonry Image Grid", "Optimized Image Loading", "Scroll Animations"],
    liveUrl: "https://shashi-photoraphy.vercel.app/",
    githubUrl: "https://github.com/Abraham-v7714/Shashi_Photoraphy.git",
    status: "live"
  },
  {
    id: 2,
    title: "Golden Aura",
    description: "An elegant digital experience platform for a modern brand. Features a high-performance eCommerce frontend, smooth cart interactions, and dynamic routing.",
    tags: ["Next.js", "Framer Motion", "TypeScript", "Redux"],
    features: ["Dynamic Routing", "Cart State Management", "Responsive Design"],
    liveUrl: "https://golden-aura.vercel.app/",
    githubUrl: "https://github.com/Abraham-v7714/GoldenAura.git",
    status: "live"
  },
  {
    id: 3,
    title: "Celestia Events",
    description: "A seamless and elegant event management dashboard. Provides administrators with tools to track RSVPs, manage event schedules, and analyze attendee data.",
    tags: ["Next.js", "Framer Motion", "TypeScript", "Chart.js"],
    features: ["Event Dashboard", "RSVP Tracking", "Data Visualization"],
    liveUrl: "https://celestia-sample.vercel.app/",
    githubUrl: "https://github.com/Abraham-v7714/Celestia-Sample.git",
    status: "live"
  },
  {
    id: 4,
    title: "House of Stri",
    description: "A modern web presence tailored for a unique brand identity. Focuses on storytelling through scroll-driven animations and highly accessible typography.",
    tags: ["Next.js", "Framer Motion", "TypeScript", "Tailwind"],
    features: ["Scroll-Driven Animations", "SEO Optimized", "Accessible UI"],
    liveUrl: "https://house-of-stri-final1.vercel.app/",
    githubUrl: "https://github.com/Abraham-v7714/HouseOfStri-Final1.git",
    status: "live"
  }
];

const ALL_TECH = Array.from(new Set(PROJECTS.flatMap(p => p.tags)));

const BENTO_STACK = [
  {
    category: "Frontend",
    icon: <Layout className="w-5 h-5 text-zinc-400" />,
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    span: "md:col-span-2 md:row-span-2"
  },
  {
    category: "Backend",
    icon: <Server className="w-5 h-5 text-zinc-400" />,
    items: ["Node.js", "FastAPI", "Express"],
    span: "md:col-span-1 md:row-span-1"
  },
  {
    category: "Database",
    icon: <Database className="w-5 h-5 text-zinc-400" />,
    items: ["MongoDB", "PostgreSQL", "Redis"],
    span: "md:col-span-1 md:row-span-1"
  },
  {
    category: "Tools & DevOps",
    icon: <Terminal className="w-5 h-5 text-zinc-400" />,
    items: ["Git", "GitHub", "Vercel", "VS Code"],
    span: "md:col-span-2 md:row-span-1"
  }
];

const EXPERIENCE = [
  {
    id: 1,
    role: "Freelance Full Stack Developer",
    company: "Self-Employed",
    period: "2025 - Present",
    description: "Designed and developed custom web applications for various clients. Specialized in Next.js, React, and modern UI/UX principles to deliver production-ready architectures.",
  },
];

const EDUCATION = [
  {
    id: 1,
    degree: "Bachelor of Computer Application (BCA)",
    institution: "Mar Gregorios College of Arts & Science",
    period: "2024 - 2027",
    details: "Focused on Software Engineering, Data Structures, and Web Technologies. Graduated with honors."
  },
  {
    id: 2,
    degree: "Full Stack Web Development Certification",
    institution: "L&T Academy (Online)",
    period: "2025",
    details: "Intensive bootcamp covering React, Node.js, Databases, and API Design."
  }
];

// --- Subcomponents ---

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);
  const email = "abrahamv7714@gmail.com";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy", err);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="group relative inline-flex items-center gap-2 px-5 py-3 bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 transition-all rounded-md overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-zinc-800/0 via-zinc-800/20 to-zinc-800/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
      <Mail className="w-4 h-4 text-zinc-400 group-hover:text-zinc-300 transition-colors" />
      <span className="font-mono text-sm text-zinc-300">
        {copied ? "Email Copied!" : "Copy Email"}
      </span>
      {copied ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
      ) : (
        <Copy className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
      )}
    </button>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string, subtitle?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    className="border-b border-zinc-900 pb-6 mb-12"
  >
    <h2 className="text-3xl font-semibold tracking-tight text-zinc-100">{title}</h2>
    {subtitle && <p className="text-zinc-400 mt-2 text-sm">{subtitle}</p>}
  </motion.div>
);

// --- Main Page Component ---

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = PROJECTS.filter(p => 
    activeFilter === "All" ? true : p.tags.includes(activeFilter)
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-zinc-100 font-sans selection:bg-zinc-800 selection:text-zinc-100">
      
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-zinc-900/50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-mono font-semibold tracking-tighter text-lg text-zinc-100">&lt;ABRAHAM/&gt;</div>
          
          <nav className="hidden md:flex items-center gap-8 font-mono text-xs tracking-wider text-zinc-400">
            <a href="#about" className="hover:text-zinc-100 transition-colors">/ABOUT</a>
            <a href="#experience" className="hover:text-zinc-100 transition-colors">/EXPERIENCE</a>
            <a href="#work" className="hover:text-zinc-100 transition-colors">/WORK</a>
            <a href="#stack" className="hover:text-zinc-100 transition-colors">/STACK</a>
            <a href="#contact" className="hover:text-zinc-100 transition-colors">/CONTACT</a>
          </nav>

          {/* Live Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800/60 bg-zinc-900/40">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">Available</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-32">
        
        {/* Hero Section */}
        <section className="min-h-[70vh] flex flex-col justify-center space-y-8 pt-12 md:pt-24 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-zinc-900/20 blur-[120px] rounded-full pointer-events-none" />
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="space-y-6 relative z-10"
          >
            <div className="space-y-2">
              <p className="text-zinc-400 font-mono tracking-wider">Hi, I'm</p>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-zinc-100">
                Abraham
              </h1>
              <h2 className="text-2xl md:text-3xl font-medium text-zinc-400">
                Full Stack Developer
              </h2>
            </div>
            
            <div className="w-12 h-1 bg-zinc-800 rounded-full" />
            
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl leading-relaxed">
              I build fast, modern, and scalable web applications that help businesses grow and succeed online.
            </p>
            
            <div className="flex items-center gap-3 text-sm font-mono text-zinc-500">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Available for Freelance Projects
              </span>
              <span className="text-zinc-700">•</span>
              <span>Remote Worldwide</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex flex-wrap items-center gap-4 relative z-10"
          >
            <a 
              href="#work"
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-100 text-zinc-950 font-medium hover:bg-zinc-300 transition-colors rounded-md"
            >
              View Work
            </a>
            <a 
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 text-zinc-100 font-medium hover:bg-zinc-800 hover:border-zinc-700 transition-colors rounded-md"
            >
              Hire Me
            </a>
            <a 
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-transparent text-zinc-300 font-medium hover:text-zinc-100 transition-colors rounded-md"
            >
              Contact Me
            </a>
            <a 
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-zinc-900 border border-zinc-800 text-zinc-100 font-medium hover:bg-zinc-800 hover:border-zinc-700 transition-colors rounded-md"
            >
              Resume
              <Download className="w-4 h-4" />
            </a>
            <div className="hidden lg:block w-px h-8 bg-zinc-800 mx-2" />
            <div className="flex items-center gap-3">
              <a href="https://github.com/Abraham-v7714" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-md hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-zinc-100">
                <GithubIcon className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/abraham-v-0666473b3" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 border border-zinc-800 rounded-md hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-zinc-100">
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <a href="mailto:abrahamv7714@gmail.com" className="p-3 bg-zinc-900 border border-zinc-800 rounded-md hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-zinc-100">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about" className="scroll-mt-24">
          <SectionHeading title="About Me" subtitle="Building Digital Solutions That Drive Real Results" />
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          >
            <div className="space-y-8">
              <div className="space-y-6 text-zinc-400 leading-relaxed text-lg">
                <p>
                  I'm <strong className="text-zinc-100 font-medium">Abraham</strong>, a Full Stack Developer who helps businesses, startups, and entrepreneurs turn their ideas into powerful digital products. I create clean, responsive, and performance-focused websites and web applications that are built to scale and designed to convert.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-medium text-zinc-100 flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-zinc-500" /> My Approach
                </h3>
                <p className="text-zinc-400 leading-relaxed">
                  I believe every project is unique. I take the time to understand your goals, plan the right solution, and deliver quality work on time. I maintain clear communication, provide regular updates, and ensure 100% client satisfaction.
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-900">
                <p className="text-zinc-300 font-medium mb-2">Have a project in mind? Let's build something amazing together.</p>
                <p className="text-zinc-500 text-sm">I'm open for freelance projects worldwide.</p>
                <a href="#contact" className="inline-flex items-center gap-2 mt-4 text-zinc-100 font-medium hover:text-zinc-300 transition-colors">
                  Start a conversation <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 h-fit">
              <div className="bg-zinc-900/30 border border-zinc-800/60 p-6 rounded-2xl">
                <h3 className="text-lg font-medium text-zinc-100 mb-4 flex items-center gap-2">
                  <Layout className="w-4 h-4 text-emerald-500" /> What I Do Best
                </h3>
                <ul className="space-y-3">
                  {[
                    'Custom Website Development',
                    'Web Application Development',
                    'E-commerce Solutions',
                    'API Development & Integrations',
                    'UI/UX Focused Frontend'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-zinc-400">
                      <ChevronRight className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-zinc-900/30 border border-zinc-800/60 p-6 rounded-2xl">
                <h3 className="text-lg font-medium text-zinc-100 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Why Work With Me?
                </h3>
                <ul className="space-y-3">
                  {[
                    'Clean, scalable, modern code',
                    'Fast delivery and on-time',
                    'Transparent communication',
                    'Long-term support',
                    '100% client satisfaction'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-zinc-400">
                      <ChevronRight className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Experience & Education Section */}
        <section id="experience" className="scroll-mt-24">
          <SectionHeading title="Experience & Education" subtitle="My academic and professional journey." />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Experience */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-lg">
                  <Briefcase className="w-5 h-5 text-zinc-300" />
                </div>
                <h3 className="text-2xl font-semibold text-zinc-100">Experience</h3>
              </div>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-800 before:to-transparent">
                {EXPERIENCE.map((exp, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    key={exp.id} 
                    className="relative pl-10 md:pl-0"
                  >
                    <div className="md:hidden absolute left-0 top-2.5 w-[22px] h-[22px] rounded-full border-4 border-[#0a0a0a] bg-zinc-600" />
                    <div className="p-8 bg-zinc-900/30 border border-zinc-800/60 rounded-2xl hover:border-zinc-700 hover:bg-zinc-900/50 transition-all">
                      <span className="font-mono text-xs text-zinc-500 mb-3 block tracking-wider uppercase">{exp.period}</span>
                      <h4 className="text-xl font-medium text-zinc-100 mb-1">{exp.role}</h4>
                      <p className="text-zinc-400 text-sm mb-5 font-medium">{exp.company}</p>
                      <p className="text-zinc-500 text-base leading-relaxed">{exp.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 bg-zinc-900 border border-zinc-800 rounded-lg">
                  <GraduationCap className="w-5 h-5 text-zinc-300" />
                </div>
                <h3 className="text-2xl font-semibold text-zinc-100">Education</h3>
              </div>
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[11px] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-800 before:to-transparent">
                {EDUCATION.map((edu, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    key={edu.id} 
                    className="relative pl-10 md:pl-0"
                  >
                    <div className="md:hidden absolute left-0 top-2.5 w-[22px] h-[22px] rounded-full border-4 border-[#0a0a0a] bg-zinc-600" />
                    <div className="p-8 bg-zinc-900/30 border border-zinc-800/60 rounded-2xl hover:border-zinc-700 hover:bg-zinc-900/50 transition-all">
                      <span className="font-mono text-xs text-zinc-500 mb-3 block tracking-wider uppercase">{edu.period}</span>
                      <h4 className="text-xl font-medium text-zinc-100 mb-1">{edu.degree}</h4>
                      <p className="text-zinc-400 text-sm mb-5 font-medium">{edu.institution}</p>
                      <p className="text-zinc-500 text-base leading-relaxed">{edu.details}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work (Projects) */}
        <section id="work" className="scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-zinc-900 pb-6 mb-12">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight text-zinc-100">Selected Work</h2>
              <p className="text-zinc-400 mt-2 text-sm">Real-world applications and architectural implementations.</p>
            </div>
            
            {/* Dynamic Tech Filters */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveFilter("All")}
                className={`px-4 py-1.5 text-xs font-mono rounded-md border transition-colors ${
                  activeFilter === "All" 
                    ? "bg-zinc-800 border-zinc-700 text-zinc-100" 
                    : "bg-transparent border-zinc-800/60 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"
                }`}
              >
                All
              </button>
              {ALL_TECH.slice(0, 5).map(tech => (
                <button
                  key={tech}
                  onClick={() => setActiveFilter(tech)}
                  className={`px-4 py-1.5 text-xs font-mono rounded-md border transition-colors ${
                    activeFilter === tech 
                      ? "bg-zinc-800 border-zinc-700 text-zinc-100" 
                      : "bg-transparent border-zinc-800/60 text-zinc-500 hover:text-zinc-300 hover:border-zinc-700"
                  }`}
                >
                  {tech}
                </button>
              ))}
            </div>
          </div>

          {/* Project Grid */}
          <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="group relative flex flex-col p-8 bg-zinc-900/30 border border-zinc-800/60 hover:border-zinc-600 transition-all rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-zinc-900/50"
                >
                  <div className="space-y-6 flex-grow">
                    <div className="flex items-start justify-between">
                      <h3 className="text-2xl font-semibold text-zinc-100 group-hover:text-white transition-colors">{project.title}</h3>
                      
                      {/* Deployment Badge */}
                      {project.status === "live" && (
                        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-950/80 border border-zinc-800 shadow-sm shrink-0">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">Live</span>
                        </div>
                      )}
                    </div>
                    <p className="text-zinc-400 text-base leading-relaxed min-h-[48px]">
                      {project.description}
                    </p>
                    
                    <ul className="space-y-3 pb-2">
                      {project.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-400">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500/50 shrink-0 mt-0.5" />
                          {feat}
                        </li>
                      ))}
                    </ul>

                    {/* Tech Tags Row */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-2.5 py-1 bg-zinc-950/50 border border-zinc-800/60 rounded text-xs font-mono text-zinc-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-4 pt-8 mt-auto border-t border-zinc-800/50">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-100 text-zinc-950 text-sm font-medium rounded-lg hover:bg-zinc-300 transition-colors">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2.5 bg-zinc-900 text-zinc-100 border border-zinc-800 text-sm font-medium rounded-lg hover:bg-zinc-800 hover:border-zinc-700 transition-colors">
                      <GithubIcon className="w-4 h-4" /> Source Code
                    </a>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Technical Ecosystem (Bento Grid) */}
        <section id="stack" className="scroll-mt-24">
          <SectionHeading title="Technical Ecosystem" subtitle="The tools, languages, and frameworks I use daily." />

          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 auto-rows-[200px]">
            {BENTO_STACK.map((item, idx) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                key={item.category} 
                className={`${item.span} p-8 bg-zinc-900/30 border border-zinc-800/60 rounded-3xl flex flex-col gap-6 hover:border-zinc-700/80 hover:bg-zinc-900/50 transition-all`}
              >
                <div className="flex items-center gap-3 text-zinc-100">
                  <div className="p-2.5 bg-zinc-950 border border-zinc-800 rounded-xl">
                    {item.icon}
                  </div>
                  <h3 className="font-mono text-sm tracking-widest uppercase text-zinc-300">{item.category}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5 mt-auto">
                  {item.items.map(tech => (
                    <span key={tech} className="px-3 py-1.5 bg-[#0a0a0a] border border-zinc-800/80 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-200 transition-colors cursor-default shadow-sm">
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-24 relative">
           <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-zinc-900/20 blur-[100px] rounded-full pointer-events-none -translate-y-1/2" />
           <SectionHeading title="Initiate Sequence" subtitle="Let's build something extraordinary together." />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
            <div className="space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl font-semibold text-zinc-100">Get in Touch</h3>
                <p className="text-zinc-400 leading-relaxed text-lg max-w-md">
                  I am currently open for internships, freelance projects, and exciting collaborations. Whether you have a question or just want to connect, my inbox is always open.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <CopyEmail />
                <a 
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 w-fit bg-zinc-100 text-zinc-950 font-medium hover:bg-zinc-300 transition-colors rounded-md"
                >
                  <FileText className="w-4 h-4" /> Download Resume
                </a>
              </div>
            </div>

            <div className="bg-zinc-900/30 border border-zinc-800/60 p-8 rounded-3xl">
              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget;
                const name = (form.elements.namedItem("name") as HTMLInputElement).value;
                const email = (form.elements.namedItem("email") as HTMLInputElement).value;
                const message = (form.elements.namedItem("message") as HTMLTextAreaElement).value;
                const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
                const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
                window.open(`mailto:abrahamv7714@gmail.com?subject=${subject}&body=${body}`, "_self");
              }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="text-sm font-medium text-zinc-400 pl-1">Name</label>
                    <input 
                      id="contact-name"
                      name="name"
                      type="text" 
                      required
                      placeholder="John Doe" 
                      className="w-full bg-[#0a0a0a] border border-zinc-800 rounded-lg px-4 py-3.5 text-sm focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-all text-zinc-100 placeholder:text-zinc-700"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-email" className="text-sm font-medium text-zinc-400 pl-1">Email</label>
                    <input 
                      id="contact-email"
                      name="email"
                      type="email" 
                      required
                      placeholder="john@example.com" 
                      className="w-full bg-[#0a0a0a] border border-zinc-800 rounded-lg px-4 py-3.5 text-sm focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-all text-zinc-100 placeholder:text-zinc-700"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="text-sm font-medium text-zinc-400 pl-1">Message Payload</label>
                  <textarea 
                    id="contact-message"
                    name="message"
                    required
                    placeholder="Tell me about your project..." 
                    rows={5}
                    className="w-full bg-[#0a0a0a] border border-zinc-800 rounded-lg px-4 py-3.5 text-sm focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 transition-all text-zinc-100 placeholder:text-zinc-700 resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-zinc-100 text-zinc-950 font-medium py-4 rounded-lg hover:bg-zinc-300 transition-colors flex items-center justify-center gap-2 text-base"
                >
                  Transmit Message <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900/50 bg-[#0a0a0a] py-12 mt-24">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="font-mono font-semibold tracking-tighter text-lg text-zinc-100">&lt;ABRAHAM/&gt;</div>
            <p className="text-zinc-500 font-mono text-xs">
              © {new Date().getFullYear()} // Designed & Engineered in India
            </p>
          </div>
          <div className="flex items-center gap-6 font-mono text-sm text-zinc-400">
            <a href="https://github.com/Abraham-v7714" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-100 transition-colors flex items-center gap-2">
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/abraham-v-0666473b3" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-100 transition-colors flex items-center gap-2">
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
