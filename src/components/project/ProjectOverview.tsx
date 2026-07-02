interface ProjectOverviewProps {
  overview: string;
}

export function ProjectOverview({ overview }: ProjectOverviewProps) {
  return <p className="max-w-[720px] text-muted-ink text-[0.95rem]">{overview}</p>;
}

interface ProjectFeatureListProps {
  features: string[];
}

export function ProjectFeatureList({ features }: ProjectFeatureListProps) {
  return (
    <ul className="flex flex-col gap-3 list-none m-0 p-0">
      {features.map((feature, i) => (
        <li key={i} className="relative pl-6 text-[0.9rem] text-muted-ink">
          <span className="absolute left-0 text-ink">—</span>
          {feature}
        </li>
      ))}
    </ul>
  );
}
