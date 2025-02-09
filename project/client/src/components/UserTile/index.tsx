import { FaRegUserCircle } from "react-icons/fa";
import "./styles.scss";

interface UserTileProps {
  name: string;
  email: string;
  role: string;
}

export default function UserTile({ name, email, role }: UserTileProps) {
  return (
    <div className="user-tile">
      <p>
        <FaRegUserCircle />
        {name}
      </p>
      <p>{email}</p>
      <p>{role}</p>
    </div>
  );
}
