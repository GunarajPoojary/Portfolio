"use client";

import { asset } from "@/lib/asset";

import {
  DownloadIcon,
  GamepadIcon,
  HomeIcon,
  MountainIcon,
  PersonIcon,
} from "@/components/ui/Icons";
import { useEffect, useState } from "react";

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
  const [active, setActive] = useState("");
  const ids = links.map((l) => l.id).join(",");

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

  const href = asset(encodeURI(resumeUrl));

  return (
    <header className="nav">
      <div className="bar">
        <a className="logo" href="#home" aria-label="Back to top">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <g transform="translate(3 4) scale(.94)" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5.5 100C7 88 10.5 80.5 19 76.5c6.5-3 14.5-4.3 21-7.8 6 3.6 14.6 3.9 20.6-.2 6 4 15.5 4.600 22.1 8.300C90.5 81.5 93 89 94.3 100z" fill="#6878d6" stroke="#2a1b26" strokeWidth="1.5" />
            <path d="M7 100c1.500-10 5-17.500 12.500-22-2 6.500-2.500 13-1.500 22zM93 100c-1-9.500-4.500-17-11.500-21.500 1.800 7 2 14 1.200 21.500z" fill="#3f4b99" opacity="0.45" />
            <path d="M41.3 59.5c.6 4.500.2 8-1.3 11.200 4.8 5.600 14.700 5.800 20.400-.3-1.700-3.400-2.200-6.900-1.700-11.400z" fill="#eeb386" stroke="#2a1b26" strokeWidth="1.2" />
            <path d="M41.6 63.5c4.500 5.600 11.800 6.400 17 1.200l-.1-4.700-17 .2z" fill="#b9714f" opacity="0.4" />
            <path d="M39.800 69.200c-4.300 1.300-7.500 2.900-8.900 4.600 4 7.800 10.600 11.700 19.2 12.400 8.800-.9 15.200-5 18.900-12.600-2.100-2-5-3.400-8.400-4.600-1.800 5-5.700 7.900-10.400 8.100-4.800-.3-8.700-3-10.400-7.900z" fill="#8391e4" stroke="#2a1b26" strokeWidth="1.2" />
            <path d="M29.600 40.500c-4.800-2.300-7.200.9-6.100 5.700.9 4.500 3.800 7.6 7.900 6.700M70.800 40.300c4.700-2.400 7.300.7 6.200 5.800-.9 4.500-3.700 7.400-8 6.800" fill="#eeb386" stroke="#2a1b26" strokeWidth="1.2" />
            <path d="M29.300 31.500C30.500 18 39 11.500 50.800 11.700 63 12 71.200 19.500 71.300 32.500c.5 5 .2 10-.9 14.600-1.6 8.500-6.3 15-12 18.700-4.9 3.600-11 3.800-16.200.6-6.500-3.900-11.300-10.800-12.600-19.200-.9-5.1-1-10.6-.3-15.700z" fill="#eeb386" stroke="#2a1b26" strokeWidth="1.4" />
            <path d="M31 48c2.500 10.500 9 17.500 14.500 19.500 3.500 1.200 7 1 10-.4 6.5-3.6 11.5-10.6 13.5-19.600-.3 13-8.500 22.300-18.800 22.400C40 69.800 31.800 61 31 48z" fill="#8a5640" opacity="0.28" />
            <path d="M29 42.500c-4.5-6-6.3-14.800-3-22.300.9-2.400 2.6-4.8 4.700-6.4l-3.9-2.3c3.6-.4 6.3-.2 8.7.3 3.3-4.4 9.8-7 16.4-6.6 3.7.1 6.6 1 9 2.5 2.6-1.8 5.7-2.4 9.3-1.6-2.3 1-3.5 2.4-3.9 4.2 6.6 3.5 10 10.4 9.300 18.400-.2 5-1.700 9.600-4.400 13.800.1-5.8-1-11-3.300-14.800-5.8.3-12-2.6-15.600-7.6-1.5 4.3-6.400 8.400-13.200 9.600 1.6-1.6 2.5-3.2 2.7-4.700-3.7 3.700-7.600 5-10.800 5.200-1.300 3.600-2 7.6-2 12.300z" fill="#33232f" stroke="#2a1b26" strokeWidth="1.4" />
            <path d="M31 27c.5-7 4-12.500 9.500-15.500M34.5 29c5.5-2 10-6.500 12-12M42 24c4-3 7-7.500 8-12.500M53 13c1.5 7 7 12.500 14.500 14M58 12.500c5 2 9.500 6.500 11 12M28 33c-1-4-.8-7.5.3-10.500" fill="none" stroke="#7a5f77" strokeWidth="0.9" />
            <path d="M24.500 39C20 17 34 3.800 50.500 3.600 67.5 3.500 80.500 17 75.800 39.200l-3.6-.6C76 20 65.500 7.800 50.400 7.800 35.5 7.900 24.500 20 28 38.500z" fill="#efbf52" stroke="#2a1b26" strokeWidth="1.2" />
            <path d="M24.800 36.800c-5.6-.8-9.4 3.800-9.2 10.400.2 6.900 4.300 11.6 9.9 10.5 3.2-.6 4.6-4.800 4.4-10.7-.1-5.700-1.800-9.600-5.100-10.200zM75.400 36.700c5.500-.9 9.500 3.600 9.3 10.3-.1 6.800-4.100 11.800-9.7 10.800-3.300-.6-4.700-4.700-4.6-10.6.1-5.800 1.700-9.8 5-10.5z" fill="#efbf52" stroke="#2a1b26" strokeWidth="1.4" />
            <path d="M22.500 41c-3 1.500-3.600 9.500-.6 12.300M77.600 41c3 1.600 3.500 9.400.5 12.200M18.500 44l-.2 6M81.700 44l.2 6" fill="none" stroke="#9c6f1f" strokeWidth="1" />
            <path d="M34.200 37.400c3.5-2.800 8-3.200 11.800-1.200M65.800 37.200c-3.400-2.700-8-3.100-11.800-1" fill="none" stroke="#2a1b26" strokeWidth="1.800" />
            <path d="M35.500 44.300c2.5-3.600 7.5-4 10.200-.5-2.400 3.400-7.4 3.800-10.2.5zM54.3 43.700c2.8-3.5 7.8-3.100 10.200.6-2.9 3.300-7.8 2.900-10.2-.6z" fill="#fff" />
            <path d="M38.4 43.600c-.2 4.4 5 4.600 5 .2 0-3.800-4.9-4-5-.2zM56.6 43.8c-.1 4.4 5 4.400 5-.1-.1-3.800-4.9-3.700-5 .1z" fill="#4a2c1d" />
            <path d="M34.800 44.4c2.7-4.6 8.400-4.900 11.200-.6M53.900 43.8c2.9-4.3 8.6-4 11.100.7M37.500 47q3.5 1.500 6.500 0M56 47q3 1.5 6.500 0" fill="none" stroke="#2a1b26" strokeWidth="1.100" />
            <path d="M41.700 42.4h.1M59.900 42.4h.1" fill="none" stroke="#fff" strokeWidth="1.600" />
            <path d="M50.6 45.5c-.4 3.2-1.3 5.6-2.7 7.7 1.2 1.3 3 1.6 4.7.6" fill="none" stroke="#9a5a3c" strokeWidth="1.200" />
            <path d="M43 58.200c4.5 1.4 9.6 1.3 14-.4-1.4 4.2-4 6.2-7.100 6.200-3-.1-5.6-1.9-6.9-5.800z" fill="#fff" stroke="#2a1b26" strokeWidth="1.100" />
            <path d="M33 51.500l2.5-3M35.8 52.500l2.5-3M61.5 49.500l2.5 3M64.3 48.500l2.5 3" fill="none" stroke="#d9605a" strokeWidth="0.9" opacity="0.7" />
            <path d="M20 56.500c.8 7.800 7.2 11 17.5 9.200" fill="none" stroke="#2a1b26" strokeWidth="1.600" />
            <path d="M37 63.800c2.400-1.6 6.200-1.300 7.200.8.600 2.200-2.400 3.6-5.400 3.2-2.400-.3-3.4-2.700-1.8-4z" fill="#62bd7a" stroke="#2a1b26" strokeWidth="1.100" />
            <path d="M45.2 83.500c-.8 4 .4 7-.3 11M55 83.800c.9 4.2-.2 8 .6 12.200" fill="none" stroke="#efbf52" strokeWidth="1.400" />
            <path d="M44.900 94.500v3M55.600 96v2.500" fill="none" stroke="#fff" strokeWidth="2" />
            <path d="M73 82.4l4.3-.2.1 3.900 4 .2-.2 4.3-3.800-.1-.2 4-4.3-.1.1-3.900-3.9-.2.2-4.2 3.800.1z" fill="#efbf52" stroke="#2a1b26" strokeWidth="1.100" />
            <path d="M22 82c-1.5 5-2 10-1.800 16M79 83c1 4 1.600 9 1.500 15M25 80.500l-2 3M27.5 82l-2.500 4M75 81l2 3.500M14 90c1.500-5 4.500-9.500 9-11.5" fill="none" stroke="#2a1b26" strokeWidth="0.9" opacity="0.6" />
            <path d="M36 8.500c4-2.4 8.500-3.300 12.500-3.2M18 43c.8-2 2.300-3.3 4-3.600" fill="none" stroke="#fff" strokeWidth="1.100" opacity="0.85" />
            </g>
          </svg>
        </a>

        <ul className="menu">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? "true" : undefined}
                aria-label={l.label}
                title={l.label}
              >
                {ICONS[l.id]?.()}
                <span className="lbl">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>

        <a className="resume" href={href} download aria-label="Download resume" title="Download resume">
          <DownloadIcon />
          <span className="lbl">Resume</span>
        </a>
      </div>
    </header>
  );
}