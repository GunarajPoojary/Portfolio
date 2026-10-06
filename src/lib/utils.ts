import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}



const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function parseMonth(d: string) {
  const [y, m] = d.split("-");
  return { y: Number(y), m: Number(m) - 1 };
}

export function formatMonth(d: string) {
  const { y, m } = parseMonth(d);
  return `${MONTHS[m]} ${y}`;
}

/** "May 2025", "Apr–May 2025", "Sep 2024 – Mar 2025" or "Dec 2025 – now". */
export function formatPeriod(
  duration?: { start: string; end?: string },
  ongoing = false
) {
  if (!duration) return "";
  const { start, end } = duration;
  if (ongoing) return `${formatMonth(start)} – now`;
  if (!end) return formatMonth(start);
  const a = parseMonth(start);
  const b = parseMonth(end);
  if (a.y === b.y && a.m === b.m) return formatMonth(start);
  if (a.y === b.y) return `${MONTHS[a.m]}–${MONTHS[b.m]} ${a.y}`;
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}
