import { HiUserCircle } from "react-icons/hi";
import "./styles.scss";

export default function TopBar() {
  return (
    <div className="top-bar">
      <input type="text" placeholder="Search..." />
      <div className="user-profile">
        <HiUserCircle />
      </div>
    </div>
  );
}
