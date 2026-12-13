import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Briefcase,
  Code2,
  Download,
  ExternalLink,
  GraduationCap,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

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
import { portfolioData } from "./data";

const fadeIn = {
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: "some" },
  transition: { duration: 0.4, ease: "easeOut" },
};

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Internship", href: "#internship" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

function SectionHeading({ icon: Icon, title }) {
  return (
    <div className="mb-8 flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#14213D]/10 text-[#14213D] dark:bg-slate-800 dark:text-slate-200">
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

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#14213D] transition-colors duration-200 dark:bg-[#0B1120] dark:text-slate-100">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 border-b border-[#14213D]/10 bg-[#FAF9F6]/90 backdrop-blur-md dark:border-slate-800 dark:bg-[#0B1120]/90">
        <nav
          aria-label="Primary"
          className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3.5 sm:px-6"
        >
          <a
            href="#hero"
            className="text-lg font-bold tracking-tight text-[#14213D] dark:text-white"
          >
            {profile.name}
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#14213D]/80 transition-colors hover:text-[#14213D] dark:text-slate-300 dark:hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="rounded-lg p-2 text-[#14213D]/80 transition-colors hover:bg-[#14213D]/10 hover:text-[#14213D] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <GithubIcon className="h-5 w-5" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="rounded-lg p-2 text-[#14213D]/80 transition-colors hover:bg-[#14213D]/10 hover:text-[#14213D] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <LinkedinIcon className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
              className="rounded-lg p-2 text-[#14213D]/80 transition-colors hover:bg-[#14213D]/10 hover:text-[#14213D] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="rounded-lg p-2 text-[#14213D]/80 transition-colors hover:bg-[#14213D]/10 md:hidden dark:text-slate-300 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-[#14213D]/10 bg-[#FAF9F6] px-4 py-3 md:hidden dark:border-slate-800 dark:bg-[#0B1120]">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-[#14213D]/85 hover:bg-[#14213D]/5 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6">
        {/* 1. Hero Section */}
        <section
          id="hero"
          className="flex flex-col-reverse items-center gap-10 py-16 sm:py-24 md:flex-row md:justify-between"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="max-w-xl text-center md:text-left"
          >
            <p className="text-sm font-semibold uppercase tracking-wider text-[#14213D]/70 dark:text-slate-400">
              {profile.role}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight text-[#14213D] dark:text-white sm:text-5xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#14213D]/80 dark:text-slate-300">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 md:justify-start">
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-lg bg-[#14213D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3159] dark:bg-slate-100 dark:text-[#14213D] dark:hover:bg-white"
              >
                View Projects
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#14213D]/25 px-5 py-2.5 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#14213D]/5 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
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
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#14213D]/20 text-[#14213D] transition-colors hover:bg-[#14213D]/5 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <GithubIcon className="h-5 w-5" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#14213D]/20 text-[#14213D] transition-colors hover:bg-[#14213D]/5 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <LinkedinIcon className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
            className="shrink-0"
          >
            <div className="h-60 w-60 overflow-hidden rounded-2xl border-2 border-[#14213D]/15 bg-white shadow-sm dark:border-slate-700 sm:h-72 sm:w-72">
              <img
                src={profile.photo}
                alt="Aishwarya S"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </section>

        {/* 2. About Section */}
        <motion.section {...fadeIn} id="about" className="border-t border-[#14213D]/10 py-16 dark:border-slate-800">
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#14213D] dark:text-white sm:text-3xl">
            About
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-[#14213D]/85 dark:text-slate-300 sm:text-lg">
            {about}
          </p>
        </motion.section>

        {/* 3. Education Section */}
        <motion.section
          {...fadeIn}
          id="education"
          className="border-t border-[#14213D]/10 py-16 dark:border-slate-800"
        >
          <SectionHeading icon={GraduationCap} title="Education" />
          <div className="grid gap-5 md:grid-cols-2">
            {education.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-xl border border-[#14213D]/10 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold text-[#14213D] dark:text-white">
                    {edu.institution}
                  </h3>
                  <span className="text-sm font-medium text-[#14213D]/65 dark:text-slate-400">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#14213D]/80 dark:text-slate-300">
                  {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 4. Internship Section */}
        <motion.section
          {...fadeIn}
          id="internship"
          className="border-t border-[#14213D]/10 py-16 dark:border-slate-800"
        >
          <SectionHeading icon={Briefcase} title="Internship" />
          <div className="rounded-xl border border-[#14213D]/10 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/60">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold text-[#14213D] dark:text-white">
                  {internship.company}
                </h3>
                <p className="text-sm font-medium text-[#14213D]/70 dark:text-slate-400">
                  {internship.role}
                </p>
              </div>
              <span className="rounded-full bg-[#14213D]/10 px-3 py-1 text-xs font-semibold text-[#14213D] dark:bg-slate-800 dark:text-slate-200">
                {internship.year}
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#14213D]/85 dark:text-slate-300 sm:text-base">
              {internship.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {internship.tech.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-[#14213D]/8 px-2.5 py-1 text-xs font-medium text-[#14213D] dark:bg-slate-800 dark:text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.section>

        {/* 5. Projects Section */}
        <motion.section
          {...fadeIn}
          id="projects"
          className="border-t border-[#14213D]/10 py-16 dark:border-slate-800"
        >
          <SectionHeading icon={Code2} title="Projects" />
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col justify-between rounded-xl border border-[#14213D]/10 bg-white p-6 shadow-xs transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900/60"
              >
                <div>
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
                </div>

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
                  <div className="mt-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-[#14213D]/20 px-4 py-2 text-sm font-medium text-[#14213D] transition-colors hover:bg-[#14213D] hover:text-white dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-100 dark:hover:text-[#14213D]"
                    >
                      <GithubIcon className="h-4 w-4" />
                      GitHub
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </motion.section>

        {/* 6. Skills Section */}
        <motion.section
          {...fadeIn}
          id="skills"
          className="border-t border-[#14213D]/10 py-16 dark:border-slate-800"
        >
          <h2 className="mb-8 text-2xl font-bold tracking-tight text-[#14213D] dark:text-white sm:text-3xl">
            Skills
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-xl border border-[#14213D]/10 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/60"
              >
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#14213D]/70 dark:text-slate-400">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-[#14213D]/8 px-3 py-1 text-sm font-medium text-[#14213D] dark:bg-slate-800 dark:text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 7. Certifications Section */}
        <motion.section
          {...fadeIn}
          id="certifications"
          className="border-t border-[#14213D]/10 py-16 dark:border-slate-800"
        >
          <SectionHeading icon={Award} title="Certifications" />
          <div className="grid gap-4 sm:grid-cols-2">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex items-start justify-between gap-4 rounded-xl border border-[#14213D]/10 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900/60"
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
        </motion.section>

        {/* 8. Contact Section */}
        <motion.section
          {...fadeIn}
          id="contact"
          className="border-t border-[#14213D]/10 py-16 dark:border-slate-800"
        >
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-[#14213D] dark:text-white sm:text-3xl">
            Contact
          </h2>
          <p className="mb-6 max-w-xl text-sm text-[#14213D]/80 dark:text-slate-300 sm:text-base">
            Open to campus placement opportunities and software development roles.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#14213D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1e3159] dark:bg-slate-100 dark:text-[#14213D] dark:hover:bg-white"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#14213D]/25 px-4 py-2.5 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#14213D]/5 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[#14213D]/25 px-4 py-2.5 text-sm font-semibold text-[#14213D] transition-colors hover:bg-[#14213D]/5 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </motion.section>
      </main>

      <footer className="border-t border-[#14213D]/10 py-6 text-center text-xs text-[#14213D]/60 dark:border-slate-800 dark:text-slate-400">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </div>
  );
}
