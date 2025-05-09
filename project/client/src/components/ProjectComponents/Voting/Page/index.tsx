import { useEffect, useState } from "react";
import $api from "../../../../http/axios-client";
import { ProjectFullId, ProjectVote } from "../../../../models/project";
import "./styles.scss";
import VotePage from "../../../SVG/VotePage";
import { FaCalendarAlt, FaCalendarCheck } from "react-icons/fa";

interface Props {
  project: ProjectFullId;
}

export default function VotingProjectPage({ project }: Props) {
  const [votes, setVotes] = useState<ProjectVote[]>();

  const fetchVotes = async () => {
    const votes = await $api.get(`/projects/${project.id}/votes`);
    setVotes(votes.data);
  };

  useEffect(() => {
    fetchVotes();
  }, []);

  return (
    <div className="project-voting-container">
      <div className="project-description">
        <div className="title">
          <h1>Final stage: &nbsp; vote for project options</h1>
          <VotePage />
        </div>

        <div className="details">
          <div>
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
              <FaCalendarCheck />
              <p>
                <b>End Date: </b>
              </p>
              <p> {project?.endDate.buildStringDate()}</p>
            </div>
          </div>
        </div>

        <div className="content-container">
          <div className="voting-container"></div>
          <div className="chart-container"></div>
        </div>
      </div>
    </div>
  );
}
