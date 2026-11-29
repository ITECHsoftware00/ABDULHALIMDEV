"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { content, type Project } from "@/lib/content";
import { ArchiveList } from "@/components/ui/ArchiveList";
import { InkBackground } from "@/components/ui/InkBackground";

const projects: Project[] = content.featuredProjects;
const number = (index: number) => String(index + 1).padStart(2, "0");

export function Work() {
  const [active, setActive] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setReduced(media.matches);
    const visibility = () => setHidden(document.hidden);
    preference(); visibility();
    const observer = new IntersectionObserver(entries => setVisible(entries[0].isIntersecting), { threshold: .15 });
    if (stage.current) observer.observe(stage.current);
    media.addEventListener("change", preference);
    document.addEventListener("visibilitychange", visibility);
    return () => { observer.disconnect(); media.removeEventListener("change", preference); document.removeEventListener("visibilitychange", visibility); };
  }, []);
  const playing = visible && !hidden && !reduced && !paused && !hovered && !focused;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      setKeyboard(false);
      setActive(index => (index + 1) % projects.length);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [active, playing]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const project = projects[active];
  const image = project.images?.[0] ?? project.image;
  function handleKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % projects.length;
    else if (event.key === "ArrowLeft") next = (index + projects.length - 1) % projects.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = projects.length - 1;
    else return;
    event.preventDefault(); setKeyboard(true); setActive(next); tabs.current[next]?.focus();
  }
  return (
    <section id="work" className="reference-work">
      <div ref={stage} className="work-stage ink-surface" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false); }}>
        <InkBackground />
        <div className="work-stage-inner">
          <div className="work-eyebrow font-mono"><h2>Selected work</h2><span>{number(active)} / {String(projects.length).padStart(2, "0")}</span>{!reduced && <button type="button" className="work-autoplay" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(value => !value)}>{paused ? "Play ▷" : "Pause Ⅱ"}</button>}</div>
          <div id="work-panel" role="tabpanel" aria-labelledby={"work-tab-" + active} tabIndex={0} className="work-panel" data-motion={!reduced && !keyboard} aria-live={playing ? "off" : "polite"}>
            <div className="work-copy" key={project.id}>
              <h3 className="font-display font-extrabold">{project.title}</h3>
              <p className="work-category font-mono">{project.category}</p>
              <p className="work-description">{project.description}</p>
              <p className="work-tech font-mono">{project.tech.join(" / ")}</p>
              <a className="work-visit font-mono" href={project.liveUrl ?? ("mailto:" + content.identity.email + "?subject=" + encodeURIComponent(project.title + " case study"))} target={project.liveUrl ? "_blank" : undefined} rel={project.liveUrl ? "noreferrer" : undefined}>
                {project.liveUrl ? "View project" : "Request case study"} <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="work-visual" key={project.id + "-visual"}>
              {image ? <a href={project.liveUrl ?? "#contact"} target={project.liveUrl ? "_blank" : undefined} rel={project.liveUrl ? "noreferrer" : undefined} aria-label={"View " + project.title}>
                <img src={image} alt={project.title + " project preview"} width={1000} height={750} />
              </a> : <div className="work-abstract" aria-hidden="true"><span /><span /><span /></div>}
            </div>
          </div>
          <div role="tablist" aria-label="Selected projects" className="work-tabs">
            {projects.map((item, index) => <button key={item.id} ref={node => { tabs.current[index] = node; }} id={"work-tab-" + index} role="tab" type="button" aria-selected={active === index} aria-controls="work-panel" tabIndex={active === index ? 0 : -1} onClick={() => { setKeyboard(false); setActive(index); }} onKeyDown={event => handleKey(event, index)} className="work-tab font-mono"><span>{number(index)}</span>{item.title}</button>)}
          </div>
        </div>
      </div>
      <div className="work-archive"><ArchiveList projects={content.archiveProjects} /></div>
    </section>
  );
}
