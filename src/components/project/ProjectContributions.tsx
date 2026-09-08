import type { Contribution } from "@/types";
import { DividedList, DividedItem } from "@/components/ui/DividedList";
import { DashList } from "@/components/ui/DashList";

interface ProjectContributionsProps {
  contributions: Contribution[];
}

export function ProjectContributions({ contributions }: ProjectContributionsProps) {
  return (
    <DividedList>
      {contributions.map((contribution) => (
        <DividedItem key={contribution.category} title={contribution.category}>
          <DashList items={contribution.items} />
        </DividedItem>
      ))}
    </DividedList>
  );
}
