import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  title?: string;                 // ← add this
  children: ReactNode;
  className?: string;
  dark?: boolean;
  pattern?: "light" | "dark" | "none";
  cornerSlice?: "dark" | "accent" | "none";
  "data-index"?: string;
}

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
    </section>
  );
}