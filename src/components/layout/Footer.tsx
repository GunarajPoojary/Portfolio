import { author } from "@/data/author";

interface FooterProps {
  /** Pass false on pages other than the homepage so "back to top" becomes `/#top`. */
  isHome?: boolean;
}

export function Footer({ isHome = true }: FooterProps) {
  return (
    <footer className="px-[var(--gap)] pb-7">
      <div className="max-w-[1040px] mx-auto border-t-2 border-ink pt-7 flex items-center justify-between flex-wrap gap-3 font-mono text-[0.75rem] text-muted-ink">
        <span>
          © {new Date().getFullYear()} {author.name}
        </span>
        <a
          href={isHome ? "#top" : "/#top"}
          className="hover:text-ink hover:underline underline-offset-4"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
