export function ProjectOverview({ overview }: { overview: string }) {
  return <p className="over2">{overview}</p>;
}

export function ProjectFeatureList({ features }: { features: string[] }) {
  return (
    <ul className="dl">
      {features.map((feature, i) => (
        <li key={i}>{feature}</li>
      ))}
    </ul>
  );
}
