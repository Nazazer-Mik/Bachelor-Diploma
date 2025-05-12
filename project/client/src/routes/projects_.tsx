import { createFileRoute } from "@tanstack/react-router";
import "../styles/projects.scss";
import TopBar from "../components/TopBar";
import Folder from "../components/Folder";
import { useEffect, useState } from "react";
import useProjectsStore from "../store/projectsStore";
import { Project, ProjectStatus } from "../models/project";
import { GiCheckMark } from "react-icons/gi";
import TableButton from "../components/TableButton";
import { FiPlus } from "react-icons/fi";
import $api from "../http/axios-client";
import AddProjectWindow, {
  ProjectFormInputs,
} from "../components/ProjectComponents/AddProjectWindow";
import useAuthStore from "../store/authStore";
import { useDebounce } from "@uidotdev/usehooks";
import RefreshButton from "../components/RefreshButton";

export const Route = createFileRoute("/")({
  component: ProjectsComponent,
});

function ProjectsComponent() {
  const projects = useProjectsStore((state) => state.projects);
  const selfEmail = useAuthStore((state) => state.user?.email) || "";

  const search = useProjectsStore(
    (state) => state.resultSettings.searchCriteria
  );
  const searchDebounced = useDebounce(search, 300);
  const setSearch = useProjectsStore((state) => state.setSearchCriteria);

  const fetchProjects = useProjectsStore((state) => state.fetchProjects);

  const notFound = (
    <div className="no-projects">
      No projects left here <GiCheckMark />
    </div>
  );

  // Folders collection
  type ProjectStatusPartial = Exclude<
    ProjectStatus,
    "preparation" | "ended" | "cancelled"
  >;

  const statuses: Record<ProjectStatusPartial, string> = {
    ongoing: "Your projects, not participating",
    upcoming: "Starting soon",
    assessment: "Mutual evaluation",
    reviewed: "Evaluation done, waiting for others",
    voting: "Voting for project options",
    voted: "Voted, waiting for others",
  };

  const generateStatusGroup = (status: ProjectStatus, title: string) => {
    const checkEmpty = (s: ProjectStatus) =>
      projects.filter((p) => p.status === s).length === 0;
    const checkCondition = (s: ProjectStatus) => status === s && !checkEmpty(s);

    return (
      (checkCondition("reviewed") ||
        checkCondition("voted") ||
        checkCondition("ongoing") ||
        (status !== "reviewed" &&
          status !== "voted" &&
          status !== "ongoing")) && (
        <Folder name={title} key={title}>
          {Project.getProjectsByStatus(projects, status, selfEmail) ?? notFound}
        </Folder>
      )
    );
  };

  // CREATE PROJECT MODAL WINDOW CONFIG
  const [open, setOpen] = useState(false);

  const createProject = async (data: ProjectFormInputs) => {
    await $api.post("/projects", {
      ...data,
    });

    await fetchProjects();
  };

  useEffect(() => {
    fetchProjects();
  }, [searchDebounced, selfEmail]);

  return (
    <div className="projects">
      <TopBar color="secondary" search={search} setSearch={setSearch} />
      <div className="projects-container">
        <div className="control-panel">
          <TableButton
            innerIcon={<FiPlus />}
            innerText="New Project"
            onClick={() => setOpen(true)}
          />
          <RefreshButton onRefresh={() => fetchProjects()} />
        </div>

        {projects.filter((p) => p.status === "preparation").length > 0 && (
          <div className="new-projects">
            <Folder name="Finish creation of the project">
              {Project.getProjectsByStatus(
                projects,
                "preparation",
                selfEmail
              ) ?? notFound}
            </Folder>
          </div>
        )}

        {Object.entries(statuses).map(([status, title]) =>
          generateStatusGroup(status as ProjectStatus, title)
        )}
      </div>

      <AddProjectWindow
        open={open}
        setOpen={setOpen}
        onSubmit={createProject}
      />
    </div>
  );
}
