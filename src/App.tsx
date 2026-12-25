import React from "react";
import {
  ArrowDown, ArrowUp, ArrowUpRight, Check, CodeXml, Copy, Database,
  FlaskConical, Globe2, Mail, MapPin, Terminal, Wrench,
} from "lucide-react";
import { SiGithub, SiInstagram, SiDiscord } from "react-icons/si";
import ThemeToggle from "./components/ThemeToggle";
import LanyardCard from "./components/LanyardCard";
import { profileSnapshot } from "./profileSnapshot";

const github = "https://github.com/0xshripal";
const email = "0xshripal@gmail.com";
const stack = [
  { label: "Languages", Icon: CodeXml, tools: ["C#", "C++", "Python", "TypeScript", "JavaScript"] },
  { label: "Frontend", Icon: Globe2, tools: ["React", "Next.js", "HTML", "CSS"] },
  { label: "Backend & data", Icon: Database, tools: ["Node.js", "MongoDB", "SQLite"] },
  { label: "Tools", Icon: Wrench, tools: ["Git", "Linux", "Cloudflare"] },
];

function Header({ base }: { base: string }) {
  return (
    <header className="wrap masthead">
      <a className="brand" href="#top" aria-label="Shripal Singh, home">
        <span className="portrait">
          <img className="avatar" src={base + profileSnapshot.avatar} alt="" width="36" height="36" />
          {profileSnapshot.decoration && (
            <img className="frame" src={base + profileSnapshot.decoration} alt="" width="46" height="46" />
          )}
        </span>
        <span>0xshripal</span>
      </a>
      <nav aria-label="Main">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#stack">Stack</a>
        <a href="#contact">Contact</a>
      </nav>
      <ThemeToggle />
    </header>
  );
}

function Hero() {
  return (
    <section id="about" aria-labelledby="name" className="intro">
      <div className="landscape" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow">Hi, I’m</p>
        <h1 id="name"><em>Shripal</em><span className="hero-period">.</span></h1>
        <p className="bio">I’m a student and developer from India, curious about what happens beneath the surface of software. I build automation tools, explore game internals, and turn experiments into practical projects with C#, C++, Python and modern web technologies.</p>
        <div className="actions">
          <a className="primary" href="#projects">View projects <ArrowDown size={17} /></a>
          <a className="secondary" href="#contact">Get in touch <ArrowUpRight size={17} /></a>
        </div>
      </div>
    </section>
  );
}

function Projects({ base }: { base: string }) {
  return (
    <section className="wrap block" id="projects" aria-labelledby="projects-title">
      <div className="section-head">
        <h2 id="projects-title">Selected projects</h2>
        <a className="github" href={github}><SiGithub size={17} /> GitHub <ArrowUpRight size={15} /></a>
      </div>
      <a className="project" href={base + "prayog-lab/"}>
        <span className="mark"><FlaskConical size={24} /></span>
        <span>
          <strong>PrayogLab</strong>
          <span className="summary">A virtual lab for Class 12 physics and chemistry, in Hindi and English.</span>
        </span>
        <span className="type">JavaScript</span>
        <ArrowUpRight className="out" size={20} />
      </a>
      <a className="project" href={github + "/0xshripal.github.io"}>
        <span className="mark"><Terminal size={24} /></span>
        <span>
          <strong>Personal website</strong>
          <span className="summary">The source for this site, with day and night themes and live Discord status.</span>
        </span>
        <span className="type">React · TypeScript</span>
        <ArrowUpRight className="out" size={20} />
      </a>
    </section>
  );
}

function Stack() {
  return (
    <section className="wrap block split" id="stack" aria-labelledby="stack-title">
      <h2 id="stack-title">Tech stack</h2>
      <dl>
        {stack.map(({ label, Icon, tools }) => (
          <div className="toolset" key={label}>
            <dt><Icon size={17} />{label}</dt>
            <dd>{tools.map(tool => <span key={tool}>{tool}</span>)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Contact({ base }: { base: string }) {
  return (
    <section className="wrap block contact" style={{ alignItems: "stretch", gap: "1rem",  }} id="contact" aria-labelledby="contact-title">
      <div className="discord-card contact-card" style={{ display: "flex", flexDirection: "column", justifyContent: "center", paddingBlock: "1.25rem" }}>
        <h2 id="contact-title">Get in touch</h2>
        <div className="email">
          <a href={"mailto:" + email}><Mail size={19} />{email}</a>
          <button type="button" className="copy-button" id="copy" hidden aria-label="Copy email address" title="Copy email address">
            <Copy size={17} /><Check size={17} />
          </button>
          <span className="sr-only" role="status" id="confirmation" />
        </div>
        <div className="social">
          <a href={github}><SiGithub size={16} />GitHub</a>
          <a href="https://www.instagram.com/0x_shripal/"><SiInstagram size={16} />Instagram</a>
        </div>
      </div>
      <LanyardCard base={base} />
        <article className="discord-card instagram-card">
          <header><span className="discord-label"><SiInstagram size={19} style={{ color: "#e1306c" }} />Instagram</span></header>
          <a href="https://www.instagram.com/0x_shripal/" target="_blank" rel="noopener noreferrer" style={{ display: "flex", gap: "1rem", padding: "1.25rem 0" }}>
            <span className="mark" style={{ background: "linear-gradient(135deg, #833ab4, #e1306c, #fcb045)", color: "#fff", flexShrink: 0 }}><SiInstagram size={28} /><img id="instagram-avatar" hidden alt="" width="53" height="53" style={{ borderRadius: "inherit", objectFit: "cover" }} /></span>
            <span className="identity"><strong>Shripal Singh</strong><span className="summary">@0x_shripal</span></span>
            <ArrowUpRight size={18} style={{ marginLeft: "auto" }} />
          </a>
          <a className="discord-id" href="https://www.instagram.com/0x_shripal/" target="_blank" rel="noopener noreferrer">View profile <ArrowUpRight size={15} style={{ marginLeft: "auto" }} /></a>
        </article>
        <article className="discord-card server-card">
          <header><span className="discord-label"><SiDiscord size={19} />Discord Server</span><span className="summary">Community</span></header>
          <a href="https://discord.gg/NusKxP8PVu" target="_blank" rel="noopener noreferrer" style={{ display: "flex", gap: "1rem", padding: "1.25rem 0" }}>
            <span className="mark" style={{ background: "#5865f2", color: "#fff", flexShrink: 0, overflow: "hidden" }}><SiDiscord size={28} /><img id="server-avatar" hidden alt="" width="53" height="53" style={{ borderRadius: "inherit", objectFit: "cover" }} /></span>
            <span className="identity"><strong id="server-name">My Discord Server</strong><span className="summary">Connect with the community</span></span>
            <ArrowUpRight size={18} style={{ marginLeft: "auto" }} />
          </a>
          <a className="discord-id" href="https://discord.gg/NusKxP8PVu" target="_blank" rel="noopener noreferrer">Join server <ArrowUpRight size={15} style={{ marginLeft: "auto" }} /></a>
        </article>
    </section>
  );
}

export default function App({ base }: { base: string }) {
  return (
    <>
      <a href="#projects" className="skip">Skip to projects</a>
      <Header base={base} />
      <main>
        <Hero />
        <Projects base={base} />
        <Stack />
        <Contact base={base} />
      </main>
      <footer className="wrap">
        <span>© <span id="year">{new Date().getFullYear()}</span> Shripal Singh</span>
        <span className="location"><MapPin size={14} />India</span>
        <a href="#top">Back to top <ArrowUp size={15} /></a>
      </footer>
    </>
  );
}
