import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  className?: string;
  bold?: boolean;
}

export function Tag({ children, className, bold = false }: TagProps) {
  return (
    <span
      className={cn(
        "inline-block font-mono rounded-full bg-ink/[0.08] text-ink/90",
        bold ? "text-[0.7rem] tracking-[0.02em] px-3 py-1" : "text-[0.66rem] tracking-[0.02em] px-2.5 py-0.5",
        className
      )}
    >
      {children}
    </span>
  );
}
