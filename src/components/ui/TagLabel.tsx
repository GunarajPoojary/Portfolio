interface TagLabelProps {
  word: string;
  num: string;
}

export function TagLabel({ word, num }: TagLabelProps) {
  return (
    <div className="inline-flex items-center gap-2.5 border border-[var(--line-strong)] px-3 py-1.5 mb-6 font-label tracking-[.15em] uppercase text-[.72rem] text-[var(--muted)]">
      <span>{num}</span>
      <span className="w-3 h-px bg-[var(--line-strong)]" />
      <span>{word}</span>
    </div>
  );
}