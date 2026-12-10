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
    <section id="top" className="hero-section px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="hero-layout grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7 min-w-0">
            <p className="personal-kicker mb-5">Personal website <span aria-hidden="true">/</span> India</p>
            <h1 className="hero-title personal-title mb-6">Hi, I'm<br/>Shripal Singh<span className="brand-text">.</span></h1>
            <p className="text-lg sm:text-xl max-w-xl leading-relaxed text-foreground mb-4">I like figuring out how software works.</p>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed mb-8">I'm a student interested in game modding, automation, and software internals. This is where I share what I'm learning and building.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href="#projects" className="personal-action bg-primary text-primary-foreground rounded-md px-5 py-3 text-sm font-medium">Projects <ArrowUpRight size={16}/></a>
              <a href="#contact" className="personal-text-link py-3 text-sm font-medium">Get in touch <ArrowUpRight size={14}/></a>
            </div>
          </div>
          <div className="lg:col-span-5 min-w-0"><KernelShowcase/></div>
        </div>
        <div className="hero-foot mt-12 sm:mt-16 py-5 border-t border-border flex flex-wrap justify-between items-center gap-4">
          <span className="text-xs font-mono text-muted-foreground">C# / C++ / Python / TypeScript</span>
          <a href="#about" className="personal-text-link text-xs">More about me <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="personal-section px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-16">
        <div className="lg:col-span-4"><p className="personal-kicker mb-3">01 / About</p><h2 className="personal-heading">A little about me.</h2></div>
        <div className="lg:col-span-8 min-w-0">
          <p className="text-lg sm:text-xl text-foreground leading-relaxed mb-5">I enjoy taking things apart, understanding the logic behind them, and experimenting with my own ideas.</p>
          <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">Most of my interests revolve around game modding, debugging, and writing automation tools to make repetitive tasks easier. I'm still learning, and I use small projects to explore new concepts.</p>
          <dl className="mt-8 border-t border-border">
            {[["Game modding","Exploring game systems and customization."],["Automation","Making everyday workflows simpler with code."],["Software internals","Learning how applications and operating systems work."]].map(([label,detail])=><div key={label} className="personal-detail grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-1 sm:gap-5 border-b border-border py-4"><dt className="font-medium">{label}</dt><dd className="text-sm text-muted-foreground">{detail}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="personal-section px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-16">
        <div className="lg:col-span-4"><p className="personal-kicker mb-3">02 / Work</p><h2 className="personal-heading">Projects.</h2><p className="text-sm text-muted-foreground mt-4">A small collection of my public work.</p></div>
        <div className="lg:col-span-8 min-w-0 border-t border-border">
          <article className="py-7 border-b border-border">
            <div className="flex flex-wrap items-baseline justify-between gap-3"><h3 className="text-2xl font-semibold tracking-tight">Personal website</h3><span className="text-xs font-mono text-muted-foreground">Web / Personal</span></div>
            <p className="text-muted-foreground text-sm leading-relaxed mt-3 max-w-xl">My portfolio, adapted from Rai Minimal Portfolio and customized with responsive layouts, color themes and Discord presence.</p>
            <p className="text-xs font-mono text-muted-foreground mt-4">React · TypeScript · Vite</p>
            <a className="personal-text-link text-sm mt-5" href="https://github.com/0xshripal/0xshripal.github.io" target="_blank" rel="noopener noreferrer">Source on GitHub <ArrowUpRight size={15}/></a>
          </article>
          <p className="py-5 text-sm text-muted-foreground">More projects will be listed here when I make them public.</p>
        </div>
      </div>
    </section>
  );
}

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
    <section id="stack" className="personal-section px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Tech Stack</h2>
          <p className="personal-heading mb-8 max-w-2xl">
            Tools I work with and explore.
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
                className="border-t border-border py-5"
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
                      
                      className="inline-flex min-w-0 max-w-full items-center gap-2 px-0 py-2 mr-4 text-muted-foreground cursor-default"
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
    <section id="contact" className="personal-section px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-sm uppercase tracking-widest text-muted-foreground mb-4">Contact</h2>
          <p className="text-4xl md:text-5xl font-bold mb-16 max-w-2xl">Connect with me</p>
        </FadeIn>
        <div className="grid lg:grid-cols-2 gap-5 lg:gap-12">
          <FadeIn delay={0.1}>
            <div className="border-t border-border py-5">
              <h3 className="text-xl font-bold mb-5">Get in Touch</h3>
              <div className="grid gap-3">
                <a href="mailto:0xshripal@gmail.com" className="group flex items-center gap-3 border-b border-border py-4 hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  <span className="shrink-0 text-muted-foreground p-2"><Mail size={19} aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">Email</span><span className="block text-xs sm:text-sm text-muted-foreground break-all">0xshripal@gmail.com</span></span>
                  <ArrowUpRight size={16} className="shrink-0 text-muted-foreground" aria-hidden="true" />
                </a>
                <a href="https://www.instagram.com/0x_shripal/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 border-b border-border py-4 hover:text-foreground transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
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
