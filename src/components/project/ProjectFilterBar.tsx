import { ToggleChip } from "@/components/ui/ToggleChip";

interface ProjectFilterBarProps {
  categories: string[];
  active: string;
  onSelect: (category: string) => void;
}

export function ProjectFilterBar({ categories, active, onSelect }: ProjectFilterBarProps) {
  return (
    <div className="flex flex-wrap gap-[0.6rem] mb-6">
      {categories.map((category) => (
        <ToggleChip key={category} active={category === active} onClick={() => onSelect(category)}>
          {category}
        </ToggleChip>
      ))}
    </div>
  );
}
