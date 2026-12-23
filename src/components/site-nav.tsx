"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteNav() {
  const [active, setActive] = useState("#top");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const ids = portfolioConfig.navigation.map((item) => item.href.slice(1));
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <a href="#top" className="brand-mark" aria-label={`${portfolioConfig.personal.name} home`} onClick={closeMenu}>
          <span>{portfolioConfig.personal.initials}</span>
          <span className="brand-name">{portfolioConfig.personal.name}</span>
        </a>

        <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {portfolioConfig.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={active === item.href ? "nav-link active" : "nav-link"}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <div className="nav-actions">
          <ThemeToggle />
          <a href="#contact" className="nav-cta">
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            className="icon-button menu-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
