"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { content } from "@/lib/content";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

const items = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 md:px-6 pointer-events-none">
      <nav
        className={cn(
          "glass-surface glass-nav pointer-events-auto mx-auto w-full max-w-[760px] flex items-center justify-between gap-4 md:gap-8 px-4 md:px-6 py-[5px] rounded-full",
          scrolled && "glass-nav-scrolled"
        )}
      >
        <Link
          href="#top"
          className="font-display font-extrabold text-xs md:text-sm tracking-[0.05em] uppercase px-2 md:px-3"
          data-cursor="link"
        >
          {content.identity.name.split(" ")[0].toUpperCase()}
        </Link>

        <ul className="hidden md:flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.2em]">
          {items.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                className="px-3 py-1.5 rounded-full hover:bg-[rgb(var(--fg))] hover:text-[rgb(var(--bg))] transition-colors"
                data-cursor="link"
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>

        <ThemeToggle className="text-[10px] py-1.5 px-3" />
      </nav>
    </header>
  );
}
