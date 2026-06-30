import Link from "next/link";
import { author } from "@/data/author";

export function Hero() {
  return (
    <section className="border p-8 space-y-4">
      <h1>Hero</h1>

      <div className="border p-6 space-y-1">
        <p className="text-2xl font-bold">{author.name}</p>
        <p className="text-muted-foreground">{author.title}</p>
      </div>

      <div className="border p-6">
        <p>{author.bio}</p>
      </div>

      <div className="flex gap-4">
        <Link href="/#projects">
          <button className="border px-4 py-2">View Projects</button>
        </Link>
        <a href={author.resumeUrl} target="_blank" rel="noopener noreferrer">
          <button className="border px-4 py-2">Resume</button>
        </a>
      </div>

      <div className="h-48 border flex items-center justify-center text-muted-foreground text-sm">
        [ Hero Image / Gameplay Reel Placeholder ]
      </div>
    </section>
  );
}
