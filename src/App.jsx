import { useEffect, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowUp,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { portfolioData } from "./data";

function GithubIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ className = "h-5 w-5" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const sectionReveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" },
  transition: { duration: 0.35, ease: "easeOut" },
};

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: "easeOut" },
  },
};

const navLinks = [
  { id: "about", label: "About", href: "#about" },
  { id: "journey", label: "Journey", href: "#journey" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const projectFilters = ["All", "MERN", "Java"];

function SectionHeading({ icon: Icon, title }) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14213D]/10 text-[#14213D] dark:bg-slate-800 dark:text-slate-200">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h2 className="text-2xl font-bold tracking-tight text-[#14213D] dark:text-white sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}

export default function App() {
  const { profile, about, education, internship, projects, skills, certifications } =
    portfolioData;

  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return false;
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [projectFilter, setProjectFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSkillTab, setActiveSkillTab] = useState(skills[0].category);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: -300, y: -300 });
  const [enableGlow, setEnableGlow] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    const sectionIds = ["hero", ...navLinks.map((l) => l.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reducedMotion) return;

    setEnableGlow(true);
    const onMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  useEffect(() => {
    const revealEls = document.querySelectorAll(".ag-reveal");
    if (!revealEls.length) return;

    revealEls.forEach((el) => el.classList.add("ag-pending"));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("ag-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filteredProjects = projects.filter((project) => {
    if (projectFilter === "All") return true;
    if (projectFilter === "MERN") {
      return project.tech.includes("React") && project.tech.includes("MongoDB");
    }
    if (projectFilter === "Java") {
      return project.tech.includes("Java") || project.tech.includes("Spring Boot");
    }
    return true;
  });

  const activeSkillGroup =
    skills.find((group) => group.category === activeSkillTab) || skills[0];

  const timelineItems = [
    {
      type: "internship",
      title: `${internship.company} — ${internship.role}`,
      period: internship.year,
      detail: internship.description,
      tech: internship.tech,
    },
    ...education.map((edu) => ({
      type: "education",
      title: edu.institution,
      period: edu.period,
      detail: edu.detail,
      tech: [],
    })),
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-hidden bg-[#FAF9F6] text-[#14213D] transition-colors duration-300 dark:bg-[#0B1120] dark:text-slate-100">
        {/* Soft Cursor-Following Glow (Desktop only) */}
        {enableGlow && (
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${cursorPos.x - 180}px, ${cursorPos.y - 180}px, 0)`,
            }}
            className="pointer-events-none fixed left-0 top-0 z-0 h-[360px] w-[360px] rounded-full bg-[#14213D] opacity-[0.06] blur-3xl transition-transform duration-700 ease-out dark:bg-slate-400 dark:opacity-[0.08]"
          />
        )}
        {/* Sticky Navbar with Scroll Progress Bar */}
        <header className="sticky top-0 z-50 border-b border-[#14213D]/10 bg-[#FAF9F6]/90 backdrop-blur-md dark:border-slate-800 dark:bg-[#0B1120]/90">
          <nav
            aria-label="Primary"
            className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2.5 sm:px-6"
          >
            <a
              href="#hero"
              className="inline-flex min-h-[44px] items-center text-lg font-bold tracking-tight text-[#14213D] dark:text-white"
            >
              {profile.name}
            </a>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    data-active={isActive}
                    className={`ag-nav-link inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "font-semibold text-[#14213D] dark:text-white"
                        : "text-[#14213D]/75 hover:text-[#14213D] dark:text-slate-300 dark:hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="flex items-center gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#14213D]/80 transition-colors hover:bg-[#14213D]/10 hover:text-[#14213D] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <GithubIcon className="h-5 w-5" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#14213D]/80 transition-colors hover:bg-[#14213D]/10 hover:text-[#14213D] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <LinkedinIcon className="h-5 w-5" />
              </a>
              <button
                type="button"
                onClick={() => setDarkMode((prev) => !prev)}
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#14213D]/80 transition-colors hover:bg-[#14213D]/10 hover:text-[#14213D] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#14213D]/80 transition-colors hover:bg-[#14213D]/10 md:hidden dark:text-slate-300 dark:hover:bg-slate-800"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </nav>

          {/* Scroll Progress Bar */}
          <motion.div
            style={{ scaleX }}
            className="h-0.5 origin-left bg-[#14213D] dark:bg-slate-300"
          />

          {/* Mobile Navigation */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden border-t border-[#14213D]/10 bg-[#FAF9F6] px-4 py-2 md:hidden dark:border-slate-800 dark:bg-[#0B1120]"
              >
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`inline-flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium ${
                        activeSection === link.id
                          ? "bg-[#14213D]/10 font-semibold text-[#14213D] dark:bg-slate-800 dark:text-white"
                          : "text-[#14213D]/85 hover:bg-[#14213D]/5 dark:text-slate-200 dark:hover:bg-slate-800"
                      }`}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main>
          {/* 1. Hero Section — Soft Navy Gradient */}
          <section
            id="hero"
            className="bg-gradient-to-br from-[#14213D]/[0.08] via-[#FAF9F6] to-[#14213D]/[0.04] dark:from-[#14213D]/40 dark:via-[#0B1120] dark:to-[#0F172A]"
          >
            <div className="mx-auto flex max-w-5xl flex-col-reverse items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 md:flex-row md:justify-between">
              <div className="ag-hero-rise max-w-xl text-center md:text-left">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#14213D]/70 dark:text-slate-400">
                  {profile.role}
                </p>
                <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#14213D] dark:text-white sm:text-5xl">
                  {profile.name}
                </h1>
                <p className="ag-hero-rise-delay mt-4 text-lg leading-relaxed text-[#14213D]/80 dark:text-slate-300">
                  {profile.intro}
                </p>

                <div className="ag-hero-rise-delay mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
                  <a
                    href="#projects"
                    className="ag-btn inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#14213D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3159] dark:bg-slate-100 dark:text-[#14213D] dark:hover:bg-white"
                  >
                    View Projects
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download
                    className="ag-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#14213D]/25 bg-white/70 px-5 py-2.5 text-sm font-semibold text-[#14213D] transition-colors hover:bg-white dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </a>
                  <div className="flex items-center gap-2">
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#14213D]/20 bg-white/70 text-[#14213D] transition-colors hover:bg-white dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <GithubIcon className="h-5 w-5" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-[#14213D]/20 bg-white/70 text-[#14213D] transition-colors hover:bg-white dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                      <LinkedinIcon className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="ag-float shrink-0">
                <div className="h-60 w-60 overflow-hidden rounded-2xl border-2 border-[#14213D]/15 bg-white shadow-md dark:border-slate-700 sm:h-72 sm:w-72">
                  <img
                    src={profile.photo}
                    alt="Aishwarya S"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 2. About Section */}
          <section id="about" className="ag-reveal bg-[#FAF9F6] py-16 dark:bg-[#0B1120]">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <h2 className="mb-6 text-2xl font-bold tracking-tight text-[#14213D] dark:text-white sm:text-3xl">
                About
              </h2>
              <div className="ag-card rounded-xl border border-[#14213D]/10 border-l-4 border-l-[#14213D] bg-white p-6 shadow-xs dark:border-slate-800 dark:border-l-slate-300 dark:bg-slate-900/70 sm:p-8">
                <p className="max-w-3xl text-base leading-relaxed text-[#14213D]/85 dark:text-slate-300 sm:text-lg">
                  {about}
                </p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {[
                    "B.E. 2024–2028",
                    "CGPA 8.26 (up to 4th sem)",
                    "MERN & Java Spring Boot",
                    "RAMPeX 2026 Intern",
                  ].map((highlight) => (
                    <span
                      key={highlight}
                      className="ag-btn inline-flex items-center rounded-lg bg-[#14213D]/8 px-3.5 py-1.5 text-xs font-semibold text-[#14213D] dark:bg-slate-800 dark:text-slate-200 sm:text-sm"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 3. Education & Internship Animated Timeline */}
          <section
            id="journey"
            className="ag-reveal border-y border-[#14213D]/10 bg-[#F3F2EE] py-16 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <SectionHeading icon={GraduationCap} title="Education & Internship" />
              <div className="relative ml-3 space-y-6 border-l-2 border-[#14213D]/20 pl-6 dark:border-slate-700">
                {timelineItems.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.3, delay: idx * 0.08 }}
                    className="ag-card relative rounded-xl border border-[#14213D]/10 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[33px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#14213D] bg-[#FAF9F6] dark:border-slate-300 dark:bg-[#0B1120] ${
                        idx === 0 ? "ring-4 ring-[#14213D]/15 dark:ring-slate-300/20" : ""
                      }`}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {item.type === "internship" ? (
                          <Briefcase className="h-4 w-4 text-[#14213D]/70 dark:text-slate-400" />
                        ) : (
                          <GraduationCap className="h-4 w-4 text-[#14213D]/70 dark:text-slate-400" />
                        )}
                        <h3 className="text-lg font-semibold text-[#14213D] dark:text-white">
                          {item.title}
                        </h3>
                      </div>
                      <span className="rounded-full bg-[#14213D]/10 px-3 py-1 text-xs font-semibold text-[#14213D] dark:bg-slate-800 dark:text-slate-200">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#14213D]/85 dark:text-slate-300">
                      {item.detail}
                    </p>
                    {item.tech.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.tech.map((t) => (
                          <span
                            key={t}
                            className="ag-btn rounded-md bg-[#14213D]/8 px-2.5 py-1 text-xs font-medium text-[#14213D] dark:bg-slate-800 dark:text-slate-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Projects Section with Filter Tabs & Modal */}
          <section id="projects" className="ag-reveal bg-[#FAF9F6] py-16 dark:bg-[#0B1120]">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#14213D]/10 text-[#14213D] dark:bg-slate-800 dark:text-slate-200">
                    <Code2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight text-[#14213D] dark:text-white sm:text-3xl">
                    Projects
                  </h2>
                </div>

                {/* Filter Tabs */}
                <div role="tablist" aria-label="Filter projects" className="flex gap-2">
                  {projectFilters.map((filter) => {
                    const active = projectFilter === filter;
                    return (
                      <button
                        key={filter}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setProjectFilter(filter)}
                        className={`min-h-[44px] rounded-lg px-4 text-sm font-semibold transition-colors ${
                          active
                            ? "bg-[#14213D] text-white dark:bg-slate-100 dark:text-[#14213D]"
                            : "border border-[#14213D]/20 bg-white text-[#14213D]/80 hover:bg-[#14213D]/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                        }`}
                      >
                        {filter}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project) => (
                    <motion.article
                      layout
                      key={project.title}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25 }}
                      whileHover={{ y: -4 }}
                      className="ag-card flex flex-col justify-between rounded-xl border border-[#14213D]/10 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] rounded-lg"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="text-xl font-semibold text-[#14213D] dark:text-white">
                            {project.title}
                          </h3>
                          <span className="text-xs font-semibold text-[#14213D]/60 dark:text-slate-400">
                            {project.year}
                          </span>
                        </div>

                        <div className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#14213D]/85 dark:text-slate-300">
                          <p>
                            <span className="font-semibold text-[#14213D] dark:text-white">
                              Problem:{" "}
                            </span>
                            {project.problem}
                          </p>
                          <p>
                            <span className="font-semibold text-[#14213D] dark:text-white">
                              Solution:{" "}
                            </span>
                            {project.solution}
                          </p>
                        </div>
                      </button>

                      <div className="mt-6">
                        <div className="flex flex-wrap gap-2">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md bg-[#14213D]/8 px-2.5 py-1 text-xs font-medium text-[#14213D] dark:bg-slate-800 dark:text-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex min-h-[44px] items-center rounded-lg bg-[#14213D]/10 px-4 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#14213D]/20 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                          >
                            View Details
                          </button>
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#14213D]/20 px-4 text-sm font-medium text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-100 dark:hover:text-[#14213D]"
                          >
                            <GithubIcon className="h-4 w-4" />
                            GitHub
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* 5. Skills Section — Grouped in Tabs */}
          <section
            id="skills"
            className="ag-reveal border-y border-[#14213D]/10 bg-[#F3F2EE] py-16 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <h2 className="mb-6 text-2xl font-bold tracking-tight text-[#14213D] dark:text-white sm:text-3xl">
                Skills
              </h2>

              <div
                role="tablist"
                aria-label="Skill categories"
                className="mb-6 flex flex-wrap gap-2"
              >
                {skills.map((group) => {
                  const active = activeSkillTab === group.category;
                  return (
                    <button
                      key={group.category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveSkillTab(group.category)}
                      className={`ag-btn min-h-[44px] rounded-lg px-4 text-sm font-semibold transition-colors ${
                        active
                          ? "bg-[#14213D] text-white dark:bg-slate-100 dark:text-[#14213D]"
                          : "border border-[#14213D]/20 bg-white text-[#14213D]/80 hover:bg-[#14213D]/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                      }`}
                    >
                      {group.category}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                className="ag-card rounded-xl border border-[#14213D]/10 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSkillTab}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="flex flex-wrap gap-2.5"
                  >
                    {activeSkillGroup.items.map((skill, idx) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: idx * 0.03 }}
                        className="ag-btn rounded-lg bg-[#14213D]/8 px-3.5 py-2 text-sm font-medium text-[#14213D] dark:bg-slate-800 dark:text-slate-200"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </section>

          {/* 6. Certifications Section */}
          <section id="certifications" className="ag-reveal bg-[#FAF9F6] py-16 dark:bg-[#0B1120]">
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <SectionHeading icon={Award} title="Certifications" />
              <div className="grid gap-4 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start justify-between gap-4 rounded-xl border border-[#14213D]/10 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/70"
                  >
                    <div>
                      <h3 className="font-semibold text-[#14213D] dark:text-white">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#14213D]/75 dark:text-slate-300">
                        {cert.issuer}
                      </p>
                    </div>
                    <span className="shrink-0 text-xs font-semibold text-[#14213D]/60 dark:text-slate-400">
                      {cert.year}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Contact Section with Copy Email */}
          <section
            id="contact"
            className="ag-reveal border-t border-[#14213D]/10 bg-[#F3F2EE] py-16 dark:border-slate-800 dark:bg-[#111827]"
          >
            <div className="mx-auto max-w-5xl px-4 sm:px-6">
              <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#14213D] dark:text-white sm:text-3xl">
                Contact
              </h2>
              <p className="mb-6 max-w-xl text-sm text-[#14213D]/80 dark:text-slate-300 sm:text-base">
                Open to campus placement opportunities and software development roles.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14213D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3159] dark:bg-slate-100 dark:text-[#14213D] dark:hover:bg-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#14213D]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#14213D]/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#14213D]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#14213D]/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  LinkedIn
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#14213D]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#14213D]/5 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-[#14213D]/10 bg-[#FAF9F6] py-6 text-center text-xs text-[#14213D]/60 dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-400">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </footer>

        {/* Back to Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="fixed bottom-6 right-6 z-40 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-[#14213D] text-white shadow-lg transition-colors hover:bg-[#1e3159] dark:bg-slate-100 dark:text-[#14213D] dark:hover:bg-white"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 8 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg rounded-2xl border border-[#14213D]/15 bg-white p-6 shadow-xl dark:border-slate-700 dark:bg-slate-900"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3
                      id="modal-title"
                      className="text-2xl font-bold text-[#14213D] dark:text-white"
                    >
                      {selectedProject.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#14213D]/60 dark:text-slate-400">
                      {selectedProject.year}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close modal"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#14213D]/70 hover:bg-[#14213D]/10 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#14213D]/85 dark:text-slate-300">
                  <p>
                    <span className="font-semibold text-[#14213D] dark:text-white">
                      Problem:{" "}
                    </span>
                    {selectedProject.problem}
                  </p>
                  <p>
                    <span className="font-semibold text-[#14213D] dark:text-white">
                      Solution:{" "}
                    </span>
                    {selectedProject.solution}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-[#14213D]/8 px-2.5 py-1 text-xs font-medium text-[#14213D] dark:bg-slate-800 dark:text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex justify-end gap-3">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#14213D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3159] dark:bg-slate-100 dark:text-[#14213D] dark:hover:bg-white"
                  >
                    <GithubIcon className="h-4 w-4" />
                    View on GitHub
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
