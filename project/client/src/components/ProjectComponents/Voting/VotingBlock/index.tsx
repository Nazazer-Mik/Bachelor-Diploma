import { ProjectVote } from "../../../../models/project";
import "./styles.scss";

interface Props {
  data: ProjectVote;
}

export default function VotingBlock({ data }: Props) {
  return (
    <div className="voting-card">
      <h3>{data.title}</h3>
      <p>{data.description}</p>
    </div>
  );
}
