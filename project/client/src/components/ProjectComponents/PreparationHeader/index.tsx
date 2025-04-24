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
      <FaChevronLeft onClick={() => navigate({ to: "/projects" })} />
      <h1>
        <u>
          Finish setting up new project <GoLaw />{" "}
        </u>
      </h1>
      <div className="text-wrapper">
        <p>
          <b>Name: </b>
          {project?.name}
        </p>
        <p>
          <b>Description: </b>
          {project?.description}
        </p>
      </div>
      <div className="date-panel">
        <div>
          <p>
            <FaCalendarAlt />
            <b>Start Date: </b>
            {project?.startDate.buildStringDate()}
          </p>
        </div>
        <div>
          <p>
            <FaCalendarCheck />
            <b>End Date: </b>
            {project?.endDate.buildStringDate()}
          </p>
        </div>
      </div>
    </div>
  );
}
