import { createFileRoute } from "@tanstack/react-router";
import "../styles/projects.scss";
import TopBar from "../components/TopBar";
import Folder from "../components/Folder";
import { useEffect } from "react";
import useProjectsStore from "../store/projectsStore";
import { Project } from "../models/project";
import { GiCheckMark } from "react-icons/gi";

export const Route = createFileRoute("/")({
  component: ProjectsComponent,
});

function ProjectsComponent() {
  const projects = useProjectsStore((state) => state.projects);

  const search = useProjectsStore(
    (state) => state.resultSettings.searchCriteria
  );
  const setSearch = useProjectsStore((state) => state.setSearchCriteria);

  const fetchProjects = useProjectsStore((state) => state.fetchProjects);

  const notFound = (
    <div className="no-projects">
      No projects left here <GiCheckMark />
    </div>
  );

  useEffect(() => {
    fetchProjects();
  }, [search]);

  return (
    <div className="projects">
      <TopBar color="secondary" search={search} setSearch={setSearch} />
      <div className="projects-container">
        <Folder name="User strength assignment">
          {Project.getProjectsByStatus(projects, "Collecting weights") ??
            notFound}
        </Folder>
        <Folder name="Starting soon">
          {Project.getProjectsByStatus(projects, "Awaiting start") ?? notFound}
        </Folder>
        <Folder name="Awaiting your vote">
          {Project.getProjectsByStatus(projects, "Voting") ?? notFound}
        </Folder>
      </div>
    </div>
  );
}
