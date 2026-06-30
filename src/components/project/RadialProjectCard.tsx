"use client";

import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types";
import type { RadialBox } from "@/lib/radialPack";

interface RadialProjectCardProps {
  project: Project;
  box: RadialBox;
}

export function RadialProjectCard({ project, box }: RadialProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="absolute border rounded-2xl overflow-hidden flex flex-col bg-card"
      style={{
        left: box.left,
        top: box.top,
        width: box.width,
        height: box.height,
        transformOrigin: "center center",
        transition: "transform 0.18s ease-out, box-shadow 0.18s ease-out, z-index 0s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = `scale(${box.maxHoverScale})`;
        e.currentTarget.style.zIndex = "10";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.18)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.zIndex = "1";
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      {/* Thumbnail: image-only, no text overlay */}
      <div className="relative w-full rounded-t-2xl overflow-hidden" style={{ height: box.imageHeight }}>
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          className="object-contain"
        />
      </div>

      {/* Details: separate block below thumbnail */}
      <div
        className="p-2.5 space-y-1.5 overflow-hidden"
        style={{ height: box.detailsHeight }}
      >
        <div className="flex justify-between items-center gap-2">
          <span className="text-[10px] text-muted-foreground">
            {project.duration?.start ?? ""}
          </span>
          <span className="border rounded-full px-2 py-0.5 text-[10px] shrink-0">
            {project.status}
          </span>
        </div>

        <p
          className={`font-semibold leading-tight ${
            box.featured ? "text-sm" : "text-xs"
          } ${box.featured ? "line-clamp-2" : "truncate"}`}
        >
          {project.title}
        </p>

        {box.featured && (
          <p className="text-[10px] text-muted-foreground truncate">
            {[...(project.languages ?? []), project.engine]
              .filter(Boolean)
              .join(" · ")}
          </p>
        )}
      </div>
    </Link>
  );
}