interface ProjectFilterBarProps {
  categories: string[];
  active: string;
  onSelect: (category: string) => void;
}

export function ProjectFilterBar({
  categories,
  active,
  onSelect,
}: ProjectFilterBarProps) {
  return (
    <div className="filters" role="group" aria-label="Filter projects">
      <span className="hint">Filter by type:</span>
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`f${category === active ? " on" : ""}`}
          aria-pressed={category === active}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
