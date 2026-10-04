import type { Screenshot, Video } from "@/types";

interface ProjectGalleryProps {
  screenshots?: Screenshot[];
  videos?: Video[];
}

function VideoFrame({ video, index }: { video: Video; index: number }) {
  const title = video.title ?? `Video ${index + 1}`;

  if (video.type === "youtube") {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${video.url}`}
        title={title}
        allowFullScreen
      />
    );
  }
  if (video.type === "drive") {
    return (
      <iframe
        src={video.url.replace("/view?usp=sharing", "/preview").replace("/view", "/preview")}
        title={title}
        allowFullScreen
      />
    );
  }
  return <video src={video.url} controls />;
}

export function ProjectGallery({
  screenshots = [],
  videos = [],
}: ProjectGalleryProps) {
  if (screenshots.length === 0 && videos.length === 0) return null;

  return (
    <>
      {videos.length > 0 && (
        <div className="gal">
          {videos.map((video, i) => (
            <figure key={`video-${i}`} className="media sk">
              <VideoFrame video={video} index={i} />
              {(video.title || video.caption) && (
                <figcaption>{video.title ?? video.caption}</figcaption>
              )}
            </figure>
          ))}
        </div>
      )}

      {screenshots.length > 0 && (
        <div className="gal shots">
          {screenshots.map((shot, i) => (
            <figure key={`shot-${i}`} className="media sk">
              <img src={shot.image} alt={shot.caption ?? `Screenshot ${i + 1}`} />
              {shot.caption && <figcaption>{shot.caption}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </>
  );
}
