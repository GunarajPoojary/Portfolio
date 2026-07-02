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
    <div className="flex flex-wrap gap-[0.6rem] mb-6">
      {categories.map((category) => {
        const isActive = category === active;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={`font-mono text-[0.72rem] tracking-[0.03em] border-2 border-ink px-[0.85rem] py-[0.4rem] transition-colors cursor-pointer ${
              isActive
                ? "bg-ink text-paper"
                : "bg-transparent text-ink hover:bg-ink hover:text-paper"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}