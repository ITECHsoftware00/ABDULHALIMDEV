"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { content } from "@/lib/content";

export function PortfolioIntro() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const skip = useRef<HTMLButtonElement>(null);
  const hadFocus = useRef(false);
  const name = content.identity.name.split(" ")[0].toUpperCase();
  useEffect(() => {
    if (!visible) {
      if (hadFocus.current) document.getElementById("portfolio-content")?.focus({ preventScroll: true });
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) { setVisible(false); return; }
    const previousOverflow = document.body.style.overflow;
    const regions = Array.from(document.querySelectorAll<HTMLElement>("main, header, footer"));
    const inertValues = regions.map(region => region.inert);
    regions.forEach(region => { region.inert = true; });
    document.body.style.overflow = "hidden";
    skip.current?.focus({ preventScroll: true });
    hadFocus.current = true;
    const exit = window.setTimeout(() => setLeaving(true), 2600);
    const finish = window.setTimeout(() => setVisible(false), 3100);
    const preference = () => { if (reduced.matches) setVisible(false); };
    reduced.addEventListener("change", preference);
    return () => {
      clearTimeout(exit); clearTimeout(finish);
      reduced.removeEventListener("change", preference);
      document.body.style.overflow = previousOverflow;
      regions.forEach((region, index) => { region.inert = inertValues[index]; });
    };
  }, [visible]);
  if (!visible) return null;
  return (
    <>
      <div id="portfolio-intro" className="portfolio-intro" data-leaving={leaving}
        role="dialog" aria-modal="true" aria-label="Abdulhalim Dev — loading portfolio"
        onKeyDown={event => {
          if (event.key === "Escape") setVisible(false);
          if (event.key === "Tab") { event.preventDefault(); skip.current?.focus(); }
        }}>
        <div className="intro-top font-mono"><span>Portfolio</span><span>Loading portfolio</span></div>
        <div className="intro-brand font-display font-extrabold" aria-hidden="true">
          <div className="intro-name">{Array.from(name).map((letter, index) => <span key={index} style={{ "--letter-delay": (180 + index * 105) + "ms" } as CSSProperties}>{letter}</span>)}</div>
          <div className="intro-dev">{Array.from("DEV").map((letter, index) => <span key={letter} style={{ "--letter-delay": (1400 + index * 180) + "ms" } as CSSProperties}>{letter}</span>)}<span className="intro-period" style={{ "--letter-delay": "2050ms" } as CSSProperties}>.</span></div>
        </div>
        <div className="intro-bottom font-mono"><span>Backend & full-stack developer</span><button ref={skip} type="button" onClick={() => setVisible(false)}>Skip intro ↗</button></div>
      </div>
      <noscript><style>{"#portfolio-intro { display: none !important; }"}</style></noscript>
    </>
  );
}
