import { ReactNode } from "react";
import "./styles.scss";

interface ProjectTileProps {
  id: number;
  title: string;
  description: string;
  dueDate: string;
  color?: "alive" | "dead";
  children?: ReactNode;
}

export default function ProjectTile({
  id,
  title,
  description,
  dueDate,
  color = "alive",
  children,
}: ProjectTileProps) {
  return (
    <div className={`project-tile ${color}`} key={id}>
      <div className="text-wrapper">
        <p>{title}</p>
        <span className="description">{description}</span>
        {children}
      </div>

      <span className="due-date">Due {dueDate}</span>
    </div>
  );
}
