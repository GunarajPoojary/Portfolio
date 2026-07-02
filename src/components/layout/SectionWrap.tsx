import { Label } from "@/components/ui/Label";
import { cn } from "@/lib/utils";

interface SectionWrapProps {
  id?: string;
  label?: string;
  title?: string;
  description?: string;
  /** The first section on a page skips the top divider (the header already has one). */
  noTopBorder?: boolean;
  /** Let the top divider stretch full-bleed instead of stopping at the content column (e.g. Hero -> Projects). */
  fullWidthBorder?: boolean;
  headAlign?: "left" | "center";
  className?: string;
  children: React.ReactNode;
}

export function SectionWrap({
  id,
  label,
  title,
  description,
  noTopBorder = false,
  fullWidthBorder = false,
  headAlign = "left",
  className,
  children,
}: SectionWrapProps) {
  return (
    <section
      id={id}
      className={cn(
        "pb-14",
        !noTopBorder && fullWidthBorder && "border-t-2 border-ink"
      )}
    >
      <div
        className={cn(
          "max-w-[1040px] mx-auto px-[var(--gap)] pt-14",
          !noTopBorder && !fullWidthBorder && "border-t-2 border-ink",
          className
        )}
      >
        {(label || title || description) && (
          <div
            className={cn(
              "mb-9",
              headAlign === "center" && "text-center mx-auto"
            )}
          >
            {label && <Label>{label}</Label>}
            {title && (
              <h2 className="mt-1.5 text-[clamp(1.5rem,3.5vw,2rem)]">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-2 max-w-[480px] text-[0.92rem] text-muted-ink">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
