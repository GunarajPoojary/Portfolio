import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PillProps {
  children: ReactNode;
  variant?: "accent" | "dark" | "outline";
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
}

const variantClasses = {
  accent:
    "bg-[var(--accent)] text-[var(--black)] hover:bg-[var(--accent-deep)] shadow-[4px_4px_0_0_var(--black)] hover:shadow-[2px_2px_0_0_var(--black)] hover:translate-x-0.5 hover:translate-y-0.5",
  dark: "bg-[var(--black)] text-[var(--paper)] hover:shadow-[0_0_0_2px_var(--accent)_inset]",
  outline:
    "bg-transparent border-2 border-current hover:border-[var(--accent)] hover:text-[var(--accent)]",
};

// ZZZ style: angular parallelogram pills instead of rounded ones
const baseClasses =
  "inline-flex items-center gap-2 font-label font-bold uppercase tracking-[.06em] text-[.85rem] px-6 py-3 transition-all duration-200 ease-[var(--ease)] whitespace-nowrap [clip-path:polygon(8%_0,100%_0,92%_100%,0_100%)]";

export function Pill({
  children,
  variant = "accent",
  href,
  onClick,
  className,
  external = false,
}: PillProps) {
  const classes = cn(baseClasses, variantClasses[variant], className);

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

export function PillArrow() {
  return (
    <span className="text-[1.05em] transition-transform duration-200 group-hover:translate-x-0.5">
      →
    </span>
  );
}
