export function DividedList({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col divide-y divide-ink">{children}</div>;
}

interface DividedItemProps {
  title?: string;
  children: React.ReactNode;
}

export function DividedItem({ title, children }: DividedItemProps) {
  return (
    <div className="py-6 first:pt-0 last:pb-0">
      {title && <h4 className="text-[0.95rem] mb-3">{title}</h4>}
      {children}
    </div>
  );
}
