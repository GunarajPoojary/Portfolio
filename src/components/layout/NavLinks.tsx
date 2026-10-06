"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface NavLinksProps {
  links: { label: string; hash: string }[];
  /** On non-home pages links point to `/#section` and nothing is highlighted. */
  isHome?: boolean;
}

// Distance from the top of the screen (px) at which a section counts as "current".
// Should be a bit larger than the sticky navbar's height.
const OFFSET = 160;

export function NavLinks({ links, isHome = true }: NavLinksProps) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (!isHome) return;

    let raf = 0;

    const update = () => {
      let current = "";
      for (const { hash } of links) {
        const el = document.getElementById(hash);
        if (el && el.getBoundingClientRect().top <= OFFSET) current = hash;
      }
      // At the very bottom of the page, the last section wins.
      const atBottom =
        window.innerHeight + window.scrollY >= document.body.scrollHeight - 4;
      if (atBottom && links.length) current = links[links.length - 1].hash;

      setActive(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [links, isHome]);

  return (
    <div className="links">
      {links.map((link) => {
        const isActive = isHome && active === link.hash;
        return (
          <Link
            key={link.hash}
            className={`sk${isActive ? " ink" : ""}`}
            href={isHome ? `#${link.hash}` : `/#${link.hash}`}
            aria-current={isActive ? "true" : undefined}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}