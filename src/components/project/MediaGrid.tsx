import type { Screenshot, Video } from "@/types"

interface MediaGridProps {
  screenshots?: Screenshot[]
  videos?: Video[]
}

function ScreenshotItem({ s, index }: { s: Screenshot; index: number }) {
  return (
    <div className="space-y-1 overflow-hidden rounded-[6px] border border-[var(--line-dark)]">
      <img
        src={s.image || "/placeholder.svg"}
        alt={s.caption ?? `Screenshot ${index + 1}`}
        className="w-full object-cover"
      />
      {s.caption && <p className="font-label p-2 text-xs text-[var(--muted-light)]">{s.caption}</p>}
    </div>
  )
}

function VideoItem({ v, index }: { v: Video; index: number }) {
  return (
    <div className="overflow-hidden rounded-[6px] border border-[var(--line-dark)]">
      {v.type === "youtube" ? (
        <iframe
          src={`https://www.youtube.com/embed/${v.url}`}
          title={v.title ?? `Video ${index + 1}`}
          className="aspect-video w-full"
          allowFullScreen
        />
      ) : (
        <video src={v.url} controls className="w-full" />
      )}
      {(v.title || v.caption) && (
        <p className="font-label p-2 text-xs text-[var(--muted-light)]">{v.title ?? v.caption}</p>
      )}
    </div>
  )
}

export function ScreenshotGrid({ screenshots }: { screenshots?: Screenshot[] }) {
  if (!screenshots || screenshots.length === 0) return null

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {screenshots.map((s, i) => (
        <ScreenshotItem key={i} s={s} index={i} />
      ))}
    </div>
  )
}

export function VideoGrid({ videos }: { videos?: Video[] }) {
  if (!videos || videos.length === 0) return null

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {videos.map((v, i) => (
        <VideoItem key={i} v={v} index={i} />
      ))}
    </div>
  )
}

export function MediaGrid({ screenshots, videos }: MediaGridProps) {
  return (
    <>
      <ScreenshotGrid screenshots={screenshots} />
      <VideoGrid videos={videos} />
    </>
  )
}
