import InitAvatar from "../InitAvatar";
import "./styles.scss";

interface GroupPreivewProps {
  name: string;
  members: string;
}

export default function GroupPreview({ name, members }: GroupPreivewProps) {
  return (
    <div className="group-card">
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
