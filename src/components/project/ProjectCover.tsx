interface ProjectCoverProps {
  cover?: string;
  title: string;
}

export function ProjectCover({ cover, title }: ProjectCoverProps) {
  if (!cover) return null;

  return (
    <figure className="media sk" style={{ marginBottom: 20 }}>
      <img src={cover} alt={`${title} cover`} />
    </figure>
  );
}
