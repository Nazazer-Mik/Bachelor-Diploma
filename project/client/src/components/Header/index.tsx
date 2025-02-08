import { Link } from "@tanstack/react-router";
import { RiArchive2Fill, RiDashboardFill } from "react-icons/ri";
import "./styles.scss";
import { FaUser, FaVoteYea } from "react-icons/fa";
import { MdStickyNote2 } from "react-icons/md";
import { FaUserGroup } from "react-icons/fa6";
import { useState } from "react";
import { IoIosHelpCircle } from "react-icons/io";
import { TbCircleArrowLeftFilled, TbHelpOctagonFilled } from "react-icons/tb";

export default function Header() {
  const [minimized, setMinimized] = useState(false);

  return (
    <header className={`${minimized ? "minimized" : ""}`}>
      <div className="logo-section">
        <img src="logo-main.jpg" alt="Logo image" />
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
          onClick={() => setMinimized(!minimized)}
        >
          <TbCircleArrowLeftFilled />
          <span>Hide Bar</span>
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
