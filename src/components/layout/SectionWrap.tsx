import { cn } from "@/lib/utils";

/** Hand-drawn doodle shown next to a section heading (symbols live in SketchDefs). */
const ICONS = {
  ctrl: { viewBox: "-6 0 112 64", id: "ctrl" },
  bag: { viewBox: "0 0 80 64", id: "bag" },
  face: { viewBox: "0 0 80 70", id: "face" },
  mail: { viewBox: "0 0 80 60", id: "mail" },
} as const;

interface SectionWrapProps {
  id?: string;
  title?: string;
  icon?: keyof typeof ICONS;
  className?: string;
  children: React.ReactNode;
}

export function SectionWrap({
  id,
  title,
  icon,
  className,
  children,
}: SectionWrapProps) {
  const ico = icon ? ICONS[icon] : null;

  return (
    <section id={id} className={cn(className)}>
      {title && (
        <h2>
          {title}
          {ico && (
            <svg className="ico" viewBox={ico.viewBox} aria-hidden="true">
              <use href={`#${ico.id}`} />
            </svg>
          )}
        </h2>
      )}
      {children}
    </section>
  );
}
