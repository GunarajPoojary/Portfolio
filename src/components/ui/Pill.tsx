import { cn } from "@/lib/utils";

const SIZES = {
  md: "text-[0.82rem] px-[1.4rem] py-3",
  sm: "text-[0.72rem] px-3 py-[0.35rem]",
};

const VARIANTS = {
  filled: "bg-ink text-paper hover:bg-paper hover:text-ink",
  outline: "bg-paper text-ink hover:bg-ink hover:text-paper",
};

interface PillStyleProps {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
}

function pillClass({ variant = "outline", size = "md", className }: PillStyleProps) {
  return cn(
    "inline-block font-mono tracking-[0.03em] border-2 border-ink transition-colors",
    VARIANTS[variant],
    SIZES[size],
    className
  );
}

interface PillProps extends PillStyleProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
  children: React.ReactNode;
}

export function Pill({ href, external = false, onClick, children, "aria-label": ariaLabel, ...style }: PillProps) {
  return (
    <a
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={pillClass(style)}
    >
      {children}
    </a>
  );
}

interface PillButtonProps extends PillStyleProps {
  onClick?: () => void;
  children: React.ReactNode;
}

export function PillButton({ onClick, children, ...style }: PillButtonProps) {
  return (
    <button type="button" onClick={onClick} className={pillClass(style)}>
      {children}
    </button>
  );
}
