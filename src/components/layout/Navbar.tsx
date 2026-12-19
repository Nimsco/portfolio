"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Braces, CircleUserRound, House, Mail, Menu, PanelsTopLeft, Route, X } from "lucide-react";
import { useState } from "react";
import { useActiveSection } from "@/hooks/useActiveSection";
import { profile } from "@/data/profile";

const sectionLinks = [
  { id: "top", label: "Home", icon: House },
  { id: "about", label: "About", icon: CircleUserRound },
  { id: "skills", label: "Skills", icon: Braces },
  { id: "work", label: "Projects", icon: PanelsTopLeft },
  { id: "experience", label: "Experience", icon: Route },
  { id: "profiles", label: "Profiles", icon: CircleUserRound },
  { id: "contact", label: "Contact", icon: Mail },
] as const;

const sectionIds = sectionLinks.map(({ id }) => id);

export function Navbar() {
  const activeSection = useActiveSection(sectionIds);
  const prefersReducedMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = sectionLinks.map(({ id, label, icon: Icon }) => (
    <a
      className={`rail-link${activeSection === id ? " is-active" : ""}`}
      href={`#${id}`}
      key={id}
      aria-label={label}
      aria-current={activeSection === id ? "location" : undefined}
      onClick={() => setMenuOpen(false)}
    >
      {activeSection === id ? (
        <motion.span
          className="rail-indicator"
          layoutId="active-rail-indicator"
          transition={{ duration: prefersReducedMotion ? 0 : 0.24, ease: "easeOut" }}
          aria-hidden="true"
        />
      ) : null}
      <motion.span className="rail-icon" whileHover={prefersReducedMotion ? undefined : { y: -3, rotate: -8 }} transition={{ type: "spring", stiffness: 350, damping: 20 }}>
        <Icon size={19} strokeWidth={1.7} aria-hidden="true" />
      </motion.span>
      <span className="rail-tooltip" aria-hidden="true">{label}</span>
      <span className="sr-only">{label}</span>
    </a>
  ));

  return (
    <header className="site-navigation">
      <a className="nav-mark" href="#top" aria-label={`${profile.name}, home`}>
        <span>nj</span>
      </a>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? "mobile-navigation" : undefined}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
      </button>
      <nav className="rail-links desktop-navigation" aria-label="Main navigation">
        {navItems}
      </nav>
      <a className="rail-contact" href={`mailto:${profile.email}`} aria-label="Email Nimesh">
        <Mail size={18} strokeWidth={1.7} aria-hidden="true" />
        <span className="rail-tooltip" aria-hidden="true">Email</span>
      </a>
      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.nav
            id="mobile-navigation"
            className="mobile-navigation"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          >
            {sectionLinks.map(({ id, label }) => (
              <a
                href={`#${id}`}
                key={id}
                className={activeSection === id ? "is-active" : undefined}
                aria-current={activeSection === id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}<span aria-hidden="true">↗</span>
              </a>
            ))}
            <a href={`mailto:${profile.email}`} onClick={() => setMenuOpen(false)}>
              Email<span aria-hidden="true">↗</span>
            </a>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
