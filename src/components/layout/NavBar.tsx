"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { author } from "@/data/author";

interface NavbarProps {
  /** Pass false on pages other than the homepage so links become `/#section`. */
  isHome?: boolean;
}

const NAV_LINKS = [
  { label: "Work", hash: "work" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
];

export function Navbar({ isHome = true }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  const hrefFor = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);

  // Scrollspy: highlight the nav link for whichever section is centered in view.
  useEffect(() => {
    if (!isHome) return;

    const sections = NAV_LINKS.map((link) => document.getElementById(link.hash)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHash(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const linkClass = (hash: string) =>
    `text-[0.85rem] font-medium hover:underline underline-offset-4 ${
      isHome && activeHash === hash ? "underline decoration-2" : ""
    }`;

  return (
    <header className="sticky top-0 z-50 bg-paper border-b-2 border-ink">
      <div className="max-w-[1040px] mx-auto grid grid-cols-[auto_1fr_auto] items-center gap-4 px-[var(--gap)] py-3">
        <Link href="/" className="text-[1.05rem] font-bold tracking-[-0.01em]">
          {author.name}
        </Link>

        <div className="hidden min-[681px]:flex justify-center relative">
          <nav>
            <ul className="flex list-none gap-8 m-0 p-0">
              {NAV_LINKS.map((link) => (
                <li key={link.hash}>
                  <a href={hrefFor(link.hash)} className={linkClass(link.hash)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-2 justify-self-end">
          <a
            href={author.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[0.72rem] tracking-[0.03em] px-3 py-[0.35rem] border-2 border-ink whitespace-nowrap transition-colors hover:bg-ink hover:text-paper"
          >
            Resume
          </a>
          <button
            className="min-[681px]:hidden border-2 border-ink bg-paper px-3 py-[0.35rem] font-mono text-[0.72rem] cursor-pointer"
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            Menu
          </button>
        </div>
      </div>

      {open && (
        <ul className="min-[681px]:hidden flex flex-col gap-0 bg-paper border-b-2 border-ink list-none m-0 p-0">
          {NAV_LINKS.map((link) => (
            <li key={link.hash} className="border-t border-ink">
              <a
                href={hrefFor(link.hash)}
                className={`block px-[var(--gap)] py-4 ${
                  isHome && activeHash === link.hash ? "underline decoration-2" : ""
                }`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}