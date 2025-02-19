import { HiUserCircle } from "react-icons/hi";
import "./styles.scss";
import { Link } from "@tanstack/react-router";
import { Dispatch, useState } from "react";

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
        <Link to="/login">
          <HiUserCircle />
        </Link>
      </div>
    </div>
  );
}
