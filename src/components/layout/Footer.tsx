import { author } from "@/data/author";

export function Footer() {
  return (
    <footer>
      <div className="zig" />
      <div>
        <span className="mono">
          &copy; {new Date().getFullYear()} {author.name}
        </span>
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
