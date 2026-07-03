import type { Screenshot, Video } from "@/types";
import { Label } from "@/components/ui/Label";

interface ProjectGalleryProps {
  screenshots?: Screenshot[];
  videos?: Video[];
}

export function ProjectGallery({
  screenshots = [],
  videos = [],
}: ProjectGalleryProps) {
  if (screenshots.length === 0 && videos.length === 0) return null;

  return (
    <div className="flex flex-col gap-10">
      {videos.length > 0 && (
        <div>
          <Label>Videos</Label>
          <div className="mt-3 flex flex-col gap-6">
            {videos.map((video, i) => (
              <figure
                key={`video-${i}`}
                className="border-2 border-ink bg-ink/[0.04] overflow-hidden m-0"
              >
                {video.type === "youtube" ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${video.url}`}
                    title={video.title ?? `Video ${i + 1}`}
                    className="w-full aspect-video"
                    allowFullScreen
                  />
                ) : video.type === "drive" ? (
                  <iframe
                    src={video.url
                      .replace("/view?usp=sharing", "/preview")
                      .replace("/view", "/preview")}
                    title={video.title ?? `Video ${i + 1}`}
                    className="w-full aspect-video"
                    allowFullScreen
                  />
                ) : (
                  <video
                    src={video.url}
                    controls
                    className="w-full aspect-video object-contain"
                  />
                )}
                {(video.title || video.caption) && (
                  <figcaption className="font-mono text-[0.7rem] text-muted-ink px-[0.85rem] py-[0.6rem] border-t border-ink">
                    {video.title ?? video.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      )}

      {screenshots.length > 0 && (
        <div>
          <Label>Screenshots</Label>
          <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6">
            {screenshots.map((shot, i) => (
              <figure
                key={`shot-${i}`}
                className="border-2 border-ink bg-ink/[0.04] overflow-hidden m-0"
              >
                <div className="w-full aspect-video flex items-center justify-center">
                  <img
                    src={shot.image}
                    alt={shot.caption ?? `Screenshot ${i + 1}`}
                    className="w-full h-full object-contain"
                  />
                </div>
                {shot.caption && (
                  <figcaption className="font-mono text-[0.7rem] text-muted-ink px-[0.85rem] py-[0.6rem] border-t border-ink">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
