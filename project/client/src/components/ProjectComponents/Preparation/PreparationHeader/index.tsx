import "./styles.scss";
import { ProjectFull, ProjectFullId } from "../../../../models/project";
import { FaCalendarAlt, FaCalendarCheck, FaChevronLeft } from "react-icons/fa";
import { useNavigate } from "@tanstack/react-router";
import { GoLaw } from "react-icons/go";
import { MdDeleteForever } from "react-icons/md";
import StyledTooltip from "../../../StyledTooltip";
import $api from "../../../../http/axios-client";
import { usePopup } from "../../../../CustomHooks/ModalPopup";

export default function PreparationHeader({
  project,
}: {
  project: ProjectFullId | undefined;
}) {
  const navigate = useNavigate();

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
            {project?.startDate.buildStringDate()}
          </p>
        </div>
        <div className="date-row">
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
