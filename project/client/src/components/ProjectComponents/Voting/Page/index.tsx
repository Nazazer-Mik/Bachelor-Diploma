import { ProjectFullId } from "../../../../models/project";
import "./styles.scss";

interface Props {
  project: ProjectFullId;
}

export default function VotingProjectPage({ project }: Props) {
  return <div>{project.description}</div>;
}
