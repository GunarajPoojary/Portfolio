interface DashListProps {
  items: React.ReactNode[];
}

export function DashList({ items }: DashListProps) {
  return (
    <ul className="flex flex-col gap-3 list-none m-0 p-0">
      {items.map((item, i) => (
        <li key={i} className="relative pl-6 text-[0.9rem] text-muted-ink">
          <span className="absolute left-0 text-ink">—</span>
          {item}
        </li>
      ))}
    </ul>
  );
}
