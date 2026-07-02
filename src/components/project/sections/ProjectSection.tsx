import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TagLabel } from "@/components/ui/TagLabel";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

interface ProjectSectionProps {
  title: string;
  num: string;
  children: ReactNode;
<<<<<<< Updated upstream
  dark?: boolean;
  pattern?: "light" | "dark" | "none";
  className?: string;
}

export function ProjectSection({
  title,
  num,
  children,
  dark = false,
  pattern = "none",
  className,
}: ProjectSectionProps) {
  return (
    <div
      className={cn(
        "py-20 relative",
        dark ? "bg-[var(--black)] text-[var(--paper)]" : "bg-[var(--paper)] text-[var(--ink)]",
        pattern === "light" && "bg-pattern-light",
        pattern === "dark" && "bg-pattern-dark",
        className
      )}
    >
      <div className="max-w-[var(--container)] mx-auto px-7">
=======
  className?: string;
}

export function ProjectSection({ title, num, children, className }: ProjectSectionProps) {
  return (
    <div className={cn("relative py-16 border-t border-[var(--line)]", className)}>
      <div className="mx-auto max-w-[var(--container)] px-7 border-l border-r border-[var(--line)]">
>>>>>>> Stashed changes
        <RevealOnScroll className="mb-10">
          <TagLabel word={title} num={num} />
        </RevealOnScroll>
        {children}
      </div>
    </div>
  );
<<<<<<< Updated upstream
}
=======
}
>>>>>>> Stashed changes
