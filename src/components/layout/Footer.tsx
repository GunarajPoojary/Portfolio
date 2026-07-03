import { author } from "@/data/author";

export function Footer() {
  return (
    <footer className="px-[var(--gap)] pb-7">
      <div className="max-w-[1040px] mx-auto border-t-2 border-ink pt-7 flex items-center justify-between flex-wrap gap-3 font-mono text-[0.75rem] text-muted-ink">
        <span>
          © {new Date().getFullYear()} {author.name}
        </span>
        <a
          href="#top"
          className="hover:text-ink hover:underline underline-offset-4"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}