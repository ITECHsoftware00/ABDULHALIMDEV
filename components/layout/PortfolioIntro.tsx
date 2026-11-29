"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/lib/content";

export function PortfolioIntro() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [revealed, setRevealed] = useState(0);
  const skip = useRef<HTMLButtonElement>(null);
  const hadFocus = useRef(false);
  const name = content.identity.name.split(" ")[0].toUpperCase();
  const role = "BACKEND & FULL - STACK DEVELOPER";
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
    // Mount-time state keeps unrevealed letters hidden, even on a slow first load.
    const roleStartsAt = 300 + (name.length - 1) * 240 + 400;
    const letters = [
      ...Array.from({ length: name.length }, (_, index) =>
        window.setTimeout(() => setRevealed(index + 1), 300 + index * 240)),
      ...Array.from({ length: role.length }, (_, index) =>
        window.setTimeout(() => setRevealed(name.length + index + 1), roleStartsAt + index * 50)),
    ];
    const openingAt = roleStartsAt + (role.length - 1) * 50 + 500;
    const exit = window.setTimeout(() => setLeaving(true), openingAt);
    const finish = window.setTimeout(() => setVisible(false), openingAt + 850);
    const preference = () => { if (reduced.matches) setVisible(false); };
    reduced.addEventListener("change", preference);
    return () => {
      letters.forEach(window.clearTimeout);
      clearTimeout(exit); clearTimeout(finish);
      reduced.removeEventListener("change", preference);
      document.body.style.overflow = previousOverflow;
      regions.forEach((region, index) => { region.inert = inertValues[index]; });
    };
  }, [visible, name, role]);
  if (!visible) return null;
  return (
    <>
      <div id="portfolio-intro" className="portfolio-intro" data-leaving={leaving}
        role="dialog" aria-modal="true" aria-label="Abdulhalim, Backend & Full - Stack Developer — loading portfolio"
        onKeyDown={event => {
          if (event.key === "Escape") setVisible(false);
          if (event.key === "Tab") { event.preventDefault(); skip.current?.focus(); }
        }}>
        <div className="intro-top font-mono"><span>Portfolio</span><span>Loading portfolio</span></div>
        <div className="intro-brand font-display font-extrabold" aria-hidden="true">
          <div className="intro-name">{Array.from(name).map((letter, index) => <span key={index} data-visible={index < revealed}>{letter}</span>)}</div>
          <div className="intro-role font-mono">{Array.from(role).map((letter, index) => <span key={index} data-visible={name.length + index < revealed}>{letter}</span>)}</div>
        </div>
        <div className="intro-bottom font-mono"><span>{content.identity.location}</span><button ref={skip} type="button" onClick={() => setVisible(false)}>Skip intro ↗</button></div>
      </div>
      <noscript><style>{"#portfolio-intro { display: none !important; }"}</style></noscript>
    </>
  );
}
