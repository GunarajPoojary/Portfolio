"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/types";
import { packRadial, getBoundingSize, type RadialBox } from "@/lib/radialPack";
import { RadialProjectCard } from "@/components/project/RadialProjectCard";

interface ProjectWithRatio {
  project: Project;
  ratio: number;
}

interface RadialProjectGridProps {
  items: ProjectWithRatio[];
}

export function RadialProjectGrid({ items }: RadialProjectGridProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [boxes, setBoxes] = useState<RadialBox[]>([]);
  const [canvasSize, setCanvasSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    function computeLayout() {
      const wrapperWidth = wrapperRef.current?.offsetWidth ?? 800;

      // Use a generous virtual canvas wider than the visible wrapper so the
      // radial placement has room to breathe; we center the result afterward.
      const virtualCenterX = wrapperWidth / 2;
      const virtualCenterY = wrapperWidth / 2.4;

      const radialInputs = items.map(({ project, ratio }) => ({
        slug: project.slug,
        ratio,
        featured: project.featured,
      }));

      const packed = packRadial(radialInputs, virtualCenterX, virtualCenterY);
      const bounds = getBoundingSize(packed);

      const offsetX = bounds.offsetX ?? 0;
      const offsetY = bounds.offsetY ?? 0;

      const adjusted = packed.map((box) => ({
        ...box,
        left: box.left + offsetX,
        top: box.top + offsetY,
      }));

      setBoxes(adjusted);
      setCanvasSize({ width: bounds.width, height: bounds.height });
    }

    computeLayout();

    const resizeObserver = new ResizeObserver(() => computeLayout());
    if (wrapperRef.current) resizeObserver.observe(wrapperRef.current);

    return () => resizeObserver.disconnect();
  }, [items]);

  const boxBySlug = new Map(boxes.map((b) => [b.slug, b]));

  return (
    <div ref={wrapperRef} className="w-full flex justify-center">
      <div
        className="relative"
        style={{
          width: canvasSize.width || "100%",
          height: canvasSize.height || 400,
        }}
      >
        {items.map(({ project }) => {
          const box = boxBySlug.get(project.slug);
          if (!box) return null;
          return <RadialProjectCard key={project.slug} project={project} box={box} />;
        })}
      </div>
    </div>
  );
}