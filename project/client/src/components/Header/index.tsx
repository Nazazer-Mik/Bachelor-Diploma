import { Link } from "@tanstack/react-router";
import "./styles.scss";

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
        <Link to="/">Dashboard</Link>
        <Link to="/projects">Projects</Link>
        <Link to="/groups">Groups</Link>
        <Link to="/users">Users</Link>
        <Link to="/reporting">Reporting</Link>
        <Link to="/archive">Archive</Link>
        <Link to="/support">
          Need help? <u>Contact us!</u>
        </Link>
      </nav>
    </header>
  );
}
