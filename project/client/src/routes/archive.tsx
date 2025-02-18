import { createFileRoute } from "@tanstack/react-router";
import TopBar from "../components/TopBar";
import "../styles/archive.scss";
import ProjectTile from "../components/ProjectTile";
import SortBox from "../components/SortBox";

export const Route = createFileRoute("/archive")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="archive">
      <TopBar color="main" />
      <div className="archive-container">
        <div className="sort-bar">
          <SortBox
            name="Sort By"
            options={["Latest date", "Oldest date", "Title"]}
            property={"Latest date"}
            setProperty={() => {}}
          />
        </div>

        <div>
          <ProjectTile
            title="Bridge over the river Nile, Africa"
            description="Very interesting and not very long description of project. Maybe couple lines."
            dueDate="19.01.2005"
            color="dead"
          >
            <span className="decision">
              <hr />
              <strong>Final decision: </strong>
              {"We decided not to build a bridge."}
            </span>
          </ProjectTile>
          <ProjectTile
            title="Whatever just for example over the river Nile, Africa"
            description="Very interesting and not very long description of project. Maybe couple lines."
            dueDate="19.01.2005"
            color="dead"
          >
            <span className="decision">
              <hr />
              <strong>Final decision: </strong>
              {"We decided not to build a bridge."}
            </span>
          </ProjectTile>
          <ProjectTile
            title="Bridge over the river Nile, Africa"
            description="Very interesting and not very long description of project. Maybe couple lines."
            dueDate="19.01.2005"
            color="dead"
          >
            <span className="decision">
              <hr />
              <strong>Final decision: </strong>
              {"We decided not to build a bridge."}
            </span>
          </ProjectTile>
        </div>
      </div>
    </div>
  );
}
