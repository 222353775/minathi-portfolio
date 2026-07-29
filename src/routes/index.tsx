import { createFileRoute } from "@tanstack/react-router";
import {
  Mail, Phone, MapPin, Github, Linkedin, ExternalLink, Calendar,
  Code2, Database, Cpu, Layers, TestTube2, Palette, Sparkles, Plug,
  ArrowRight, Award, CheckCircle2, GraduationCap,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

const skills = [
  { name: "Java Programming", icon: Code2 },
  { name: "Spring Boot & JPA", icon: Layers },
  { name: "SQL & Databases", icon: Database },
  { name: "Software Testing", icon: TestTube2 },
  { name: "Layered Architecture", icon: Cpu },
  { name: "Design Patterns", icon: Sparkles },
  { name: "Basic UI Design", icon: Palette },
  { name: "Prompt Engineering", icon: Sparkles },
  { name: "API Integration (Groq)", icon: Plug },
];

const projects = [
  {
    title: "MindForge (Frontend)",
    year: "2026",
    description:
        "AI-powered content generator frontend built with React, TypeScript, and Tailwind CSS. Allows users to generate text, code, and images with AI.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Vite"],
    github: "https://github.com/222353775/mindforge-studio",
  },
  {
    title: "MindForge (Backend)",
    year: "2026",
    description:
        "Spring Boot backend for MindForge with JWT authentication, REST APIs, and Groq AI integration for text, code, and image generation.",
    tech: ["Java", "Spring Boot", "MySQL", "Groq API"],
    github: "https://github.com/222353775/mindforge-backend",
  },
  {
    title: "Tech Nova Support Chatbot",
    year: "2026",
    description:
        "AI-powered customer support chatbot for a smart home device company. Designed a clean chat interface, integrated the Groq API, and applied prompt engineering to control AI behavior.",
    tech: ["HTML", "CSS", "JavaScript", "Groq API"],
    github: "https://github.com/222353775/tech-nova-support-chat",
  },
  {
    title: "busBuddy – Shuttle Booking System",
    year: "2025",
    description:
        "Fully functional shuttle booking system with QR code verification, built using JPA entities and layered architecture. Applied the Builder design pattern.",
    tech: ["Java", "Spring Boot", "JPA", "PostgreSQL"],
    github: "https://github.com/222353775/busBuddy",
  },
  {
    title: "TaskFlow – Task Management",
    year: "2025",
    description:
        "Task management application built with modern full-stack technologies. Allows users to create, track, and manage tasks efficiently.",
    tech: ["Java", "Spring Boot", "React", "MySQL"],
    github: "https://github.com/222353775/taskflow",
  },
  {
    title: "Hotel Booking Application",
    year: "2025",
    description:
        "Comprehensive hotel booking system with customer review functionality using JPA relationships. Contributed to Controller, Factory, Repository, and Service layers.",
    tech: ["Java", "Spring Boot", "JPA", "PostgreSQL"],
    github: "https://github.com/222353775/HotelBooking",
  },
  {
    title: "Study Buddy Chatbot",
    year: "2026",
    description:
        "AI study assistant that helps students understand concepts, plan study sessions, and improve their work. Uses a system prompt defining role, context, constraints, and output format.",
    tech: ["HTML", "CSS", "JavaScript", "Groq API"],
    github: "https://github.com/222353775/study-buddy",
  },
];

