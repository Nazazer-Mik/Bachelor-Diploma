import { HiUserCircle } from "react-icons/hi";
import "./styles.scss";

interface TopBarProps {
  color: string;
  custom?: boolean;
}

export default function TopBar({ color, custom }: TopBarProps) {
  return (
    <div
      className={`top-bar ${!custom ? color : ""}`}
      style={custom ? { color: color } : undefined}
    >
      <input type="text" placeholder="Search..." name="search-bar" />
      <div className="user-profile">
        <HiUserCircle />
      </div>
    </div>
  );
}
