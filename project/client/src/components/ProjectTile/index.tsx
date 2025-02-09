import "./styles.scss";

interface ProjectTileProps {
  title: string;
  description: string;
  dueDate: string;
}

export default function ProjectTile({
  title,
  description,
  dueDate,
}: ProjectTileProps) {
  return (
    <div className="project-tile">
      <p>{title}</p>
      <span>{description}</span>

      <span className="due-date">Due {dueDate}</span>
    </div>
  );
}
