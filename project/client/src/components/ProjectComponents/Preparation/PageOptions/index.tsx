import { ProjectFullId } from "../../../../models/project";
import "./styles.scss";

interface Props {
  project: ProjectFullId;
}

export default function PageOptions({ project }: Props) {
  return <div className="project-option-page">{project.id}</div>;
}
