import { FaCalendarAlt, FaCalendarCheck } from "react-icons/fa";
import { ProjectFullId } from "../../../../models/project";
import "./styles.scss";

interface Props {
  project: ProjectFullId;
}

export default function AssessmentProjectPage({ project }: Props) {
  return (
    <div className="project-assessment-container">
      <div className="main-content">
        <h1>Voting Power Assignment</h1>
      </div>
      <div className="project-details">
        <h3>Project details</h3>
        <p>
          <b>Name: </b>
          {project.name}
        </p>
        <p>
          <b>Description: </b>
          <br />
          {project.description}
        </p>
        <div className="date-row">
          <FaCalendarAlt />
          <p>Start Date: </p>
          <p>{project?.startDate.buildStringDate()}</p>
        </div>
        <div className="date-row">
          <FaCalendarCheck />
          <p>End Date: </p>
          <p> {project?.endDate.buildStringDate()}</p>
        </div>
      </div>
    </div>
  );
}
