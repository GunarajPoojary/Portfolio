import type { Screenshot, Video } from "@/types";
<<<<<<< Updated upstream

interface MediaGridProps {
  screenshots?: Screenshot[];
  videos?: Video[];
}

function ScreenshotItem({ s, index }: { s: Screenshot; index: number }) {
  return (
    <div className="border space-y-1">
      <img
        src={s.image}
        alt={s.caption ?? `Screenshot ${index + 1}`}
        className="w-full object-cover"
      />
      {s.caption && (
        <p className="text-xs text-muted-foreground p-2">{s.caption}</p>
      )}
=======

function ScreenshotItem({ s, index }: { s: Screenshot; index: number }) {
  return (
    <div className="border border-[var(--line-strong)]">
      <img src={s.image || "/placeholder.svg"} alt={s.caption ?? `Screenshot ${index + 1}`} className="w-full object-cover" />
      {s.caption && <p className="font-label p-2 text-xs text-[var(--muted)]">{s.caption}</p>}
>>>>>>> Stashed changes
    </div>
  );
}

function VideoItem({ v, index }: { v: Video; index: number }) {
  return (
<<<<<<< Updated upstream
    <div className="border">
      {v.type === "youtube" ? (
        <iframe
          src={`https://www.youtube.com/embed/${v.url}`}
          title={v.title ?? `Video ${index + 1}`}
          className="w-full aspect-video"
          allowFullScreen
        />
      ) : (
        <video src={v.url} controls className="w-full" />
      )}
      {(v.title || v.caption) && (
        <p className="text-xs text-muted-foreground p-2">
          {v.title ?? v.caption}
        </p>
      )}
=======
    <div className="border border-[var(--line-strong)]">
      {v.type === "youtube" ? (
        <iframe src={`https://www.youtube.com/embed/${v.url}`} title={v.title ?? `Video ${index + 1}`} className="aspect-video w-full" allowFullScreen />
      ) : (
        <video src={v.url} controls className="w-full" />
      )}
      {(v.title || v.caption) && <p className="font-label p-2 text-xs text-[var(--muted)]">{v.title ?? v.caption}</p>}
>>>>>>> Stashed changes
    </div>
  );
}

export function ScreenshotGrid({ screenshots }: { screenshots?: Screenshot[] }) {
  if (!screenshots || screenshots.length === 0) return null;
<<<<<<< Updated upstream

  return (
    <div className="grid grid-cols-2 gap-4">
      {screenshots.map((s, i) => (
        <ScreenshotItem key={i} s={s} index={i} />
      ))}
    </div>
  );
=======
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{screenshots.map((s, i) => <ScreenshotItem key={i} s={s} index={i} />)}</div>;
>>>>>>> Stashed changes
}

export function VideoGrid({ videos }: { videos?: Video[] }) {
  if (!videos || videos.length === 0) return null;
<<<<<<< Updated upstream

  return (
    <div className="grid grid-cols-2 gap-4">
      {videos.map((v, i) => (
        <VideoItem key={i} v={v} index={i} />
      ))}
    </div>
  );
}

export function MediaGrid({ screenshots, videos }: MediaGridProps) {
  return (
    <>
      <ScreenshotGrid screenshots={screenshots} />
      <VideoGrid videos={videos} />
    </>
  );
}
=======
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{videos.map((v, i) => <VideoItem key={i} v={v} index={i} />)}</div>;
}

export function MediaGrid({ screenshots, videos }: { screenshots?: Screenshot[]; videos?: Video[] }) {
  return <><ScreenshotGrid screenshots={screenshots} /><VideoGrid videos={videos} /></>;
}
>>>>>>> Stashed changes
