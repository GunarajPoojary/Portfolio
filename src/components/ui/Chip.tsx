import { cn } from "@/lib/utils";

interface ChipProps {
  children: React.ReactNode;
  className?: string;
}

export function Chip({ children, className }: ChipProps) {
  return (
<<<<<<< Updated upstream
    <span
      className={cn(
        "inline-block font-label font-semibold tracking-[.04em] uppercase text-[.72rem]",
        "px-[.7rem] py-[.35rem] border border-[var(--line)] rounded-[3px] text-[var(--muted)]",
        className
      )}
    >
=======
    <span className={cn(
      "inline-block font-label tracking-[.06em] uppercase text-[.68rem]",
      "px-3 py-1 border border-[var(--line-strong)] text-[var(--muted)]",
      className
    )}>
>>>>>>> Stashed changes
      {children}
    </span>
  );
}