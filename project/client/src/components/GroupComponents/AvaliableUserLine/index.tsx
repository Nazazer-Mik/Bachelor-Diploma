import { SimpleUser } from "../../../models/user";
import "./styles.scss";

interface AvailableUserLineProps {
  user: SimpleUser;
  onClick: () => void;
}

function AvailableUserLine({ user, onClick }: AvailableUserLineProps) {
  return (
    <div className="group-available-user-line" key={user.id} onClick={onClick}>
      <div className="avatar">{user.avatar}</div>
      <div className="name">{user.name}</div>
      {user.id.includes("group") && <div className="group-tag">Group</div>}
    </div>
  );
}

export default AvailableUserLine;
