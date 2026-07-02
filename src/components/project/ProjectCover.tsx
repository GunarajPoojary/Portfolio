interface ProjectCoverProps {
  cover?: string;
  title: string;
}

export function ProjectCover({ cover, title }: ProjectCoverProps) {
  if (!cover) return null;

  return (
    <div className="w-full aspect-[16/8] border-2 border-ink overflow-hidden mb-14 bg-ink/[0.04] flex items-center justify-center">
      <img src={cover} alt={`${title} cover`} className="w-full h-full object-contain" />
    </div>
  );
}