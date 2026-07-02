import { author } from "@/data/author";

export function Footer() {
  return (
    <footer className="bg-[var(--black)] text-[var(--paper)]">
      {/* ZZZ hazard tape divider */}
      <div className="hazard-strip" aria-hidden="true" />

      <div className="max-w-[var(--container)] mx-auto px-7">
        {/* Top row: back to top + socials */}
        <div className="flex items-center justify-between py-8 border-b border-[var(--line-dark)] flex-wrap gap-5">
          <a
            href="#home"
            className="flex items-center gap-2.5 font-label font-bold tracking-[.08em] uppercase text-[.78rem] text-[var(--paper)] group"
          >
            <span className="w-9 h-9 rounded-full border border-[var(--line-dark)] flex items-center justify-center transition-all duration-200 group-hover:border-[var(--accent)] group-hover:-translate-y-0.5">
              ▲
            </span>
            Top
          </a>

          <div className="flex gap-2.5 flex-wrap">
            {author.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-[42px] h-[42px] flex items-center justify-center font-label font-bold text-[.78rem] tracking-[.02em] transition-all duration-200 hover:bg-[var(--accent)] hover:text-[var(--black)] hover:-translate-y-0.5"
                style={{
                  background: "rgba(243,243,234,.06)",
                  clipPath: "polygon(12% 0,100% 0,88% 100%,0 100%)",
                }}
              >
                {social.label.slice(0, 2).toUpperCase()}
              </a>
            ))}
            <a
              href={`mailto:${author.email}`}
              aria-label="Email"
              className="w-[42px] h-[42px] flex items-center justify-center font-label font-bold text-[.78rem] transition-all duration-200 hover:bg-[var(--accent)] hover:text-[var(--black)] hover:-translate-y-0.5"
              style={{
                background: "rgba(243,243,234,.06)",
                clipPath: "polygon(12% 0,100% 0,88% 100%,0 100%)",
              }}
            >
              @
            </a>
          </div>
        </div>

        {/* Wordmark */}
        <div className="text-center py-16 pb-8">
          <strong
            className="block font-display uppercase tracking-[.01em]"
            style={{ fontSize: "clamp(2.2rem,6vw,3.6rem)" }}
          >
            {author.name.toUpperCase()}
          </strong>
          <small className="font-label tracking-[.22em] uppercase text-[.78rem] text-[var(--muted-light)]">
            {author.title}
          </small>
          <div className="flex justify-center mt-4">
            <span className="barcode text-[var(--paper)]" aria-hidden="true" />
          </div>
        </div>

        {/* Footer links */}
        <div className="flex justify-center gap-7 flex-wrap font-label font-semibold tracking-[.05em] uppercase text-[.82rem] text-[var(--muted-light)] mb-10">
          <a
            href={author.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent)] transition-colors"
          >
            Resume
          </a>
          {author.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--accent)] transition-colors"
            >
              {social.label}
            </a>
          ))}
          <a
            href={`mailto:${author.email}`}
            className="hover:text-[var(--accent)] transition-colors"
          >
            Contact
          </a>
        </div>

        {/* Legal */}
        <p className="text-center text-[.74rem] text-[var(--muted)] pb-9 leading-relaxed">
          © {new Date().getFullYear()} {author.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
