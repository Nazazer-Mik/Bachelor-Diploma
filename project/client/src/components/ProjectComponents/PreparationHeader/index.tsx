import React from "react";
import "./styles.scss";
import { ProjectFull } from "../../../models/project";

export default function PreparationHeader({
  project,
}: {
  project: ProjectFull | undefined;
}) {
  return (
    <div className="preparation-header">
      <h1>
        <u>Finish setting up new project</u>
      </h1>
      <p>
        <b>Name: </b>
        {project?.name}
      </p>
      <p>
        <b>Description: </b>
        {project?.description}
      </p>
      <div className="date-panel">
        <div>
          <p>
            <b>Start Date: </b>
            {project?.startDate.buildStringDate()}
          </p>
        </div>
        <div>
          <p>
            <b>End Date: </b>
            {project?.endDate.buildStringDate()}
          </p>
        </div>
      </div>
    </div>
  );
}
