import { FaCalendarAlt, FaCalendarCheck, FaChevronLeft } from "react-icons/fa";
import { ProjectFullId } from "../../../../models/project";
import "./styles.scss";
import { Link } from "@tanstack/react-router";
import { FcClock } from "react-icons/fc";
import { TbCancel } from "react-icons/tb";
import StyledTooltip from "../../../StyledTooltip";
import useCancelProject from "../../../../CustomHooks/CancelProject";

interface Props {
  project: ProjectFullId;
}

export default function UpcomingProjectPage({ project }: Props) {
  const daysLeft = Math.ceil(
    (project.startDate.getTime() - Date.now()) / 1000 / 60 / 60 / 24
  );

  const { onCancel, cancelWindow } = useCancelProject(project.id, "/projects");

  return (
    <div className="project-upcoming-container">
      <div className="description-container">
        <div className="top">
          <Link to={"/projects"}>
            <FaChevronLeft />
          </Link>
          <h3>Project Description</h3>
          <StyledTooltip title="Cancel project">
            <button onClick={onCancel}>
              <TbCancel />
            </button>
          </StyledTooltip>
        </div>
        <div className="middle">
          <p>
            <b>Name: </b>
            {project.name}
          </p>
          <p>
            <b>Description: </b>
            <br />
            {project.description}
          </p>
          <div>
            <div className="date-row">
              <FaCalendarAlt />
              <p>
                <b>Start Date: </b>
              </p>
              <p>{project?.startDate.buildStringDate()}</p>
            </div>
            <div className="date-row">
              <FaCalendarCheck />
              <p>
                <b>End Date: </b>
              </p>
              <p> {project?.endDate.buildStringDate()}</p>
            </div>
          </div>
        </div>
        <div className="bottom">
          <p>This project starts in {daysLeft} days.</p> <FcClock />
        </div>
      </div>
      {cancelWindow}
    </div>
  );
}
