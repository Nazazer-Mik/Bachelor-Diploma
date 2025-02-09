import { createFileRoute } from "@tanstack/react-router";
import "../styles/users.scss";
import TopBar from "../components/TopBar";
import UserTile from "../components/UserTile";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="users">
      <TopBar />

      <div className="table-container">
        <div className="user-container">
          <UserTile
            name="Nazar Mikhailychenko"
            email="nazar.mikhailichenko05@gmail.com"
            role="IT Technician"
          />
          <UserTile
            name="Zoia Medianyk"
            email="zoya.medyanik@gmail.com"
            role="Manager"
          />
        </div>
      </div>
    </div>
  );
}
