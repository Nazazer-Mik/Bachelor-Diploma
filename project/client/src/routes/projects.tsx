import { createFileRoute } from "@tanstack/react-router";
import "../styles/projects.scss";
import TopBar from "../components/TopBar";
import Folder from "../components/Folder";
import ProjectTile from "../components/ProjectTile";
import $api from "../http/axios-client";
import { useEffect } from "react";
import useProjectsStore from "../store/projectsStore";

export const Route = createFileRoute("/")({
  component: ProjectsComponent,
});

function ProjectsComponent() {
  const projects = useProjectsStore((state) => state.projects);

  const search = useProjectsStore((state) => state.searchCriteria);
  const setSearch = useProjectsStore((state) => state.setSearchCriteria);

  const fetchProjects = useProjectsStore((state) => state.fetchProjects);

  useEffect(() => {
    fetchProjects();
  }, [search]);

  return (
    <div className="projects">
      <TopBar color="secondary" search={search} setSearch={setSearch} />
      <div className="projects-container">
        <Folder name="Awaiting your vote">
          {projects.map((p) => (
            <ProjectTile
              id={p.id}
              title={p.name}
              description={p.description}
              dueDate={p.getConciseDate()}
            />
          ))}
        </Folder>
        <Folder name="Final votes pending"></Folder>
      </div>
    </div>
  );
}
