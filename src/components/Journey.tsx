import React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Compass, MousePointer2, X } from "lucide-react";

const firstPage = "https://github.com/0xshripal/0xshripal.github.io/blob/6332cd880eff71a00ff06d58e779c3a363ac6575/index.html";
const pad = (n: number) => String(n).padStart(2, "0");

function chapters(base: string) {
  return [
    {
      label: "Intro", topic: "Rajasthan, India", title: <>Shripal <em>Singh.</em></>,
      story: "I’m a student, developer and game modder. I like to take things apart to see how they work, from a single web page to the way a game draws a scene.",
      tags: ["C#", "C++", "Python", "TypeScript"],
    },
    {
      label: "First page", topic: "11 Aug 2026", title: <>My first <em>page.</em></>,
      story: "My first portfolio fit inside one HTML file. I put the projects I was planning, the tools I was learning and my study goals together on that page.",
      action: "View the first version", href: firstPage,
    },
    {
      label: "Study tools", topic: "Early ideas", title: <>Study <em>tools.</em></>,
      story: "Where did I save that question paper? That was the problem behind PW 4 Free and TRI. I wanted a single place to find notes, practice material and past papers.",
      action: "See the original ideas", href: firstPage,
    },
    {
      label: "PrayogLab", topic: "14 Dec 2026", title: <>Prayog<em>Lab.</em></>,
      story: "I turned six Class 12 practicals into interactive experiments in Hindi and English. Move a candle in front of a mirror or run a titration, then change the setup and try again.",
      action: "Try an experiment", href: base + "prayog-lab/",
    },
    {
      label: "Modding", topic: "Free Fire / Free Fire MAX", title: <>Game <em>modding.</em></>,
      story: "Modding Free Fire and Free Fire MAX got me curious about Unity. I wanted to understand how an object moves through a 3D scene and where the camera places it on screen.",
      tags: ["Unity", "3D maths", "C++"],
    },
    {
      label: "Unity tools", topic: "Developer tools", title: <>Under the <em>hood.</em></>,
      story: "I built a C# tool that follows the links between Unity objects to calculate their positions, rotations and scale. I added caching and diagnostics to see where repeated work was slowing it down.",
      tags: ["C#", ".NET", "Transforms"],
    },
    {
      label: "Portfolio", topic: "Web development", title: <>My <em>portfolio.</em></>,
      story: "I rebuilt this site around a mountain landscape that follows your theme. The page arrives as HTML, and my Discord profile connects when it comes into view.",
      action: "Explore the source", href: "https://github.com/0xshripal/0xshripal.github.io",
    },
    {
      label: "Milestones", topic: "What I’ve built", title: <>The <em>highlights.</em></>,
      story: "A bilingual science lab, a Unity tool and a community where I share my work. These are the milestones I’m proud of so far.",
      stats: [["06", "experiments"], ["02", "languages"], ["900+", "server members"]],
    },
  ];
}

export default function JourneyCover({ base }: { base: string }) {
  return (
    <section className="wrap" id="journey" aria-labelledby="journey-title">
      <h2 className="sr-only" id="journey-title">Project journey</h2>
      <a href={base + "journey/"} className="journey-cover">
        <span className="journey-kicker"><Compass size={17} /> {pad(chapters(base).length)} chapters</span>
        <span className="journey-title">Project <em>journey.</em></span>
        <span className="journey-intro">From my first web page to game modding and Unity tools.</span>
        <span className="journey-start">Click to see <MousePointer2 size={18} aria-hidden="true" /></span>
      </a>
    </section>
  );
}

export function JourneyPage({ base }: { base: string }) {
  const items = chapters(base);
  const back = base + "#journey";
  return (
    <main className="journey-frame" aria-label="Project journey">
      <header>
        <span className="signature"><Compass size={21} aria-hidden="true" />0xshripal <span>/</span> Project journey</span>
        <a className="exit" aria-label="Close journey" title="Close journey (Esc)" href={back}><X size={20} /></a>
      </header>
      <div className="stage">
        <div className="art" aria-hidden="true">
          <div className="orbit"><i /><i /><i /></div>
          <canvas width="580" height="580" />
        </div>
        <div className="scenes" aria-live="polite" aria-atomic="true">
          {items.map((chapter, index) => (
            <section key={chapter.label} className="scene">
              <p className="topic"><b>{pad(index + 1)}</b> / {pad(items.length)} <span>{chapter.topic}</span></p>
              <h1>{chapter.title}</h1>
              <p className="copy">{chapter.story}</p>
              {chapter.href && <a className="source" target="_blank" rel="noopener noreferrer" href={chapter.href}>{chapter.action} <ArrowUpRight size={17} /></a>}
              {chapter.tags && <ul className="tags">{chapter.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
              {chapter.stats && <dl>{chapter.stats.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
            </section>
          ))}
        </div>
      </div>
      <footer>
        <button className="next-hint" type="button"><span className="wheel" aria-hidden="true" /><span>Scroll to explore</span></button>
        <div className="steps" role="group" aria-label="Go to chapter">
          {items.map((item, index) => <button type="button" key={item.label} title={item.label} aria-label={item.label}><span>{pad(index + 1)}</span></button>)}
        </div>
        <div className="arrows">
          <button type="button" className="prev" aria-label="Previous chapter"><ArrowLeft /></button>
          <button type="button" className="next" aria-label="Next chapter"><ArrowRight /></button>
        </div>
      </footer>
    </main>
  );
}
