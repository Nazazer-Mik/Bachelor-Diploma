import { createFileRoute } from "@tanstack/react-router";
import TopBar from "../components/TopBar";
import "../styles/archive.scss";

export const Route = createFileRoute("/archive")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="archive">
      <TopBar color="main" />
    </div>
  );
}
