import { createFileRoute } from "@tanstack/react-router";
import "../styles/users.scss";
import TopBar from "../components/TopBar";
import SimpleTable from "../components/SimpleTable";
import SortBy from "../components/SortBy";
import { FaRegUserCircle } from "react-icons/fa";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="users">
      <TopBar color="secondary" />

      <div className="table-container">
        <div className="sort-bar">
          <SortBy
            options={["First Name", "Last Name", "Role Up", "Role Down"]}
          />
        </div>
        <div className="user-container">
          <SimpleTable
            headings={["Full Name", "Email address", "Role"]}
            data={[
              [
                "Nazar Mikhailychenko",
                "nazar.mikhailichenko05@gmail.com",
                "IT Technician",
              ],
              ["Zoia Medianyk", "zoya.medyanik@gmail.com", "Manager"],
              ["Zoia Medianyk", "zoya.medyanik@gmail.com", "Manager"],
            ]}
            useInitials={false}
          />
        </div>
      </div>
    </div>
  );
}
