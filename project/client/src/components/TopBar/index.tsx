import "./styles.scss";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import useAuthStore from "../../store/authStore";
import { FaCircleUser } from "react-icons/fa6";
import { GrUserSettings } from "react-icons/gr";
import { TbLogout2 } from "react-icons/tb";
import { motion } from "motion/react";
import UserIcon from "../SVG/UserIcon";

interface TopBarProps {
  color: string;
  custom?: boolean;
  search?: string;
  setSearch?: (val: string) => void;
}

export default function TopBar({
  color,
  custom,
  search,
  setSearch,
}: TopBarProps) {
  const isAuth = useAuthStore((state) => state.isAuth);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [menuVisible, setMenuVisible] = useState(false);

  return (
    <div
      className={`top-bar ${!custom ? color : ""}`}
      style={custom ? { color: color } : undefined}
    >
      <input
        type="text"
        placeholder="Search..."
        name="search-bar"
        value={search}
        onChange={(e) => {
          if (setSearch) setSearch(e.currentTarget.value);
        }}
      />
      <div className="user-profile" onClick={() => setMenuVisible(true)}>
        <div className="name-wrapper">
          <div>{isAuth && user?.firstName + " " + user?.lastName}</div>
          {/* <FaCircleUser /> */}
          <UserIcon />
        </div>
        <motion.div
          className="options-dropdown"
          initial={{ top: "-30vh", opacity: 0 }}
          animate={{
            top: menuVisible ? "0" : "-30vh",
            opacity: menuVisible ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: "circInOut" }}
          onMouseLeave={() => setTimeout(() => setMenuVisible(false), 500)}
        >
          <div className="menu-container">
            <div>
              <Link to="/profile">
                <GrUserSettings /> Account Settings
              </Link>
            </div>
            <div>
              <Link to="/login" onClick={logout}>
                <TbLogout2 /> Logout
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
