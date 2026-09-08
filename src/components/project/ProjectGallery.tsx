import type { Screenshot, Video } from "@/types";
import { Label } from "@/components/ui/Label";

interface ProjectGalleryProps {
  screenshots?: Screenshot[];
  videos?: Video[];
}

function videoEmbedSrc(video: Video) {
  if (video.type === "youtube") return `https://www.youtube.com/embed/${video.url}`;
  if (video.type === "drive") {
    return video.url.replace("/view?usp=sharing", "/preview").replace("/view", "/preview");
  }
  return video.url;
}

function MediaFrame({ caption, children }: { caption?: string; children: React.ReactNode }) {
  return (
    <figure className="border-2 border-ink bg-ink/[0.04] overflow-hidden m-0">
      {children}
      {caption && (
        <figcaption className="font-mono text-[0.7rem] text-muted-ink px-[0.85rem] py-[0.6rem] border-t border-ink">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function ProjectGallery({ screenshots = [], videos = [] }: ProjectGalleryProps) {
  if (screenshots.length === 0 && videos.length === 0) return null;

  return (
    <div className="flex flex-col gap-10">
      {videos.length > 0 && (
        <div>
          <Label>Videos</Label>
          <div className="mt-3 flex flex-col gap-6">
            {videos.map((video, i) => (
              <MediaFrame key={`video-${i}`} caption={video.title ?? video.caption}>
                {video.type === "video" ? (
                  <video src={video.url} controls className="w-full aspect-video object-contain" />
                ) : (
                  <iframe
                    src={videoEmbedSrc(video)}
                    title={video.title ?? `Video ${i + 1}`}
                    className="w-full aspect-video"
                    allowFullScreen
                  />
                )}
              </MediaFrame>
            ))}
          </div>
        </div>
      )}

      {screenshots.length > 0 && (
        <div>
          <Label>Screenshots</Label>
          <div className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6">
            {screenshots.map((shot, i) => (
              <MediaFrame key={`shot-${i}`} caption={shot.caption}>
                <div className="w-full aspect-video flex items-center justify-center">
                  <img
                    src={shot.image}
                    alt={shot.caption ?? `Screenshot ${i + 1}`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </MediaFrame>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
