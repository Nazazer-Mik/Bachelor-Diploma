import { Link } from "@tanstack/react-router";
import { RiArchive2Fill, RiDashboardFill } from "react-icons/ri";
import "./styles.scss";
import { FaUser, FaVoteYea } from "react-icons/fa";
import { HiUser, HiUserGroup } from "react-icons/hi";
import { CgNotes } from "react-icons/cg";
import { PiNoteFill, PiNotepadFill } from "react-icons/pi";
import { MdStickyNote2 } from "react-icons/md";
import { FaUserGroup } from "react-icons/fa6";

export default function Header() {
  return (
    <header>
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
          Dashboard
        </Link>
        <Link to="/projects">
          <FaVoteYea />
          Projects
        </Link>
        <Link to="/groups">
          <FaUserGroup />
          Groups
        </Link>
        <Link to="/users">
          <FaUser />
          Users
        </Link>
        <Link to="/reporting">
          <MdStickyNote2 />
          Reporting
        </Link>
        <Link to="/archive">
          <RiArchive2Fill />
          Archive
        </Link>
        <Link to="/support">
          Need help? <u>Contact us!</u>
        </Link>
      </nav>
    </header>
  );
}
