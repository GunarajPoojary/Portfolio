interface TagLabelProps {
  word: string;
  num: string;
}

export function TagLabel({ word, num }: TagLabelProps) {
  return (
    <div className="tag-label">
      <span className="tag-word">{word}</span>
      <span className="tag-num">{num}</span>
    </div>
  );
}