const certifications = [
  "Java Programming – LinkedIn Learning",
  "SQL Basics – LinkedIn Learning",
  "Problem Solving Techniques – LinkedIn Learning",
];

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Portfolio() {
  return (
      <div className="min-h-screen bg-background text-[color:var(--text-body)]">
        {/* Nav */}
        <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-lg">
          <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
            <a href="#top" className="font-bold text-secondary tracking-tight">
              Minathi<span className="text-primary">.</span>
            </a>
            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map((l) => (
                  <a key={l.href} href={l.href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                    {l.label}
                  </a>
              ))}
            </div>
            <a
                href="mailto:sheziminathi27@gmail.com"
                className="hidden rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 sm:inline-flex"
            >
              Hire Me
            </a>
          </nav>
        </header>

        {/* Hero */}
        <section id="top" className="relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.2fr_1fr] md:items-center md:py-28">
            <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              Available to Start
            </span>
              <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-secondary sm:text-5xl md:text-6xl">
                Minathi Fortune <span className="text-primary">Shezi</span>
              </h1>
              <p className="mt-4 text-lg font-medium text-secondary/80">
                ICT Application Development Student · Aspiring Software Developer
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                I build efficient, scalable backend systems with Java and Spring Boot — passionate about clean architecture, thoughtful design patterns, and shipping software that matters.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                    href="mailto:sheziminathi27@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/30"
                >
                  <Mail className="h-4 w-4" /> Hire Me
                </a>
                <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground shadow-lg shadow-accent/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-accent/30"
                >
                  <Calendar className="h-4 w-4" /> Book a Free Session
                </a>
                <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-secondary transition-all hover:-translate-y-0.5 hover:border-primary/40"
                >
                  View Work <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Cape Town, South Africa</span>
                <a href="https://github.com/222353775" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-primary">
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a href="https://www.linkedin.com/in/minathi-shezi-417509260" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-primary">
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </div>

            <div className="relative mx-auto animate-fade-up md:ml-auto">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-primary/20 via-transparent to-accent/20 blur-2xl" />
              <div className="relative animate-float">
                <div className="overflow-hidden rounded-3xl border-4 border-card bg-card shadow-2xl shadow-primary/20">
                  <img
                      src="/minathi.jpg"
                      alt="Minathi Fortune Shezi"
                      className="h-80 w-80 object-cover sm:h-96 sm:w-96"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-card px-4 py-3 shadow-lg">
                  <div className="flex items-center gap-2 text-xs font-semibold text-secondary">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    Open to opportunities
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <Section id="about" eyebrow="About" title="A little about me">
          <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
            <p className="text-lg leading-relaxed text-[color:var(--text-body)]">
              I am an ICT Application Development student with a strong foundation in Java programming, Spring Boot, and relational databases. I have practical experience developing backend systems, implementing JPA entities, and applying design patterns in team-based projects. I am passionate about building efficient, scalable software solutions and eager to contribute to meaningful projects in a professional workplace.
            </p>
            <div className="rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-3 text-secondary">
                <GraduationCap className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Education</h3>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">
                ICT Application Development
                <br />
                <span className="text-secondary font-medium">Cape Peninsula University of Technology</span>
              </p>
            </div>
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" eyebrow="Skills" title="What I work with" muted>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">
            {skills.map(({ name, icon: Icon }) => (
                <div
                    key={name}
                    className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="min-w-0 truncate text-sm font-semibold text-secondary">{name}</span>
                </div>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" eyebrow="Projects" title="Selected work">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
                <article
                    key={p.title}
                    className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold text-secondary">{p.title}</h3>
                    <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                  {p.year}
                </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                        <span key={t} className="rounded-md bg-primary/10 px-2 py-1 text-xs font-semibold text-primary">
                    {t}
                  </span>
                    ))}
                  </div>
                  <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-all group-hover:gap-3"
                  >
                    <Github className="h-4 w-4" /> View on GitHub <ExternalLink className="h-4 w-4" />
                  </a>
                </article>
            ))}
          </div>
        </Section>

        {/* Certifications */}
        <Section id="certifications" eyebrow="Certifications" title="Continuous learning" muted>
          <div className="grid gap-4 sm:grid-cols-3">
            {certifications.map((c) => (
                <div
                    key={c}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card-hover)]"
                >
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent">
                    <Award className="h-5 w-5" />
                  </div>
                  <p className="text-sm font-semibold text-secondary">{c}</p>
                </div>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" eyebrow="Contact" title="Let's build something together">
          <div className="grid gap-4 sm:grid-cols-2">
            <ContactCard icon={Mail} label="Email" value="sheziminathi27@gmail.com" href="mailto:sheziminathi27@gmail.com" />
            <ContactCard icon={Phone} label="Phone" value="063 317 5766" href="tel:+27633175766" />
            <ContactCard icon={Linkedin} label="LinkedIn" value="minathi-shezi" href="https://www.linkedin.com/in/minathi-shezi-417509260" />
            <ContactCard icon={Github} label="GitHub" value="222353775" href="https://github.com/222353775" />
          </div>
        </Section>

        {/* Footer */}
        <footer className="border-t border-border bg-card">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Minathi Fortune Shezi. All rights reserved.
            </p>
            <div className="flex items-center gap-5 text-sm text-muted-foreground">
              {navLinks.map((l) => (
                  <a key={l.href} href={l.href} className="transition-colors hover:text-primary">
                    {l.label}
                  </a>
              ))}
            </div>
          </div>
        </footer>
      </div>
  );
}

function Section({
                   id, eyebrow, title, children, muted = false,
                 }: { id: string; eyebrow: string; title: string; children: React.ReactNode; muted?: boolean }) {
  return (
      <section id={id} className={muted ? "bg-muted/40" : ""}>
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">{eyebrow}</span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-secondary sm:text-4xl">{title}</h2>
          </div>
          {children}
        </div>
      </section>
  );
}

function ContactCard({
                       icon: Icon, label, value, href,
                     }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; href: string }) {
  return (
      <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)]"
      >
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="mt-0.5 truncate text-sm font-semibold text-secondary">{value}</p>
        </div>
        <ExternalLink className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
      </a>
  );
}