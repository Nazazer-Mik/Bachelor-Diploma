import { IoIosCloseCircleOutline } from "react-icons/io";
import { SimpleUser } from "../../../models/user";
import "./styles.scss";

interface SelectedUserProps {
  user: SimpleUser;
  onClick: () => void;
  glow: boolean;
}

function SelectedUser({ user, onClick, glow }: SelectedUserProps) {
  return (
    <div
      className={`group-selected-user-line ${glow ? "glow" : ""}`}
      key={user.id}
      onClick={onClick}
    >
      <div className="name">{user.name}</div>
      <div className="cross">
        <IoIosCloseCircleOutline />
      </div>
    </div>
  );
}

export default SelectedUser;
