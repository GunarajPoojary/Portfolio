import Link from "next/link";
import { author } from "@/data/author";
import { experience } from "@/data/experience";

interface NavbarProps {
  /** Pass false on pages other than the homepage so links become `/#section`. */
  isHome?: boolean;
}

export function Navbar({ isHome = true }: NavbarProps) {
  const hrefFor = (hash: string) => (isHome ? `#${hash}` : `/#${hash}`);

  return (
    <nav className="bar">
      <Link href="/" className="logo dbl">
        {author.name}
      </Link>

      <div className="links">
        <Link className="sk" href={hrefFor("projects")}>
          Projects
        </Link>
        {experience.length > 0 && (
          <Link className="sk" href={hrefFor("experience")}>
            Experience
          </Link>
        )}
        <Link className="sk" href={hrefFor("bio")}>
          Bio
        </Link>
        <Link className="sk ink" href={hrefFor("contact")}>
          Contact
        </Link>
      </div>

      <a
        className="resume sk"
        href={encodeURI(author.resumeUrl)}
        download
        aria-label="Download resume (PDF)"
      >
        Resume
      </a>
    </nav>
  );
}
