import { createFileRoute } from "@tanstack/react-router";
import "../styles/archive.id.scss";
import useAuthStore from "../store/authStore";
import URLEncryption from "../services/url-encryption-service";
import { Stack } from "@mui/material";
import StyledTooltip from "../components/StyledTooltip";
import { FiInfo } from "react-icons/fi";
import ResultBlock from "../components/ArchiveComponents/ResultBlock";

export const Route = createFileRoute("/archive/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const selfEmail = useAuthStore((state) => state.user?.email) || "";
  const projectId = URLEncryption.decryptPart(Route.useParams().id, selfEmail);

  const options = [
    { title: "Option 1", description: "Description of option 1...", score: 65 },
    { title: "Option 2", description: "Description of option 2...", score: 22 },
    {
      title: "Option 3",
      description:
        "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using",
      score: 5,
    },
    { title: "Option 4", description: "Description of option 4...", score: 4 },
    { title: "Option 5", description: "Description of option 5...", score: 4 },
  ];

  return (
    <div className="archive-project-container">
      <h1>Voting Results &nbsp;🎉</h1>
      <h2>
        Project name: <u>{"Lorem Ipsum Project"}</u>
      </h2>
      <div className="blocks-container">
        <div className="description sep-block">
          <h3>Project description:</h3>
          <p>{`Lorem Ipsum is simply dummy text of the printing and typesetting industry.
           Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, 
           when an unknown printer took a galley of type and scrambled it to make a type
            specimen book. It has survived not only five centuries, but also the leap
             into electronic typesetting, remaining essentially unchanged.`}</p>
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
            <p>{"17 May, 2024"}</p>
          </div>
          <div className="small-info sep-block">
            <h3>Closed On</h3>
            <p>{"25 May, 2024"}</p>
          </div>
          <div className="small-info sep-block">
            <h3>Total Participants</h3>
            <div>
              <p>{"16/18"} </p>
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
      </div>
    </div>
  );
}
