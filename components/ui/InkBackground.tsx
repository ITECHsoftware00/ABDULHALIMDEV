"use client";

import { useEffect, useRef } from "react";

type Wisp = { x: number; y: number; vx: number; vy: number; life: number; age: number; size: number; spin: number };

/** Decorative ink blooms; reacts locally without intercepting links or scrolling. */
export function InkBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const section = canvas?.parentElement;
    if (!canvas || !ctx || !section) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, lastInput = 0, width = 1, height = 1;
    let visible = true;
    let wisps: Wisp[] = [];
    let lastPoint: { x: number; y: number } | null = null;
    let ink = "10,10,10";
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 128;
    const brush = sprite.getContext("2d");
    if (!brush) return;
    const makeBrush = () => {
      ink = getComputedStyle(document.documentElement).getPropertyValue("--fg").trim().split(/\s+/).join(",");
      brush.clearRect(0, 0, 128, 128);
      for (let n = 0; n < 7; n++) {
        const x = 64 + Math.cos(n * 2.4) * 22, y = 64 + Math.sin(n * 1.7) * 18;
        const gradient = brush.createRadialGradient(x, y, 2, x, y, 34);
        gradient.addColorStop(0, "rgba(" + ink + ",.11)");
        gradient.addColorStop(.4, "rgba(" + ink + ",.035)");
        gradient.addColorStop(1, "rgba(" + ink + ",0)");
        brush.fillStyle = gradient; brush.fillRect(0, 0, 128, 128);
      }
    };
    const draw = (time: number) => {
      frame = 0;
      const dt = last ? Math.min((time - last) / 1000, .04) : 1 / 60;
      last = time;
      ctx.clearRect(0, 0, width, height);
      wisps = wisps.filter(w => w.age < w.life);
      for (const w of wisps) {
        w.age += dt;
        w.x += (w.vx + Math.sin(w.age * 2 + w.spin) * 8) * dt;
        w.y += (w.vy + Math.cos(w.age * 2.4 + w.spin) * 7) * dt;
        w.vx *= Math.exp(-dt); w.vy *= Math.exp(-dt);
        const size = w.size * (1 + w.age * .35);
        ctx.save();
        ctx.translate(w.x, w.y); ctx.rotate(w.spin + w.age * .22);
        ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, w.age / w.life)) * .75;
        ctx.drawImage(sprite, -size / 2, -size / 3, size, size * .66);
        ctx.restore();
      }
      if (wisps.length && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(draw);
    };
    const schedule = () => { if (!frame && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(draw); };
    const add = (x: number, y: number, vx: number, vy: number) => {
      for (let n = 0; n < 3; n++) wisps.push({ x: x + (n - 1) * 8, y, vx: vx * .3, vy: vy * .3 - 8, life: 2.3, age: .08, size: 80 + n * 25, spin: n * 2.3 + x * .01 });
      wisps = wisps.slice(-60); schedule();
    };
    const pointer = (event: PointerEvent) => {
      if (motion.matches || performance.now() - lastInput < 35) return;
      lastInput = performance.now();
      const rect = section.getBoundingClientRect();
      const x = event.clientX - rect.left, y = event.clientY - rect.top;
      const vx = lastPoint ? Math.max(-90, Math.min(90, (x - lastPoint.x) * 3)) : 0;
      const vy = lastPoint ? Math.max(-90, Math.min(90, (y - lastPoint.y) * 3)) : 0;
      add(x, y, vx, vy); lastPoint = { x, y };
    };
    const leave = () => { lastPoint = null; };
    const resize = () => {
      width = section.clientWidth; height = section.clientHeight;
      const ratio = Math.min(devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0); schedule();
    };
    const reset = () => {
      cancelAnimationFrame(frame); frame = 0; last = 0; wisps = []; lastPoint = null;
      ctx.clearRect(0, 0, width, height);
    };
    const observer = new ResizeObserver(resize); observer.observe(section);
    const intersection = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (!visible) reset(); }, { threshold: 0 });
    intersection.observe(section);
    const theme = new MutationObserver(makeBrush);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    makeBrush(); resize();
    section.addEventListener("pointermove", pointer, { passive: true });
    section.addEventListener("pointerdown", pointer, { passive: true });
    section.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset(); observer.disconnect(); intersection.disconnect(); theme.disconnect();
      section.removeEventListener("pointermove", pointer);
      section.removeEventListener("pointerdown", pointer);
      section.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);
  return <canvas ref={ref} className="ink-background" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: -1 }} aria-hidden="true" />;
}
