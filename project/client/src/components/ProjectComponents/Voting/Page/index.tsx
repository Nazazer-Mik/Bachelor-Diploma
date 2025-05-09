import { useEffect, useState } from "react";
import $api from "../../../../http/axios-client";
import { ProjectFullId, ProjectVote } from "../../../../models/project";
import "./styles.scss";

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

  console.log(votes);

  return <div>{project.description}</div>;
}
