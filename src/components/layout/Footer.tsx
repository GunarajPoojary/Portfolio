import { author } from "@/data/author";
import {
  ArrowUpIcon,
  ExternalIcon,
  GamepadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from "@/components/ui/Icons";

function SocialIcon({ label }: { label: string }) {
  switch (label.toLowerCase()) {
    case "github":
      return <GithubIcon />;
    case "linkedin":
      return <LinkedinIcon />;
    case "itch.io":
      return <GamepadIcon strokeWidth={2.4} />;
    default:
      // Generic "external link" icon for any other social you add later.
      return <ExternalIcon />;
  }
}

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-in">
        <hr className="rule" />
        <div className="base">
          <span className="fcopy">
            &copy; {new Date().getFullYear()} {author.name}
          </span>

          <ul className="links">
            <li>
              <a href={`mailto:${author.email}`} aria-label="Email" title={author.email}>
                <MailIcon />
              </a>
            </li>
            {author.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                >
                  <SocialIcon label={s.label} />
                </a>
              </li>
            ))}
          </ul>

          <a className="totop" href="#home">
            Back to top <ArrowUpIcon />
          </a>
        </div>
      </div>
    </footer>
  );
}
