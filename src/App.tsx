import { useEffect, useState, useRef } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import NotFound from "@/pages/not-found";
import { motion, useInView } from "framer-motion";
import Lenis from "lenis";
import {
  SiReact,
  SiNextdotjs,
  SiLinux,
  SiCloudflare,
  SiGit,
  SiDiscord,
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
import LanyardCard from "@/components/LanyardCard";
import BougainvilleaCorner from "@/components/BougainvilleaCorner";
import { useLanyard } from "@/hooks/useLanyard";

const avatarUrl = `${import.meta.env.BASE_URL}avatar.png`;
const handImageUrl = `${import.meta.env.BASE_URL}hand-bg.png`;
const DISCORD_ID = ""; // Optional: your public Discord user ID
const NAME = "Shripal Singh";

// ── Page slice reveal loader ──────────────────────────────────

function PageSliceLoader({ onComplete }: { onComplete: () => void }) {
  const slices = 6;
  const [stage, setStage] = useState<"joining" | "exit">("joining");

  useEffect(() => {
    // Stage 1: Slices join into a single page
    const exitTimer = setTimeout(() => {
      setStage("exit");
    }, 900);

    // Stage 2: Finished sliding out
    const finishTimer = setTimeout(() => {
      onComplete();
    }, 1700);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[100] flex overflow-hidden pointer-events-none">
      {Array.from({ length: slices }).map((_, i) => {
        const startFromTop = i % 2 === 0;
        return (
          <motion.div
            key={i}
            className="flex-1 bg-[#111113] border-r border-neutral-800/80 last:border-r-0 relative shadow-2xl h-full flex flex-col justify-between p-6"
            initial={{ y: startFromTop ? "-100%" : "100%" }}
            animate={
              stage === "joining"
                ? { y: 0 }
                : { y: "-100%" }
            }
            transition={
              stage === "joining"
                ? {
                    duration: 0.65,
                    delay: i * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }
                : {
                    duration: 0.75,
                    delay: i * 0.06,
                    ease: [0.76, 0, 0.24, 1],
                  }
            }
          >
            {/* Architectural sheet indicators */}
            <span className="text-[10px] font-mono text-neutral-600 select-none">
              SEC_{String(i + 1).padStart(2, "0")}
            </span>
            <div className="w-full h-[1px] bg-neutral-800/40 my-auto" />
            <span className="text-[10px] font-mono text-neutral-600 select-none">
              SYS//{(i + 1) * 16}
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}

// ── Smooth scroll ──────────────────────────────────────────────

function useSmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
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
      const target = e.target as HTMLElement;
      const link = target.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") return;
      const id = href.slice(1);
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -80, duration: 1.2 });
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
  const liveAvatar = u?.avatar
    ? `https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.${u.avatar.startsWith("a_") ? "gif" : "png"}?size=128`
    : avatarUrl;
  const decorationAsset = u?.avatar_decoration_data?.asset;
  const decorationUrl = decorationAsset
    ? `https://cdn.discordapp.com/avatar-decoration-presets/${decorationAsset}.png?size=160&passthrough=true`
    : null;

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-xl border-b border-gray-200/80 shadow-sm" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        <motion.a
          href="#top"
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-2.5 sm:gap-3 group"
        >
          <div className="relative h-8 w-8 sm:h-10 sm:w-10 flex-shrink-0 flex items-center justify-center">
            <img
              src={liveAvatar}
              alt="Shripal Singh"
              className="w-full h-full rounded-full object-cover ring-2 ring-gray-200 group-hover:ring-gray-400 transition-all"
            />
            {decorationUrl && (
              <img
                src={decorationUrl}
                alt="Avatar Decoration"
                className="absolute -top-[12%] -left-[12%] w-[124%] h-[124%] max-w-none pointer-events-none select-none z-10"
              />
            )}
          </div>
          <span className="font-semibold text-sm sm:text-base text-neutral-900 tracking-tight">Shripal Singh</span>
        </motion.a>

        <div className="flex items-center gap-2.5 sm:gap-4 md:gap-8">
          <a href="#about" className="text-xs sm:text-sm md:text-base text-gray-600 hover:text-black transition-colors">
            About
          </a>
          <a href="#projects" className="text-xs sm:text-sm md:text-base text-gray-600 hover:text-black transition-colors">
            Projects
          </a>
          <a href="#stack" className="text-xs sm:text-sm md:text-base text-gray-600 hover:text-black transition-colors">
            Stack
          </a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-xs sm:text-sm md:text-base px-3.5 py-1.5 sm:px-5 sm:py-2 bg-black text-white rounded-xl hover:bg-gray-800 transition-colors"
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
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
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
    <section id="top" className="relative min-h-[60vh] flex flex-col justify-center px-4 sm:px-6 pt-12 sm:pt-16 pb-6 sm:pb-12 overflow-hidden">
      {/* Subtle gradient only */}
      <div className="absolute inset-0 hero-gradient pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full relative z-10">
        <div className="text-center lg:text-left">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Main Headline & Description */}
            <div className="lg:col-span-7">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] mb-4 sm:mb-6"
              >
                Building reliable software &{" "}
                <span className="font-serif italic font-normal text-gray-500">
                  scalable systems.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="text-base sm:text-lg md:text-xl text-gray-600 max-w-2xl mb-6 sm:mb-8 leading-relaxed font-normal"
              >
                Hey, I'm <strong className="font-semibold text-black">Shripal Singh</strong> — a student and software enthusiast from India.
                I enjoy exploring programming, software internals, and web development.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4"
              >
                <motion.a
                  href="#projects"
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 bg-black text-white text-xs sm:text-sm font-medium rounded-xl hover:bg-neutral-800 transition-colors shadow-md shadow-black/5"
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
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 border border-gray-300 bg-white text-gray-800 text-xs sm:text-sm font-medium rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-colors shadow-sm"
                >
                  Get in Touch
                </motion.a>
              </motion.div>
            </div>

            {/* Background-Removed Hands Reaching Artwork in Hero */}
            <div className="lg:col-span-5 w-full flex items-center justify-center py-2 sm:py-4 lg:py-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full max-w-[280px] xs:max-w-[340px] sm:max-w-[390px] lg:max-w-[430px] flex items-center justify-center select-none"
              >
                {/* Gentle Floating Motion */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  className="w-full flex items-center justify-center"
                >
                  <img
                    src={handImageUrl}
                    alt="Hands Reaching - Creation of Adam"
                    className="w-full h-auto object-contain drop-shadow-[0_16px_36px_rgba(0,0,0,0.12)] transition-transform duration-700 ease-out hover:scale-105 pointer-events-none"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200/80 grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4"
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
                className="p-3 sm:p-4 rounded-xl bg-white/60 border border-gray-100 hover:border-gray-200 transition-all text-center lg:text-left"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mb-0.5">
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs font-semibold text-gray-700 uppercase tracking-wider">{stat.label}</div>
                <div className="text-[10px] sm:text-[11px] text-gray-400 font-mono hidden xs:block">{stat.sub}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Mouse Scroll Down Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="mt-6 sm:mt-8 flex flex-col items-center justify-center gap-1.5 cursor-pointer group select-none"
            onClick={() => {
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-gray-400 group-hover:text-gray-700 transition-colors">
              Scroll
            </span>
            <motion.div
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="w-5 h-8 sm:w-6 sm:h-9 rounded-full border-2 border-gray-300 group-hover:border-gray-500 flex items-start justify-center p-1 sm:p-1.5 transition-colors"
            >
              <motion.div
                animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                className="w-1.5 h-1.5 rounded-full bg-gray-400 group-hover:bg-gray-700 transition-colors"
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
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 bg-gray-50/50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1px] w-8 bg-gray-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-gray-500">About Me</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-7">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 leading-tight tracking-tight"
              >
                Crafting robust software,<br />
                <span className="font-serif italic font-normal text-gray-500">
                  from prototype to scale.
                </span>
              </motion.h3>

              <div className="space-y-6 text-base sm:text-lg text-gray-600 leading-relaxed font-normal">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  I enjoy experimenting with code, debugging software, and learning how applications work.
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  I am a <strong className="text-black font-semibold">Software Enthusiast</strong> interested in building practical tools and improving my programming skills.
                </motion.p>
              </div>

              {/* Core Disciplines Badges */}
              <div className="mt-8 pt-8 border-t border-gray-200/80">
                <div className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-4">Core Focus Areas</div>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    "Software Development",
                    "Programming",
                    "Debugging",
                    "Web Development",
                    "Computer Science",
                  ].map((area, i) => (
                    <span
                      key={i}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-white border border-gray-200 text-gray-700 shadow-2xs hover:border-gray-400 transition-colors"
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
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="editorial-card p-6 text-center cursor-default rounded-2xl flex flex-col justify-center"
                >
                  <div className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider font-semibold text-gray-700 mb-1">{stat.label}</div>
                  <div className="text-[11px] text-gray-400 font-mono">{stat.note}</div>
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
            <span className="h-[1px] w-8 bg-gray-400" />
            <span className="text-xs font-mono uppercase tracking-widest text-gray-500">Selected Work</span>
          </div>
          <p className="text-3xl sm:text-4xl md:text-5xl font-bold mb-16 max-w-2xl tracking-tight">
            Personal projects and learning experiments.
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="h-full"
            >
              <div className="editorial-card p-8 h-full rounded-2xl flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="inline-flex items-center gap-2">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-gray-500 font-medium">
                        {project.tag}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-gray-100 text-gray-600">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {project.status}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-neutral-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-6 font-normal">
                    {project.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-gray-100 mt-auto">
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-gray-100/80 text-gray-600"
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
                      className="inline-flex items-center gap-2 text-xs font-semibold text-black hover:text-neutral-600 transition-colors group/link"
                    >
                      Visit Live System
                      <ArrowUpRight
                        size={14}
                        className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                      />
                    </a>
                  ) : (
                    <span className="text-xs text-gray-400 font-mono">No public link yet</span>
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
    <section id="stack" className="py-20 sm:py-32 px-4 sm:px-6 bg-gray-50/50">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Tech Stack</h2>
          <p className="text-4xl md:text-5xl font-bold mb-16 max-w-2xl">
            Technologies I am exploring
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((cat, ci) => (
            <FadeIn key={cat.title} delay={ci * 0.1}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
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
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: ci * 0.1 + i * 0.05 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="inline-flex items-center gap-2 px-4 py-3 bg-white border border-gray-200 rounded-xl hover:border-gray-400 hover:shadow-md transition-all cursor-default"
                    >
                      <tech.Icon className="text-xl" />
                      <span className="font-medium">{tech.name}</span>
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
          <h2 className="text-sm uppercase tracking-widest text-gray-500 mb-4">Contact</h2>
          <p className="text-4xl md:text-5xl font-bold mb-16 max-w-2xl">Connect with me</p>
        </FadeIn>
        <div className="grid lg:grid-cols-2 gap-12">
          <FadeIn delay={0.1}><div className="editorial-card p-8"><h3 className="text-xl font-bold mb-6">Get in Touch</h3><p className="text-gray-500">Public contact links will be added here.</p></div></FadeIn>
          <FadeIn delay={0.2}>{DISCORD_ID ? <LanyardCard userId={DISCORD_ID} /> : <div className="editorial-card p-6"><p className="text-sm text-gray-500">Social profiles coming soon.</p></div>}</FadeIn>
        </div>
      </div>
    </section>
  );
}

// ── Footer ─────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-gray-200 py-12 px-6">
      <div className="max-w-4xl mx-auto flex items-center justify-between text-sm text-gray-500">
        <p>
          <span className="text-black">{NAME}</span> · Adapted from Rai Minimal Portfolio
        </p>
        <p>© {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}

// ── Main app ───────────────────────────────────────────────────

function Home() {
  const [loading, setLoading] = useState(true);

  useSmoothScroll();

  return (
    <>
      {loading && <PageSliceLoader onComplete={() => setLoading(false)} />}

      <div className="min-h-screen bg-[#fafafa] relative">
        {!loading && <BougainvilleaCorner />}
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
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}
