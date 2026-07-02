"use client";

import Link from "next/link";
import { useState } from "react";
import { author } from "@/data/author";
import { Pill, PillArrow } from "@/components/ui/Pill";

const navLinks = [
  { label: "Home", href: "/#home", nav: "home" },
  { label: "Projects", href: "/#projects", nav: "projects" },
  { label: "About", href: "/#about", nav: "about" },
  { label: "Skills", href: "/#skills", nav: "skills" },
  { label: "Contact", href: "/#contact", nav: "contact" },
];

// Initials from author name e.g. "Gunaraj Poojary" → "GP"
const initials = author.name
  .split(" ")
  .map((n) => n[0])
  .join("");

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-[var(--black)] border-b border-[var(--line-dark)]"
      style={{ height: "var(--nav-h)" }}
    >
      <div className="max-w-[var(--container)] mx-auto px-7 flex items-center justify-between gap-6 h-full">
        {/* Brand */}
        <Link
          href="/#home"
          className="flex items-center gap-3"
          aria-label={`${author.name} — home`}
        >
          <span
            className="w-[38px] h-[38px] bg-[var(--accent)] flex items-center justify-center flex-shrink-0"
            style={{ clipPath: "polygon(15% 0,100% 0,85% 100%,0 100%)" }}
          >
            <span className="font-display text-[var(--black)] text-[1rem]">
              {initials}
            </span>
          </span>
          <span className="flex flex-col leading-none">
            <strong className="font-label font-bold text-[var(--paper)] tracking-[.04em] text-[1rem] uppercase">
              {author.name.toUpperCase()}
            </strong>
            <small className="font-label font-medium text-[var(--muted-light)] tracking-[.16em] text-[.62rem] uppercase">
              {author.title}
            </small>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
          {navLinks.map((link) => (
            <Link
              key={link.nav}
              href={link.href}
              data-nav={link.nav}
              className="font-label font-semibold tracking-[.05em] uppercase text-[.86rem] text-[var(--muted-light)] px-4 py-2 transition-colors duration-200 hover:text-[var(--accent)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <span className="hidden md:flex items-center gap-2 font-label font-semibold tracking-[.05em] uppercase text-[.72rem] text-[var(--paper)] border border-[var(--line-dark)] rounded-full px-3 py-1.5">
            <span className="status-dot" />
            Open to work
          </span>

          <Pill href="/#contact" variant="accent" className="group hidden sm:inline-flex">
            Hire Me <PillArrow />
          </Pill>

          {/* Mobile burger */}
          <button
            className="lg:hidden flex flex-col justify-center gap-[5px] w-[38px] h-[38px]"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span
              className="block w-full h-[2px] bg-[var(--paper)] transition-transform duration-200"
              style={open ? { transform: "translateY(7px) rotate(45deg)" } : {}}
            />
            <span
              className="block w-full h-[2px] bg-[var(--paper)] transition-opacity duration-200"
              style={open ? { opacity: 0 } : {}}
            />
            <span
              className="block w-full h-[2px] bg-[var(--paper)] transition-transform duration-200"
              style={open ? { transform: "translateY(-7px) rotate(-45deg)" } : {}}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[var(--black)] border-t border-[var(--line-dark)]">
          <ul className="flex flex-col px-7 py-2 pb-5">
            {navLinks.map((link) => (
              <li key={link.nav}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block font-label font-semibold uppercase tracking-[.05em] text-[var(--paper)] py-3.5 border-b border-[var(--line-dark)] text-[1rem]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
