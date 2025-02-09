import { createFileRoute } from "@tanstack/react-router";
import "../styles/projects.scss";
import TopBar from "../components/TopBar";
import Folder from "../components/Folder";
import ProjectTile from "../components/ProjectTile";

export const Route = createFileRoute("/")({
  component: ProjectsComponent,
});

function ProjectsComponent() {
  return (
    <div className="projects">
      <TopBar />
      <div className="projects-container">
        <Folder name="Awaiting your vote">
          <ProjectTile
            title="Bridge over the river Nile, Africa"
            description="Very interesting and not very long description of project. Maybe couple lines."
            dueDate="Tomorrow"
          />
        </Folder>
      </div>
    </div>
  );
}
