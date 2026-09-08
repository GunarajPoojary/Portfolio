import { cn } from "@/lib/utils";

interface LabelProps {
  children: React.ReactNode;
  className?: string;
}

export function Label({ children, className }: LabelProps) {
  return (
    <span className={cn("font-mono text-[0.7rem] uppercase tracking-[0.12em] text-muted-ink", className)}>
      {children}
    </span>
  );
}
