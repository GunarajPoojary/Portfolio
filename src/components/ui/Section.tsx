import type { ReactNode } from "react";

interface SectionProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Section({ title, children, className = "" }: SectionProps) {
  return (
    <section className={`border p-8 space-y-4 ${className}`}>
      {title && <h2>{title}</h2>}
      {children}
    </section>
  );
}
