import { NavLinks } from "@/components/layout/NavLinks";
import { author } from "@/data/author";
import { experience } from "@/data/experience";
import Link from "next/link";

interface NavbarProps {
  /** Pass false on pages other than the homepage so links become `/#section`. */
  isHome?: boolean;
}

export function Navbar({ isHome = true }: NavbarProps) {
  const links = [
    { label: "Projects", hash: "projects" },
    ...(experience.length > 0
      ? [{ label: "Experience", hash: "experience" }]
      : []),
    { label: "Bio", hash: "bio" },
  ];

  return (
    <nav className="bar">
      <Link href="/" className="logo dbl">
        {author.name}
      </Link>

      <NavLinks links={links} isHome={isHome} />

      <a
        className="resume sk ink"
        href={encodeURI(author.resumeUrl)}
        download
        aria-label="Download resume (PDF)"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v12M7 10.5l5 5 5-5M4 20h16" />
        </svg>
        Resume
      </a>
    </nav>
  );
}