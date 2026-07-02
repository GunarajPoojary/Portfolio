import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PillProps {
  children: ReactNode;
  variant?: "solid" | "outline";
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
}

const variantClasses = {
<<<<<<< Updated upstream
  accent:  "bg-[var(--accent)] text-[var(--black)] hover:bg-[var(--accent-deep)]",
  dark:    "bg-[var(--black)] text-[var(--paper)] hover:shadow-[0_0_0_2px_var(--accent)_inset]",
  outline: "bg-transparent border-2 border-current hover:border-[var(--accent)] hover:text-[var(--accent)]",
};

const baseClasses =
  "inline-flex items-center gap-2 font-label font-bold uppercase tracking-[.06em] text-[.85rem] px-6 py-3 rounded-full transition-all duration-200 ease-[var(--ease)] whitespace-nowrap hover:-translate-y-0.5";
=======
  solid: "bg-[var(--paper)] text-[var(--black)] border border-[var(--paper)] hover:bg-transparent hover:text-[var(--paper)]",
  outline: "bg-transparent text-[var(--paper)] border border-[var(--line-strong)] hover:border-[var(--paper)]",
};

const baseClasses =
  "inline-flex items-center gap-2 font-label font-medium uppercase tracking-[.1em] text-[.78rem] px-6 py-3 transition-colors duration-200 whitespace-nowrap";
>>>>>>> Stashed changes

export function Pill({ children, variant = "outline", href, onClick, className, external = false }: PillProps) {
  const classes = cn(baseClasses, variantClasses[variant], className);
  if (href) {
    return (
      <Link href={href} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </Link>
    );
  }
  return <button onClick={onClick} className={classes}>{children}</button>;
}

export function PillArrow() {
  return <span className="transition-transform duration-200 group-hover:translate-x-0.5">→</span>;
}