import React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, MousePointer2, X } from "lucide-react";

const firstPage = "https://github.com/0xshripal/0xshripal.github.io/blob/6332cd880eff71a00ff06d58e779c3a363ac6575/index.html";
const pad = (n: number) => String(n).padStart(2, "0");

const chapters = [
  {
    art: "signature", label: "Intro", topic: "Rajasthan, India", title: <>Shripal <em>Singh.</em></>,
    story: "I’m a student, developer and game modder. I like to take things apart to see how they work, from a single web page to the way a game draws a scene.",
    tags: ["C#", "C++", "Python", "TypeScript"],
  },
  {
    art: "terminal", label: "First page", topic: "11 Aug 2026", title: <>My first <em>page.</em></>,
    story: "My first portfolio fit inside one HTML file. I put the projects I was planning, the tools I was learning and my study goals together on that page.",
    action: "View the first version", href: firstPage,
  },
  {
    art: "book", label: "Study tools", topic: "Early ideas", title: <>Study <em>tools.</em></>,
    story: "Where did I save that question paper? That was the problem behind PW 4 Free and TRI. I wanted a single place to find notes, practice material and past papers.",
    action: "See the original ideas", href: firstPage,
  },
  {
    art: "gamepad", label: "Modding", topic: "Free Fire / Free Fire MAX", title: <>Game <em>modding.</em></>,
    story: "Modding Free Fire and Free Fire MAX got me curious about Unity. I wanted to understand how an object moves through a 3D scene and where the camera places it on screen.",
    tags: ["Unity", "3D maths", "C++"],
  },
  {
    art: "cube", label: "Unity tools", topic: "Developer tools", title: <>Under the <em>hood.</em></>,
    story: "I built a C# tool that follows the links between Unity objects to calculate their positions, rotations and scale. I added caching and diagnostics to see where repeated work was slowing it down.",
    tags: ["C#", ".NET", "Transforms"],
  },
  {
    art: "summit", label: "Portfolio", topic: "Web development", title: <>My <em>portfolio.</em></>,
    story: "I rebuilt this site around a mountain landscape that follows your theme. The page arrives as HTML, and my Discord profile connects when it comes into view.",
    action: "Explore the source", href: "https://github.com/0xshripal/0xshripal.github.io",
  },
  {
    art: "trophy", label: "Milestones", topic: "What I’ve built", title: <>The <em>highlights.</em></>,
    story: "I started with one HTML file. Now I build tools for Unity and share what I learn with my Discord community.",
    stats: [["900+", "Discord members"]],
  },
];

export default function JourneyCover({ base }: { base: string }) {
  return (
    <section className="wrap" id="journey" aria-labelledby="journey-title">
      <h2 className="sr-only" id="journey-title">Project journey</h2>
      <a href={base + "journey/"} className="journey-cover">
        <span className="journey-kicker"><Compass size={17} /> {pad(chapters.length)} chapters</span>
        <span className="journey-title">Project <em>journey.</em></span>
        <span className="journey-intro">From my first web page to game modding and Unity tools.</span>
        <span className="journey-start">Click to see <MousePointer2 size={18} aria-hidden="true" /></span>
      </a>
    </section>
  );
}

export function JourneyPage({ base }: { base: string }) {
  const back = base + "#journey";
  return (
    <main className="journey-frame" aria-label="Project journey">
      <header>
        <span className="signature"><Compass size={21} aria-hidden="true" />0xshripal <span>/</span> Project journey</span>
        <a className="exit" aria-label="Close journey" title="Close journey (Esc)" href={back}><X size={20} /></a>
      </header>
      <div className="sky" aria-hidden="true">
        {chapters.map((chapter, index) => (
          <picture key={chapter.art}>
            <source media="(max-aspect-ratio: 1/1)" srcSet={base + "journey-art/" + chapter.art + "-mobile.webp"} />
            <img src={base + "journey-art/" + chapter.art + ".webp"} alt=""
              fetchPriority={index === 0 ? "high" : "low"} decoding="async" />
          </picture>
        ))}
      </div>
      <div className="scenes">
        {chapters.map((chapter, index) => (
          <section key={chapter.label} className="scene" data-art={chapter.art} aria-labelledby={`chapter-${index}`}>
            <div className="content">
              <div className="symbol" aria-hidden="true"><canvas width="480" height="480" /></div>
              <p className="topic">{chapter.topic}</p>
              <h1 id={`chapter-${index}`}>{chapter.title}</h1>
              <p className="copy">{chapter.story}</p>
              {chapter.href && <a className="source" target="_blank" rel="noopener noreferrer" href={chapter.href}>{chapter.action} <ArrowUpRight size={17} /></a>}
              {chapter.tags && <ul className="tags">{chapter.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
              {chapter.stats && <dl>{chapter.stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
            </div>
          </section>
        ))}
      </div>
      <span className="announcement" role="status" />
      <footer>
        <button className="next-hint" type="button"><span className="wheel" aria-hidden="true" /><span>Scroll to explore</span></button>
        <div className="steps" role="group" aria-label="Go to chapter">
          {chapters.map((item, index) => <button type="button" key={item.label} title={item.label} aria-label={item.label}><span>{pad(index + 1)}</span></button>)}
        </div>
        <div className="arrows">
          <button type="button" className="prev" aria-label="Previous chapter"><ArrowLeft /></button>
          <button type="button" className="next" aria-label="Next chapter"><ArrowRight /></button>
        </div>
      </footer>
    </main>
  );
}
