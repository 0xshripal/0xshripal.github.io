import React from "react";
import { ArrowDown, ArrowUpRight, Compass, MousePointer2, X } from "lucide-react";

const firstPage = "https://github.com/0xshripal/0xshripal.github.io/blob/6332cd880eff71a00ff06d58e779c3a363ac6575/index.html";

export default function Journey({ base }: { base: string }) {
  const chapters = [
    {
      label: "First page", date: "11 Aug 2026", title: <>My first <em>page.</em></>,
      story: "My first portfolio was a single HTML file. I put my projects, the tools I was learning and my study plans on one page.",
      action: "View the first version", href: firstPage,
    },
    {
      label: "Study tools", date: "Aug 2026", title: <>Study <em>tools.</em></>,
      story: "Where did I save that question paper? Two early ideas, PW 4 Free and TRI, started with a simple goal. Keep notes and past papers together so students can find them quickly.",
      action: "See the original ideas", href: firstPage,
    },
    {
      label: "PrayogLab", date: "14 Dec 2026", title: <>Prayog<em>Lab.</em></>,
      story: "I built six Class 12 experiments in Hindi and English. Move a candle in front of a concave mirror or run a titration, then change the setup and try again.",
      action: "Try an experiment", href: base + "prayog-lab/",
    },
    {
      label: "Portfolio", date: "Dec 2026", title: <>This <em>site.</em></>,
      story: "The same mountains now follow your light or dark theme. The page arrives as HTML, and my Discord card checks what I’m up to when you reach it.",
      action: "See my live profile", href: "#contact",
    },
  ];

  return (
    <section className="wrap" id="journey" aria-labelledby="journey-title">
      <h2 className="sr-only" id="journey-title">Project journey</h2>
      <details className="journey">
        <summary className="journey-cover">
          <span className="journey-kicker"><Compass size={17} /> 2026 &nbsp; / &nbsp; Four chapters</span>
          <span className="journey-title">Project <em>journey.</em></span>
          <span className="journey-intro">From a single HTML file to a virtual science lab.</span>
          <span className="journey-start">Click to see <MousePointer2 size={18} aria-hidden="true" /></span>
        </summary>
        <div className="journey-track">
          <div className="journey-frame" role="group" aria-label="Project journey" tabIndex={-1}>
            <div className="journey-bar">
              <span className="journey-kicker"><Compass size={18} /> Project journey</span>
              <button type="button" className="journey-close" aria-label="Close journey"><X size={20} /></button>
            </div>
            <div className="journey-body">
              <div className="journey-art" aria-hidden="true">
                <span className="orbit" />
                <canvas width="540" height="540" />
              </div>
              <ol className="journey-scenes">
                {chapters.map((chapter, i) => (
                  <li key={chapter.label}>
                    <p className="journey-date"><b>0{i + 1}</b> / 0{chapters.length} <span>{chapter.date}</span></p>
                    <h3>{chapter.title}</h3>
                    <p className="journey-copy">{chapter.story}</p>
                    <a href={chapter.href}>{chapter.action} <ArrowUpRight size={16} aria-hidden="true" /></a>
                  </li>
                ))}
              </ol>
            </div>
            <div className="journey-controls">
              <button type="button" className="journey-next">
                <span className="wheel" aria-hidden="true" /> <span>Scroll to explore</span><ArrowDown size={15} />
              </button>
              <div className="journey-steps" role="group" aria-label="Go to chapter">
                {chapters.map((chapter, i) => (
                  <button type="button" key={chapter.label} aria-label={chapter.label}>
                    <span>0{i + 1}</span><span>{chapter.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </details>
    </section>
  );
}
