import { createFileRoute } from "@tanstack/react-router";
import TopBar from "../components/TopBar";
import "../styles/archive.scss";
import ProjectTile from "../components/ProjectTile";
import SortBox from "../components/SortBox";
import { useEffect } from "react";
import useProjectsStore from "../store/projectsStore";
import { GiCheckMark } from "react-icons/gi";

export const Route = createFileRoute("/archive")({
  component: RouteComponent,
});

function RouteComponent() {
  const projects = useProjectsStore((state) => state.projects);

  const search = useProjectsStore((state) => state.searchCriteria);
  const setSearch = useProjectsStore((state) => state.setSearchCriteria);

  const sort = useProjectsStore((state) => state.sort);
  const setSort = useProjectsStore((state) => state.setSort);

  const fetchProjects = useProjectsStore((state) => state.fetchProjects);

  const notFound = (
    <div className="no-projects">
      No projects left here <GiCheckMark />
    </div>
  );

  useEffect(() => {
    fetchProjects(true);
  }, [search, sort]);

  return (
    <div className="archive">
      <TopBar color="main" search={search} setSearch={setSearch} />
      <div className="archive-container">
        <div className="sort-bar">
          <SortBox
            name="Sort By"
            options={["Title", "Newest date", "Oldest date"]}
            property={sort}
            setProperty={setSort}
          />
        </div>

        <div>
          {projects.map((p) => (
            <ProjectTile
              id={p.id}
              title={p.name}
              description={p.description}
              dueDate={p.getConciseDate()}
              color="dead"
            >
              <span className="decision">
                <hr />
                <strong>Final decision: </strong>
                {"Final decision - option to be fetched or None if cancelled."}
              </span>
            </ProjectTile>
          )) ?? notFound}
        </div>
      </div>
    </div>
  );
}
