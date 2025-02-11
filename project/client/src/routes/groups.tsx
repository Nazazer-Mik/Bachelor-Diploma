import { createFileRoute } from "@tanstack/react-router";
import TopBar from "../components/TopBar";
import "../styles/groups.scss";
import ViewType from "../components/ViewType";
import SimpleTable from "../components/SimpleTable";

export const Route = createFileRoute("/groups")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="groups">
      <TopBar color="secondary" />
      <div className="groups-container">
        <ViewType />
        <SimpleTable
          headings={["Group Name", "Number of Members"]}
          data={[
            ["2024-UAC-EE Prom", "81"],
            ["Distributed specialists East", "16"],
            ["Very important group", "21"],
          ]}
        />
      </div>
    </div>
  );
}
