import { cn } from "@/lib/utils";

interface TagProps {
  children: React.ReactNode;
  className?: string;
  /** Use the `.tag` look (project-page chips) instead of the card `.pill`. */
  bold?: boolean;
}

/** Small filled pill. Purely informational — never interactive. */
export function Tag({ children, className, bold = false }: TagProps) {
  return <span className={cn(bold ? "tag" : "pill", className)}>{children}</span>;
}
