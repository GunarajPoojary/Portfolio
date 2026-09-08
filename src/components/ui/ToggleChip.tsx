import { cn } from "@/lib/utils";

interface ToggleChipProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

export function ToggleChip({ active, onClick, children }: ToggleChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "font-mono text-[0.72rem] tracking-[0.03em] border-2 border-ink px-3 py-1.5 transition-colors cursor-pointer",
        active ? "bg-ink text-paper" : "hover:bg-ink hover:text-paper"
      )}
    >
      {children}
    </button>
  );
}
