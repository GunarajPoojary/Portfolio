import { cn } from "@/lib/utils";

interface LabelProps {
  children: React.ReactNode;
  className?: string;
}

/** Small uppercase monospace overline used above headings throughout the site. */
export function Label({ children, className }: LabelProps) {
  return (
    <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted-ink">
      {children}
    </span>
  );
}
