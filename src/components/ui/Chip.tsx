import { cn } from "@/lib/utils";

interface ChipProps {
  children: React.ReactNode;
  className?: string;
}

export function Chip({ children, className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-block font-label font-semibold tracking-[.04em] uppercase text-[.72rem]",
        "px-[.7rem] py-[.35rem] border border-[var(--line)] rounded-[3px] text-[var(--muted)]",
        "-skew-x-6",
        className
      )}
    >
      <span className="inline-block skew-x-6">{children}</span>
    </span>
  );
}
