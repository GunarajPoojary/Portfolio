import { author } from "@/data/author";
import { SectionWrap } from "@/components/layout/SectionWrap";

export function Contact() {
  return (
    <SectionWrap id="contact" title="Contact" icon="mail" className="contact">
      <p className="lead">Let&rsquo;s build something.</p>

      <div className="em">
        <a className="email mono" href={`mailto:${author.email}`}>
          {author.email}
        </a>
      </div>

      <div className="sl mono">
        {author.socials.map((social) => (
          <a
            key={social.label}
            className="sk ink"
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {social.label}
          </a>
        ))}
      </div>
    </SectionWrap>
  );
}
