import { HiUserCircle } from "react-icons/hi";
import "./styles.scss";
import { Link } from "@tanstack/react-router";
import { Dispatch, useState } from "react";
import useAuthStore from "../../store/authStore";
import { FaUserCircle } from "react-icons/fa";
import { FaCircleUser } from "react-icons/fa6";
import { GrUserSettings } from "react-icons/gr";
import { TbLogout2 } from "react-icons/tb";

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
      <div className="user-profile">
        <div className="name-wrapper">
          <div>{isAuth && user?.firstName + " " + user?.lastName}</div>
          <FaCircleUser />
        </div>
        <div className="options-dropdown">
          <div className="menu-container">
            <div>
              <GrUserSettings /> Account Settings
            </div>
            <div>
              <Link to="/login" onClick={logout}>
                <TbLogout2 /> Logout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
