import { FaCalendarAlt, FaCalendarCheck } from "react-icons/fa";
import { ProjectFullId } from "../../../../models/project";
import "./styles.scss";
import AssessmentUserCard from "../AssessmentUserCard";
import UserIcon from "../../../SVG/UserIcon";
import { motion } from "motion/react";

interface Props {
  project: ProjectFullId;
}

export default function AssessmentProjectPage({ project }: Props) {
  return (
    <div className="project-assessment-container">
      <div className="main-content">
        <h1>Voting Power Assignment</h1>
        <div className="card-container">
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
          <AssessmentUserCard
            name="Nazar Mikhailychenko"
            avatar={<UserIcon />}
          />
        </div>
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
        <div className="submit-section">
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Submit Weights
          </motion.button>
        </div>
      </div>
    </div>
  );
}
