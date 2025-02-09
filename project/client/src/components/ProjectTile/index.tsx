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
      <div className="text-wrapper">
        <p>{title}</p>
        <span className="description">{description}</span>
      </div>

      <span className="due-date">Due {dueDate}</span>
    </div>
  );
}
