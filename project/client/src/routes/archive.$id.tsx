import { createFileRoute } from "@tanstack/react-router";
import "../styles/archive.id.scss";
import useAuthStore from "../store/authStore";
import URLEncryption from "../services/url-encryption-service";
import { Stack } from "@mui/material";
import StyledTooltip from "../components/StyledTooltip";
import { FiInfo } from "react-icons/fi";

export const Route = createFileRoute("/archive/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const selfEmail = useAuthStore((state) => state.user?.email) || "";
  const projectId = URLEncryption.decryptPart(Route.useParams().id, selfEmail);

  console.log(projectId);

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
            <p>17 May, 2024</p>
          </div>
          <div className="small-info sep-block">
            <h3>Closed On</h3>
            <p>25 May, 2024</p>
          </div>
          <div className="small-info sep-block">
            <h3>Total Participants</h3>
            <div>
              <p>16/18 </p>
              <StyledTooltip title="Counts only those who cast a vote, not just joined.">
                <FiInfo />
              </StyledTooltip>
            </div>
          </div>
        </Stack>
        <h2 className="poll-title">Poll results - project options:</h2>
      </div>
    </div>
  );
}
