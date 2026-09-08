import { DashList } from "@/components/ui/DashList";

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
  return <DashList items={features} />;
}
