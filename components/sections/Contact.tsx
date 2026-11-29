"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { content } from "@/lib/content";
import { InkBackground } from "@/components/ui/InkBackground";

export function Contact() {
  const reduceMotion = useReducedMotion();
  const [copy, setCopy] = useState<"idle" | "copied" | "error">("idle");
  async function copyEmail() {
    try { await navigator.clipboard.writeText(content.identity.email); setCopy("copied"); }
    catch { setCopy("error"); }
  }
  return (
    <section id="contact" className="reference-contact ink-surface">
      <InkBackground />
      <div className="contact-inner">
        <h2 className="contact-title font-display font-extrabold uppercase">
          <span className="heading-light" data-text="Let’s">Let’s</span><span className="heading-light" data-text="connect!">connect!</span>
        </h2>
        <div className="contact-body">
          <div className="contact-socials" aria-label="Social profiles">
            {[
              { name: "LinkedIn", href: content.identity.socials.linkedin, Icon: Linkedin, angle: -6 },
              { name: "GitHub", href: content.identity.socials.github, Icon: Github, angle: 6 },
            ].map(({ name, href, Icon, angle }) => (
              <motion.a key={name} href={href} target="_blank" rel="noopener noreferrer"
                aria-label={"Visit " + name + " profile"} className="contact-social"
                initial={false}
                animate={{ rotate: reduceMotion ? 0 : angle }}
                whileHover={reduceMotion ? undefined : { y: -12, rotate: 0 }}
                whileTap={reduceMotion ? undefined : { y: -18, rotate: 0, scale: .96 }}
                transition={{ type: "spring", stiffness: 350, damping: 18 }}>
                <Icon className="contact-social-icon" strokeWidth={1.5} aria-hidden="true" />
                <span className="font-mono">{name} <span aria-hidden="true">↗</span></span>
              </motion.a>
            ))}
          </div>
          <div className="contact-details">
          <div className="contact-row">
            <span className="font-mono contact-label">Email</span>
            <a href={"mailto:" + content.identity.email} className="contact-value" data-cursor="email">{content.identity.email}</a>
            <button type="button" onClick={copyEmail} className="contact-action" aria-label="Copy email address">{copy === "copied" ? "Copied" : "Copy"}</button>
          </div>
          <div className="contact-row">
            <span className="font-mono contact-label">LinkedIn</span>
            <a href={content.identity.socials.linkedin} target="_blank" rel="noreferrer" className="contact-value">{content.identity.name}</a>
            <a href={content.identity.socials.linkedin} target="_blank" rel="noreferrer" className="contact-action" aria-label="Open LinkedIn profile">Open ↗</a>
          </div>
          <p role="status" className="contact-status">{copy === "error" ? "Could not copy. Select the email address to copy it manually." : copy === "copied" ? "Email address copied." : ""}</p>
        </div>
        </div>
        <div className="contact-bottom font-mono"><span>{content.identity.location}</span><a href="#top">Back to top ↑</a></div>
      </div>
    </section>
  );
}
