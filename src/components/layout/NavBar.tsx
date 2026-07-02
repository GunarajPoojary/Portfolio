"use client";

import Link from "next/link";
import { useState } from "react";
import { author } from "@/data/author";
import { Pill } from "@/components/ui/Pill";

const navLinks = [
<<<<<<< Updated upstream
  { label: "Home",     href: "/#home",     nav: "home" },
  { label: "Projects", href: "/#projects", nav: "projects" },
  { label: "About",    href: "/#about",    nav: "about" },
  { label: "Skills",   href: "/#skills",   nav: "skills" },
  { label: "Contact",  href: "/#contact",  nav: "contact" },
=======
  { label: "Home", href: "/#home" },
  { label: "Projects", href: "/#projects" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
>>>>>>> Stashed changes
];

const initials = author.name.split(" ").map((n) => n[0]).join("");

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--black)]/90 backdrop-blur-sm border-b border-[var(--line-strong)]"
      style={{ height: "var(--nav-h)" }}
    >
<<<<<<< Updated upstream
      <div
        className="max-w-[var(--container)] mx-auto px-7 flex items-center justify-between gap-6 h-full"
      >
        {/* Brand */}
        <Link href="/#home" className="flex items-center gap-3" aria-label={`${author.name} — home`}>
          <span
            className="w-[38px] h-[38px] bg-[var(--accent)] flex items-center justify-center flex-shrink-0"
            style={{ clipPath: "polygon(15% 0,100% 0,85% 100%,0 100%)" }}
          >
            <span className="font-display text-[var(--black)] text-[1rem]">{initials}</span>
=======
      <div className="max-w-[var(--container)] mx-auto px-7 h-full grid grid-cols-[auto_1fr_auto] items-center gap-6">
        {/* Logo — left */}
        <Link href="/#home" className="flex items-center gap-3" aria-label={`${author.name} — home`}>
          <span className="w-9 h-9 border border-[var(--line-strong)] flex items-center justify-center flex-shrink-0">
            <span className="font-display text-[.8rem]">{initials}</span>
>>>>>>> Stashed changes
          </span>
          <span className="hidden sm:flex flex-col leading-none">
            <strong className="font-label tracking-[.06em] text-[.85rem] uppercase">{author.name}</strong>
            <small className="font-label text-[var(--muted)] tracking-[.14em] text-[.62rem] uppercase">{author.title}</small>
          </span>
        </Link>

        {/* Nav links — centered */}
        <nav className="hidden lg:flex items-center justify-center gap-2" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
<<<<<<< Updated upstream
              data-nav={link.nav}
              className="font-label font-semibold tracking-[.05em] uppercase text-[.86rem] text-[var(--muted-light)] px-4 py-2 rounded-full transition-colors duration-200 hover:text-[var(--paper)]"
=======
              className="relative font-label tracking-[.08em] uppercase text-[.8rem] text-[var(--muted-light)] px-4 py-2 transition-colors duration-200 hover:text-[var(--paper)]"
>>>>>>> Stashed changes
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Resume — right */}
        <div className="flex items-center gap-3 justify-end">
          <Pill href={author.resumeUrl} variant="solid" external className="hidden sm:inline-flex">
            Resume
          </Pill>

          <button
            className="lg:hidden flex flex-col justify-center gap-[5px] w-9 h-9"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span className="block w-full h-px bg-[var(--paper)] transition-transform" style={open ? { transform: "translateY(6px) rotate(45deg)" } : {}} />
            <span className="block w-full h-px bg-[var(--paper)] transition-opacity" style={open ? { opacity: 0 } : {}} />
            <span className="block w-full h-px bg-[var(--paper)] transition-transform" style={open ? { transform: "translateY(-6px) rotate(-45deg)" } : {}} />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-[var(--black)] border-t border-[var(--line-strong)]">
          <ul className="flex flex-col px-7 py-2 pb-5">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} onClick={() => setOpen(false)} className="block font-label uppercase tracking-[.05em] py-3.5 border-b border-[var(--line)] text-[.95rem]">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={author.resumeUrl} target="_blank" rel="noopener noreferrer" className="block font-label uppercase tracking-[.05em] py-3.5 text-[.95rem]">
                Resume
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}