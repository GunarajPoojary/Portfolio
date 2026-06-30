import Image from "next/image";
import { author } from "@/data/author";

export function About() {
  return (
    <section id="about" className="border p-8 space-y-6">
      <h2>About</h2>

      <div className="border p-6 space-y-4">
        <div className="flex gap-6 items-start">
          <div className="border w-32 h-32 shrink-0 overflow-hidden">
            <Image
              src={author.avatar}
              alt={author.name}
              width={128}
              height={128}
              className="w-full h-full object-cover"
            />
          </div>

          <p>{author.bio}</p>
        </div>
      </div>
    </section>
  );
}
