import { createFileRoute, Outlet } from "@tanstack/react-router";
import "../styles/authentication.scss";
import logo from "../assets/logo-main.jpg";

export const Route = createFileRoute("/_authentication")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="auth-container">
      <div className="auth-window">
        <Outlet />
      </div>
      <div className="logo-section">
        <img src={logo} alt="Logo image" />
        <span>
          Take<em>@</em>Vote
        </span>
      </div>
    </div>
  );
}
