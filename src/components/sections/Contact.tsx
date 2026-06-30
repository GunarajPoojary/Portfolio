import { author } from "@/data/author";

export function Contact() {
  return (
    <section id="contact" className="border p-8 space-y-6">
      <h2>Contact</h2>

      <div className="border p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="border p-4 space-y-1">
            <p className="text-sm text-muted-foreground">Email</p>
            <a href={`mailto:${author.email}`} className="hover:underline">
              {author.email}
            </a>
          </div>
          {author.socials.map((social) => (
            <div key={social.label} className="border p-4 space-y-1">
              <p className="text-sm text-muted-foreground">{social.label}</p>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {social.href.replace("https://", "")}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
