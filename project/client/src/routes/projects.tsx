import { createFileRoute } from "@tanstack/react-router";
import "../styles/projects.scss";
import TopBar from "../components/TopBar";
import Folder from "../components/Folder";
import ProjectTile from "../components/ProjectTile";
import $api from "../http/axios-client";

async function loadProjects() {
  return await $api.get("projects");
}

export const Route = createFileRoute("/")({
  loader: loadProjects,
  component: ProjectsComponent,
});

function ProjectsComponent() {
  const projects = Route.useLoaderData();
  console.log(projects);

  return (
    <div className="projects">
      <TopBar color="secondary" />
      <div className="projects-container">
        <Folder name="Awaiting your vote">
          <ProjectTile
            title="Bridge over the river Nile, Africa"
            description="Very interesting and not very long description of project. Maybe couple lines.Very interesting and not very long description of project. Maybe couple lines.Very interesting and not very long description of project. Maybe couple lines.Very interesting and not very long description of project. Maybe couple lines.Very interesting and not very long description of project. Maybe couple lines."
            dueDate="Tomorrow"
          />
          <ProjectTile
            title="Bridge over the river Nile, Africa"
            description="Very interesting and not very long description of project. Maybe couple lines."
            dueDate="Tomorrow"
          />
          <ProjectTile
            title="Bridge over the river Nile, Africa"
            description="Very interesting and not very long description of project. Maybe couple lines."
            dueDate="Tomorrow"
          />
        </Folder>
        <Folder name="Final votes pending">
          <ProjectTile
            title="Another example Bridge over the river Nile, Africa"
            description="Very interesting and not very long description of project. Maybe couple lines."
            dueDate="Tomorrow"
          />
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
