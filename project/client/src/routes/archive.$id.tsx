import { createFileRoute } from "@tanstack/react-router";
import "../styles/archive.id.scss";
import useAuthStore from "../store/authStore";
import URLEncryption from "../services/url-encryption-service";
import { Stack } from "@mui/material";
import StyledTooltip from "../components/StyledTooltip";
import { FiInfo } from "react-icons/fi";
import ResultBlock from "../components/ArchiveComponents/ResultBlock";
import UserVoteBlock from "../components/ArchiveComponents/UserVoteBlock";
import UserIcon from "../components/SVG/UserIcon";
import UserScoreBlock from "../components/ArchiveComponents/UserScoreBlock";
import { ReactNode, useEffect, useState } from "react";
import $api from "../http/axios-client";
import { ProjectFull, ProjectOption } from "../models/project";
import DateExtended from "../ModifiedClasses/DateExtended";
import { UserWeight } from "../models/user";
import WiltedFlowerIcon from "../components/SVG/WiltedFlowerIcon";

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
  const [topUsers, setTopUsers] = useState<
    (UserWeight & { icon: ReactNode })[]
  >([]);

  type ProjectOptionFull = ProjectOption & { score: number; vote: number };
  const [options, setOptions] = useState<ProjectOptionFull[]>([]);

  const fetchArchivedProject = async () => {
    if (!projectId) return;

    try {
      const res = (await $api.get(`/projects/${projectId}/archived`)).data;

      setProjectData(res.details);
      setParticipantsNumber(res.participantsNumber);

      setTopUsers(
        res.topUsers.map((u: UserWeight) => ({ icon: <UserIcon />, ...u }))
      );
      setOptions(res.options);
    } catch (e) {
      console.log(e);
    }
  };

  useEffect(() => {
    fetchArchivedProject();
  }, [projectId]);

  const pollStats = (
    <>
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
              {topUsers.map((u, i) => (
                <UserScoreBlock
                  key={u.id}
                  number={i + 1}
                  icon={u.icon}
                  name={u.name}
                  score={u.weight}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const cancelSign = (
    <div className="cancelled-line">
      <p>
        This project has been cancelled. Further details are not available at
        this time...
      </p>
      <WiltedFlowerIcon />
    </div>
  );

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
                {projectData?.status === "ended"
                  ? `${participantsNumber?.voted}/${participantsNumber?.total}`
                  : "N/A"}{" "}
              </p>
              <StyledTooltip title="Counts only those who cast a vote, not just joined.">
                <FiInfo />
              </StyledTooltip>
            </div>
          </div>
        </Stack>
        {projectData?.status === "ended" ? pollStats : cancelSign}
      </div>
    </div>
  );
}
