import { createFileRoute } from "@tanstack/react-router";
import "../styles/projects.scss";
import TopBar from "../components/TopBar";

export const Route = createFileRoute("/")({
  component: ProjectsComponent,
});

function ProjectsComponent() {
  return (
    <div className="projects">
      <TopBar />
      wtf
    </div>
  );
}
