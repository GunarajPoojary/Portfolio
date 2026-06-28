import { author } from "@/data/author";

export function Footer() {
  return (
    <footer className="border-t p-6">
      <div className="flex justify-between items-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} {author.name}. All rights reserved.</p>

        <div className="flex gap-6">
          {author.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}