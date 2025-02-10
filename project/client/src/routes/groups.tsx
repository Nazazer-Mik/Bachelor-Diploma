import { createFileRoute } from "@tanstack/react-router";
import TopBar from "../components/TopBar";

export const Route = createFileRoute("/groups")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="projects">
      <TopBar color="main" />
    </div>
  );
}
