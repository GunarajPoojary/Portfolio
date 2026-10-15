"use client";

import { useEffect, useState } from "react";
import {
  DownloadIcon,
  GamepadIcon,
  HomeIcon,
  MountainIcon,
  PersonIcon,
} from "@/components/ui/Icons";

export interface NavItem {
  id: string;
  label: string;
}

const ICONS: Record<string, () => React.ReactNode> = {
  home: () => <HomeIcon />,
  projects: () => <GamepadIcon />,
  experience: () => <MountainIcon />,
  bio: () => <PersonIcon />,
};

interface NavBarProps {
  links: NavItem[];
  resumeUrl: string;
}

export function NavBar({ links, resumeUrl }: NavBarProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const ids = links.map((l) => l.id).join(",");

  // Highlight the link of the section that is in the middle of the screen.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) setActive(en.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.split(",").forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);

  const href = encodeURI(resumeUrl);

  return (
    <header className={`nav${open ? " open" : ""}`} id="nav">
      <div className="bar">
        <a className="logo" href="#home" aria-label="Back to top">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path d="M30 30 23 8l18 9zM70 30l7-22-18 9z" style={{ fill: "var(--lime)" }} stroke="#000" strokeWidth="5" strokeLinejoin="round" />
            <path d="M14 90C9 48 28 22 50 22s41 26 36 68z" style={{ fill: "var(--pink)" }} stroke="#000" strokeWidth="6" strokeLinejoin="round" />
            <circle cx="50" cy="55" r="17" fill="#fff" stroke="#000" strokeWidth="5" />
            <circle cx="54" cy="57" r="8" fill="#1a110d" />
            <circle cx="57" cy="54" r="2.6" fill="#fff" />
            <path d="M37 79q13 10 26 0" fill="none" stroke="#000" strokeWidth="5" strokeLinecap="round" />
          </svg>
        </a>

        <button
          type="button"
          className="burger"
          id="burger"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul className="menu" id="menu">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {ICONS[l.id]?.()}
                {l.label}
              </a>
            </li>
          ))}
          <li className="m-resume">
            <a className="resume" href={href} download>
              <DownloadIcon />
              Download Resume
            </a>
          </li>
        </ul>

        <a className="resume" href={href} download title="Download resume">
          <DownloadIcon />
          Resume
        </a>
      </div>
    </header>
  );
}
