import { createFileRoute } from "@tanstack/react-router";
import "../styles/archive.id.scss";
import useAuthStore from "../store/authStore";
import URLEncryption from "../services/url-encryption-service";
import { Divider, Stack } from "@mui/material";
import StyledTooltip from "../components/StyledTooltip";
import { FiInfo } from "react-icons/fi";
import ResultBlock from "../components/ArchiveComponents/ResultBlock";
import UserVoteBlock from "../components/ArchiveComponents/UserVoteBlock";
import UserIcon from "../components/SVG/UserIcon";
import UserScoreBlock from "../components/ArchiveComponents/UserScoreBlock";
import { useEffect, useState } from "react";
import $api from "../http/axios-client";
import { ProjectFull } from "../models/project";
import DateExtended from "../ModifiedClasses/DateExtended";

export const Route = createFileRoute("/archive/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const selfEmail = useAuthStore((state) => state.user?.email) || "";
  const projectId = URLEncryption.decryptPart(Route.useParams().id, selfEmail);

  // Storing all the fetched data
  const [projectData, setProjectData] = useState<ProjectFull | null>(null);

  type ParticipantsNumber = {
    voted: number;
    total: number;
  };
  const [participantsNumber, setParticipantsNumber] =
    useState<ParticipantsNumber | null>(null);

  const fetchArchivedProject = async () => {
    if (!projectId) return;

    try {
      const result = await $api.get(`/projects/${projectId}/archived`);

      setProjectData(result.data.details);
      setParticipantsNumber(result.data.participantsNumber);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    fetchArchivedProject();
  }, [projectId]);

  const options = [
    {
      title: "Option 1",
      description: "Description of option 1...",
      score: 65,
      vote: 33,
    },
    {
      title: "Option 2",
      description: "Description of option 2...",
      score: 22,
      vote: 40,
    },
    {
      title: "Option 3 very long title of project",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using",
      score: 5,
      vote: 82,
    },
    {
      title: "Option 4",
      description: "Description of option 4...",
      score: 4,
      vote: 12,
    },
    {
      title: "Option 5",
      description: "Description of option 5...",
      score: 4,
      vote: 10,
    },
  ];

  const top3 = [
    { icon: <UserIcon />, name: "John Smith", score: 85 },
    { icon: <UserIcon />, name: "Florence White", score: 72 },
    { icon: <UserIcon />, name: "Jacob Green", score: 67 },
  ];

  return (
    <div className="archive-project-container">
      <h1>Voting Results &nbsp;🎉</h1>
      <h2>
        Project name: <u>{projectData?.name}</u>
      </h2>
      <div className="blocks-container">
        <div className="description sep-block">
          <h3>Project description:</h3>
          <p>{projectData?.description}</p>
        </div>
        <Stack
          direction={"row"}
          className="info-line"
          sx={{
            justifyContent: "space-between",
            alignItems: "stretch",
            gap: "7vw",
          }}
        >
          <div className="small-info sep-block">
            <h3>Voting Opened</h3>
            <p>
              {projectData
                ? new DateExtended(projectData?.startDate).buildFullDate()
                : "Loading..."}
            </p>
          </div>
          <div className="small-info sep-block">
            <h3>Closed On</h3>
            <p>
              {projectData
                ? new DateExtended(projectData?.endDate).buildFullDate()
                : "Loading..."}
            </p>
          </div>
          <div className="small-info sep-block">
            <h3>Total Participants</h3>
            <div>
              <p>
                {`${participantsNumber?.voted}/${participantsNumber?.total}`}{" "}
              </p>
              <StyledTooltip title="Counts only those who cast a vote, not just joined.">
                <FiInfo />
              </StyledTooltip>
            </div>
          </div>
        </Stack>
        <h2 className="poll-title">Poll results - project options:</h2>
        {options
          .sort((a, b) => -a.score + b.score)
          .map((o, i) => (
            <ResultBlock
              title={o.title}
              description={o.description}
              score={o.score}
              number={i + 1}
              key={o.title}
            />
          ))}
        <div className="other-stats-container">
          <h2 className="poll-title">Supplementary Data</h2>
          <div className="other-stats">
            <div className="you-voted">
              <h4>Your Take on the Poll:</h4>
              <div className="items-container">
                {options
                  .sort((a, b) => b.score - a.score)
                  .map((o) => (
                    <UserVoteBlock title={o.title} vote={o.vote} />
                  ))}
              </div>
            </div>
            <div className="divider" />
            <div className="top-voters">
              <h4>Most Influential Voters:</h4>
              <div className="items-container">
                {top3
                  .sort((a, b) => b.score - a.score)
                  .map((u, i) => (
                    <UserScoreBlock
                      number={i + 1}
                      icon={u.icon}
                      name={u.name}
                      score={u.score}
                    />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
