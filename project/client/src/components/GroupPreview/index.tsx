import { useNavigate } from "@tanstack/react-router";
import InitAvatar from "../InitAvatar";
import "./styles.scss";

interface GroupPreivewProps {
  id: string;
  name: string;
  members: string;
}

export default function GroupPreview({ id, name, members }: GroupPreivewProps) {
  const navigate = useNavigate();

  return (
    <div className="group-card" onClick={() => navigate({ to: id })}>
      <div className="avatar">
        <div className="cage">
          <InitAvatar name={name} />
        </div>
      </div>
      <div className="description">
        <h3>{name}</h3>
        <p>Members: {members}</p>
      </div>
    </div>
  );
}
