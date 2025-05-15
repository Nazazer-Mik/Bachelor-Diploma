import { createFileRoute, Link } from "@tanstack/react-router";
import TopBar from "../components/TopBar";
import "../styles/archive.scss";
import ProjectTile from "../components/ProjectTile";
import SortBox from "../components/SortBox";
import { useEffect } from "react";
import useProjectsStore from "../store/projectsStore";
import { GiCheckMark } from "react-icons/gi";
import PagePanel from "../components/PagePanel";
import { useDebounce } from "@uidotdev/usehooks";
import URLEncryption from "../services/url-encryption-service";
import useAuthStore from "../store/authStore";

export const Route = createFileRoute("/archive_")({
  component: RouteComponent,
});

function RouteComponent() {
  const projects = useProjectsStore((state) => state.projects);
  const selfEmail = useAuthStore((state) => state.user?.email) || "";

  const settings = useProjectsStore((state) => state.resultSettings);
  const searchDebounced = useDebounce(settings.searchCriteria, 300);
  const setSearch = useProjectsStore((state) => state.setSearchCriteria);
  const setSort = useProjectsStore((state) => state.setSort);
  const setPageSize = useProjectsStore((state) => state.setPageSize);
  const setPageNumber = useProjectsStore((state) => state.setPageNumber);

  const fetchProjects = useProjectsStore((state) => state.fetchProjects);

  const notFound = (
    <div className="no-projects">
      No projects left here <GiCheckMark />
    </div>
  );

  useEffect(() => {
    fetchProjects(true);
  }, [settings.pageNumber, settings.pageSize, searchDebounced, settings.sort]);

  return (
    <div className="archive">
      <TopBar
        color="main"
        search={settings.searchCriteria}
        setSearch={setSearch}
      />
      <div className="archive-container">
        <div className="sort-bar">
          <SortBox
            name="Sort By"
            options={["Title", "Newest date", "Oldest date"]}
            property={settings.sort}
            setProperty={setSort}
          />
          <SortBox
            name="Projects per page"
            options={["10", "20", "30", "50"]}
            property={String(settings.pageSize)}
            setProperty={setPageSize}
          />
        </div>

        <div>
          {projects.length
            ? projects.map((p) => (
                <Link
                  to={
                    `/archive/` +
                    URLEncryption.encryptPart(String(p.id), selfEmail)
                  }
                >
                  <ProjectTile
                    id={p.id}
                    title={p.name}
                    description={p.description}
                    dueDate={p.getConciseDate()}
                    color="dead"
                    key={p.id}
                  >
                    <div className={`status-label ${p.status}`}>
                      {p.status.toUpperCase()}
                    </div>
                    <span className="decision">
                      <hr />
                      <strong>Final decision: </strong>
                      {p.finalOption}
                    </span>
                  </ProjectTile>
                </Link>
              ))
            : notFound}
          <PagePanel
            currentPage={settings.pageNumber}
            totalPages={settings.totalPages || 1}
            setPage={setPageNumber}
          />
        </div>
      </div>
    </div>
  );
}
