import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
<<<<<<< Updated upstream
  title?: string;                 // ← add this
=======
  title?: string;
  index?: string; // e.g. "01" — feeds data-index for SectionRail/useActiveSection
>>>>>>> Stashed changes
  children: ReactNode;
  className?: string;
}

<<<<<<< Updated upstream
export function Section({
  id,
  title,                          // ← add this
  children,
  className,
  dark = false,
  pattern = "none",
  cornerSlice = "none",
  "data-index": dataIndex,
}: SectionProps) {
  return (
    <section
      id={id}
      data-index={dataIndex}
      className={cn(
        "relative",
        dark && "bg-[var(--black)] text-[var(--paper)]",
        pattern === "light" && "bg-pattern-light",
        pattern === "dark" && "bg-pattern-dark",
        className
      )}
    >
      {cornerSlice !== "none" && (
        <div
          className={cn(
            "corner-slice",
            cornerSlice === "dark" && "corner-slice-dark",
            cornerSlice === "accent" && "corner-slice-accent"
          )}
          aria-hidden="true"
        />
      )}
      {title && <h2 className="section-title">{title}</h2>}   {/* ← add this */}
      {children}
=======
export function Section({ id, title, index, children, className }: SectionProps) {
  return (
    <section id={id} data-index={index} className={cn("border-t border-[var(--line)]", className)}>
      <div className="max-w-[var(--container)] mx-auto px-7 border-l border-r border-[var(--line)]">
        {title && <h2 className="section-title">{title}</h2>}
        {children}
      </div>
>>>>>>> Stashed changes
    </section>
  );
}