import { useEffect, useState, useRef } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import NotFound from "@/pages/not-found";
import { motion, MotionConfig } from "framer-motion";
import Lenis from "lenis";
import {
  SiReact,
  SiNextdotjs,
  SiLinux,
  SiCloudflare,
  SiGit,
  SiDiscord,
  SiInstagram,
  SiJavascript,
  SiTypescript,
  SiPython,
  SiDotnet,
  SiNodedotjs,
  SiHtml5,
  SiCss,
  SiMongodb,
  SiSqlite,
} from "react-icons/si";
import { Mail, Copy, Check, ArrowUpRight, MessageCircle } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import KernelShowcase from "@/components/KernelShowcase";
import LanyardCard from "@/components/LanyardCard";
import { useLanyard } from "@/hooks/useLanyard";
import { profileSnapshot } from "./profileSnapshot";

const avatarUrl = `${import.meta.env.BASE_URL}${profileSnapshot.avatar}`;
const DISCORD_ID = "1347300034701561906";
const NAME = "Shripal Singh";

// ── Smooth scroll ──────────────────────────────────────────────

function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    const lenis = new Lenis({
      duration: 0.85,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onAnchor = (e: MouseEvent) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const link = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      const navHeight = document.querySelector("nav")?.getBoundingClientRect().height ?? 80;
      lenis.scrollTo(el, { offset: -(navHeight + 12), duration: 0.85 });
    };
    document.addEventListener("click", onAnchor);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("click", onAnchor);
      lenis.destroy();
    };
  }, []);
}

// ── Navigation ─────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { data } = useLanyard(DISCORD_ID);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const u = data?.discord_user;
  const liveAvatar = u?.avatar && u.avatar !== profileSnapshot.avatarHash
    ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.${u.avatar.startsWith("a_") ? "gif" : "png"}?size=128`
    : avatarUrl;
  const decorationAsset = u?.avatar_decoration_data?.asset;
  const decorationUrl = decorationAsset && decorationAsset !== profileSnapshot.decorationAsset
    ? `https://cdn.discordapp.com/avatar-decoration-presets/${decorationAsset}.png?size=160&passthrough=true`
    : (!u || decorationAsset === profileSnapshot.decorationAsset) && profileSnapshot.decoration
      ? `${import.meta.env.BASE_URL}${profileSnapshot.decoration}` : null;

  return (
    <motion.nav
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={`portfolio-nav fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-card/90 backdrop-blur-xl border-b border-border/80 shadow-sm" : ""
      }`}
    >
      <div className="nav-inner max-w-7xl mx-auto px-3.5 sm:px-6 py-3 sm:py-4 flex flex-wrap items-center justify-between gap-y-2">
        <motion.a
          href="#top"
          whileHover={{ scale: 1.05 }}
          className="nav-brand flex items-center gap-2.5 sm:gap-3 group"
        >
          <div className="relative h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0 flex items-center justify-center">
            <img
              src={liveAvatar}
              loading="eager"
              fetchPriority="high"
              onError={(e) => { const img = e.currentTarget; if (img.getAttribute("src") !== avatarUrl) img.src = avatarUrl; }}
              alt="Shripal Singh"
              className="w-full h-full rounded-full object-cover ring-2 ring-border group-hover:ring-ring transition-all"
            />
            {decorationUrl && (
              <img
                src={decorationUrl}
                loading="eager"
                fetchPriority="high"
                alt="Avatar Decoration"
                className="absolute -top-[12%] -left-[12%] w-[124%] h-[124%] max-w-none pointer-events-none select-none z-10"
              />
            )}
          </div>
          <span className="font-semibold text-sm sm:text-base text-foreground tracking-tight">Shripal Singh</span>
        </motion.a>

        <div className="nav-links flex items-center gap-2 sm:gap-4 md:gap-6 max-sm:w-full max-sm:justify-between">
          <a href="#about" className="text-xs sm:text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors">
            About
          </a>
          <a href="#projects" className="text-xs sm:text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors">
            Projects
          </a>
          <a href="#stack" className="text-xs sm:text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors">
            Stack
          </a>
          <ThemeToggle />
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-xs sm:text-sm md:text-base px-3.5 py-1.5 sm:px-5 sm:py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/85 transition-colors"
          >
            Contact
          </motion.a>
        </div>
      </div>
    </motion.nav>
  );
}

