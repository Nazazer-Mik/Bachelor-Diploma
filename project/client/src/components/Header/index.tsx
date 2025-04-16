import { Link } from "@tanstack/react-router";
import { RiArchive2Fill, RiDashboardFill } from "react-icons/ri";
import "./styles.scss";
import { FaUser, FaVoteYea } from "react-icons/fa";
import { MdStickyNote2 } from "react-icons/md";
import { FaUserGroup } from "react-icons/fa6";
import { useState } from "react";
import { TbCircleArrowLeftFilled, TbHelpOctagonFilled } from "react-icons/tb";
import useSettingsStore from "../../store/settingsStore";
import { DarkModeSwitch } from "react-toggle-dark-mode";
import logo from "/src/assets/logo-main.jpg";

export default function Header() {
  const minimized = useSettingsStore((state) => state.sidePanelMinimized);
  const setSidePanel = useSettingsStore((state) => state.setSidePanel);
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);
  const setDarkMode = useSettingsStore((state) => state.setDarkMode);

  return (
    <header className={`${minimized ? "minimized" : ""}`}>
      <div className="logo-section">
        <img src={logo} alt="Logo image" />
        <span>
          Take<em>@</em>Vote
        </span>
      </div>

      <center>
        <hr />
      </center>

      <nav>
        <Link to="/">
          <RiDashboardFill />
          <span>Dashboard</span>
        </Link>
        <Link to="/projects">
          <FaVoteYea />
          <span>Projects</span>
        </Link>
        <Link to="/groups">
          <FaUserGroup />
          <span>Groups</span>
        </Link>
        <Link to="/users">
          <FaUser />
          <span>Users</span>
        </Link>
        <Link to="/reporting">
          <MdStickyNote2 />
          <span>Reporting</span>
        </Link>
        <Link to="/archive">
          <RiArchive2Fill />
          <span>Archive</span>
        </Link>
        <div
          className="visibility-tab"
          onClick={() => setSidePanel(!minimized)}
        >
          <TbCircleArrowLeftFilled />
          <span>Hide Bar</span>
        </div>
        <div className="dark-mode-switch">
          <DarkModeSwitch
            checked={darkMode}
            onChange={setDarkMode}
            moonColor="#dfe0e0"
            sunColor="#253339"
          />
        </div>
        <Link to="/support">
          <TbHelpOctagonFilled />
          <span>
            Need help? <u>Contact us!</u>
          </span>
        </Link>
      </nav>
    </header>
  );
}
