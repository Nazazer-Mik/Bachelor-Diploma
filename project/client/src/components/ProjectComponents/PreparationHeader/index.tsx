import React from "react";
import "./styles.scss";
import { ProjectFull } from "../../../models/project";
import { FaCalendarAlt, FaCalendarCheck, FaChevronLeft } from "react-icons/fa";
import { useNavigate } from "@tanstack/react-router";
import { GoLaw } from "react-icons/go";

export default function PreparationHeader({
  project,
}: {
  project: ProjectFull | undefined;
}) {
  const navigate = useNavigate({ from: "/projects/incomplete/$id" });

  return (
    <div className="preparation-header">
      <div className="page-title">
        <FaChevronLeft onClick={() => navigate({ to: "/projects" })} />
        <h1>Finish setting up new project</h1>
        <GoLaw />
      </div>

      <div className="content-wrapper">
        <div>
          <div>
            <p>
              <b>Name: </b>
              {project?.name}
            </p>
          </div>
          <div>
            <p>
              <b>Description: </b>
              {project?.description}
            </p>
          </div>
        </div>

        <div className="date-row">
          <p>
            <FaCalendarAlt />
            <b>Start Date: </b>
            <div>{project?.startDate.buildStringDate()}</div>
          </p>
        </div>
        <div className="date-row">
          <p>
            <FaCalendarCheck />
            <b>End Date: </b>
            <div>{project?.endDate.buildStringDate()}</div>
          </p>
        </div>
      </div>
    </div>
  );
}