// ── Fade in on scroll ──────────────────────────────────────────

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {

  return (
    <div>
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ── Hero ───────────────────────────────────────────────────────

function Hero() {
  return (
    <section id="top" className="hero-section relative min-h-[60vh] flex flex-col justify-center px-4 sm:px-6 pt-36 sm:pt-28 pb-6 sm:pb-12 overflow-hidden">
      {/* Adaptive accent mesh and technical grid */}
      <div className="absolute inset-0 hero-gradient pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="text-center lg:text-left">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Main Headline & Description */}
            <div className="lg:col-span-7">
              <div className="brand-chip mb-5"><span className="h-1.5 w-1.5 rounded-full bg-current" /> Software / Systems / Automation</div>
              <motion.h1
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="hero-title font-bold tracking-tight leading-[1.06] mb-4 sm:mb-6"
              >
                Building reliable software &{" "}
                <span className="font-serif italic font-normal brand-text">
                  scalable systems.
                </span>
              </motion.h1>

              <motion.p
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mb-6 sm:mb-8 leading-relaxed font-normal"
              >
                Hey, I'm <strong className="font-semibold text-foreground">Shripal Singh</strong> — a student and software enthusiast from India.
                I enjoy game modding, building automation tools, and exploring software internals.
              </motion.p>

              <motion.div
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
              >
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-primary text-primary-foreground text-xs sm:text-sm font-medium rounded-xl hover:bg-primary/85 transition-colors shadow-md shadow-black/5"
                >
                  Explore Work
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    →
                  </motion.span>
                </motion.a>

                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 border border-border bg-card text-foreground text-xs sm:text-sm font-medium rounded-xl hover:border-ring hover:bg-muted transition-colors shadow-sm"
                >
                  Get in Touch
                </motion.a>
              </motion.div>
            </div>

            <div className="lg:col-span-5 min-w-0 w-full"><KernelShowcase /></div>
          </div>

          {/* Quick Metrics Strip */}
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-border/80 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4"
          >
            {[
              { value: "C#", label: "Programming", sub: "software exploration" },
              { value: "C++", label: "Systems", sub: "learning internals" },
              { value: "Web", label: "Development", sub: "creative interfaces" },
              { value: "∞", label: "Learning", sub: "continuous improvement" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -2 }}
                className="metric-card p-3 sm:p-4 rounded-xl bg-card/80 border border-border hover:border-border transition-all text-center lg:text-left"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight brand-text mb-0.5">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs font-semibold text-foreground uppercase tracking-wider">{stat.label}</div>
                <div className="text-[10px] sm:text-[11px] text-muted-foreground font-mono hidden xs:block">{stat.sub}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Mouse Scroll Down Indicator */}
          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mt-6 sm:mt-8 flex flex-col items-center justify-center gap-1.5 cursor-pointer group select-none"
            onClick={() => {
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-muted-foreground group-hover:text-foreground transition-colors">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-5 h-8 sm:w-6 sm:h-9 rounded-full border-2 border-border group-hover:border-ring flex items-start justify-center p-1 sm:p-1.5 transition-colors"
            >
              <motion.div
                animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-muted-foreground group-hover:bg-foreground transition-colors"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── About ──────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 bg-muted/50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-muted-foreground" />
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">About Me</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start">
            <div className="lg:col-span-7">
              <motion.h3
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 leading-tight tracking-tight"
              >
                Crafting robust software,<br />
                <span className="font-serif italic font-normal text-muted-foreground">
                  from prototype to scale.
                </span>
              </motion.h3>

              <div className="space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed font-normal">
                <motion.p
                  initial={false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  I enjoy game modding, experimenting with code, and developing automation tools that simplify repetitive tasks. I'm curious about how software works under the hood and enjoy debugging and exploring new technologies.
                </motion.p>
                <motion.p
                  initial={false}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                >
                  I am a <strong className="text-foreground font-semibold">Software Enthusiast</strong> interested in building practical tools and improving my programming skills.
                </motion.p>
              </div>

              {/* Core Disciplines Badges */}
              <div className="mt-8 pt-8 border-t border-border/80">
                <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4">Core Focus Areas</div>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    "Game Modding",
                    "Automation",
                    "Software Development",
                    "Programming",
                    "Debugging",
                    "Web Development",
                    "Computer Science",
                  ].map((area, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-card border border-border text-foreground shadow-2xs hover:border-ring transition-colors"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {[
                { value: "Code", label: "Development", note: "Practical learning" },
                { value: "Debug", label: "Analysis", note: "Problem solving" },
                { value: "Web", label: "Interfaces", note: "Creative work" },
                { value: "Learn", label: "Growth", note: "New technologies" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={false}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="editorial-card p-3 sm:p-6 text-center cursor-default rounded-2xl flex flex-col justify-center"
                >
                  <div className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider font-semibold text-foreground mb-1">{stat.label}</div>
                  <div className="text-[11px] text-muted-foreground font-mono">{stat.note}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ── Projects ───────────────────────────────────────────────────

function Projects() {
  const projects: { title: string; tag: string; description: string; stack: string[]; url?: string; status: string }[] = [
    { title: "Personal Portfolio", tag: "Web Development", description: "A minimal portfolio adapted from the Rai template to showcase my interests and future work.", stack: ["React", "TypeScript", "Vite"], status: "Personal" },
    { title: "Programming Experiments", tag: "Learning", description: "A space for future programming projects and experiments.", stack: ["C#", "C++"], status: "Planned" },
    { title: "Software Notes", tag: "Learning", description: "A space for technical notes and discoveries as I learn.", stack: ["Research", "Debugging"], status: "Planned" },
  ];

  return (
    <section id="projects" className="py-20 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-muted-foreground" />
            <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Selected Work</span>
          </div>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold mb-16 max-w-2xl tracking-tight">
            Personal projects and learning experiments.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <div className="editorial-card p-4 sm:p-8 h-full rounded-2xl flex flex-col justify-between group">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div className="inline-flex items-center gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-medium">
                        {project.tag}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-muted text-muted-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-muted-foreground transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-border mt-auto">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-muted/80 text-muted-foreground"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-foreground hover:text-neutral-600 transition-colors group/link"
                    >
                      Visit Live System
                      <ArrowUpRight
                        size={14}
                        className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                      />
                    </a>
                  ) : (
                    <span className="text-xs text-muted-foreground font-mono">No public link yet</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Stack ──────────────────────────────────────────────────────

function Stack() {
  const categories = [
    {
      title: "Languages",
      items: [
        { name: "JavaScript", Icon: SiJavascript },
        { name: "TypeScript", Icon: SiTypescript },
        { name: "Python", Icon: SiPython },
        { name: "C#", Icon: SiDotnet },
      ],
    },
    {
      title: "Frontend",
      items: [
        { name: "HTML", Icon: SiHtml5 },
        { name: "CSS", Icon: SiCss },
        { name: "React", Icon: SiReact },
        { name: "Next.js", Icon: SiNextdotjs },
      ],
    },
    {
      title: "Backend & Data",
      items: [
        { name: "Node.js", Icon: SiNodedotjs },
        { name: "MongoDB", Icon: SiMongodb },
        { name: "SQLite", Icon: SiSqlite },
      ],
    },
    {
      title: "Tools & Infra",
      items: [
        { name: "Linux", Icon: SiLinux },
        { name: "Cloudflare", Icon: SiCloudflare },
        { name: "Git", Icon: SiGit },
      ],
    },
  ];

  return (
    <section id="stack" className="py-20 sm:py-32 px-4 sm:px-6 bg-muted/50">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Tech Stack</h2>
          <p className="text-4xl md:text-5xl font-bold mb-16 max-w-2xl">
            Technologies I am exploring
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-4 sm:gap-8">
          {categories.map((cat, ci) => (
            <FadeIn key={cat.title} delay={ci * 0.1}>
              <motion.div
                initial={false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: ci * 0.1 }}
                className="editorial-card p-8"
              >
                <h3 className="text-lg font-bold mb-6">{cat.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {cat.items.map((tech, i) => (
                    <motion.div
                      key={tech.name}
                      initial={false}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: ci * 0.1 + i * 0.05 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="inline-flex min-w-0 max-w-full items-center gap-2 px-3 sm:px-4 py-3 bg-card border border-border rounded-xl hover:border-ring hover:shadow-md transition-all cursor-default"
                    >
                      <tech.Icon className="text-xl" />
                      <span className="font-medium break-words min-w-0">{tech.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Contact ────────────────────────────────────────────────────

function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Contact</h2>
          <p className="text-4xl md:text-5xl font-bold mb-16 max-w-2xl">Connect with me</p>
        </FadeIn>
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-12">
          <FadeIn delay={0.1}>
            <div className="editorial-card p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl font-bold mb-5">Get in Touch</h3>
              <div className="grid gap-3">
                <a href="mailto:0xshripal@gmail.com" className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:bg-muted hover:border-ring transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <span className="shrink-0 rounded-lg bg-muted p-2.5"><Mail size={19} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">Email</span><span className="block text-xs sm:text-sm text-muted-foreground break-all">0xshripal@gmail.com</span></span>
                  <ArrowUpRight size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                </a>
                <a href="https://www.instagram.com/0x_shripal/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 hover:bg-muted hover:border-ring transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <span className="shrink-0 rounded-lg bg-muted p-2.5"><SiInstagram size={19} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">Instagram</span><span className="block text-xs sm:text-sm text-muted-foreground">@0x_shripal</span></span>
                  <ArrowUpRight size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                </a>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>{DISCORD_ID ? <LanyardCard userId={DISCORD_ID} /> : <div className="editorial-card p-6"><p className="text-sm text-muted-foreground">Social profiles coming soon.</p></div>}</FadeIn>
        </div>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-4xl mx-auto flex items-center justify-between text-sm text-muted-foreground">
        <p>
          <span className="text-foreground">{NAME}</span>
        </p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}

// ── Main app ───────────────────────────────────────────────────

function Home() {

  useSmoothScroll();

  return (
    <>

      <div className="portfolio-shell min-h-screen bg-background relative">
        <Nav />
        <Hero />
        <About />
        <Projects />
        <Stack />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
    </MotionConfig>
  );
}
