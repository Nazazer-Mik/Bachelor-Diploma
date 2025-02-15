import { createFileRoute, Outlet } from "@tanstack/react-router";
import "../styles/authentication.scss";

export const Route = createFileRoute("/_authentication")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="auth-container">
      <div className="auth-window">
        <Outlet />
      </div>
    </div>
  );
}
