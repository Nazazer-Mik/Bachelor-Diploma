import { ReactNode } from "@tanstack/react-router";
import "./styles.scss";

interface Props {
  avatar: ReactNode;
  name: string;
}

export default function AssessmentUserCard({ name, avatar }: Props) {
  return (
    <div className="assessment-user-card">
      <div className="card-header">
        <div>{avatar}</div>
        <p>{name}</p>
      </div>
    </div>
  );
}
