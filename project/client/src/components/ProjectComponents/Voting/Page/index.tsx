import { useEffect, useState } from "react";
import $api from "../../../../http/axios-client";
import { ProjectFullId, ProjectVote } from "../../../../models/project";
import "./styles.scss";
import VotePage from "../../../SVG/VotePage";
import { FaCalendarCheck } from "react-icons/fa";
import VotingBlock from "../VotingBlock";
import { createTheme, ThemeProvider } from "@mui/material";
import useSettingsStore from "../../../../store/settingsStore";
import VotesPieChart from "../VotesPieChart";
import { motion } from "motion/react";
import { ModalWindow } from "../../../ModalWindow";
import { usePopup } from "../../../../CustomHooks/ModalPopup";
import { useNavigate } from "@tanstack/react-router";
import useCancelProject from "../../../../CustomHooks/CancelProject";
import StyledTooltip from "../../../StyledTooltip";
import { TbCancel } from "react-icons/tb";

interface Props {
  project: ProjectFullId;
  disabled?: boolean;
}

export default function VotingProjectPage({
  project,
  disabled = false,
}: Props) {
  const [votes, setVotes] = useState<ProjectVote[]>();
  const [confirmWindowOpen, setConfirmWindowOpen] = useState(false);
  const { showPopup } = usePopup();
  const navigate = useNavigate({ from: "/projects/$id" });

  const fetchVotes = async () => {
    const votes = await $api.get(`/projects/${project.id}/votes`);
    setVotes(votes.data);
  };

  const darkMode = useSettingsStore((state) => state.darkModeEnabled);
  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
  });

  const submitVotes = async () => {
    try {
      await $api.post(`/projects/${project.id}/votes`);

      setConfirmWindowOpen(false);
      navigate({ to: "/projects" });
      showPopup("Votes submitted successfully!", "success", "dark");
    } catch (e) {
      console.log(e);
      showPopup("Unexpected server error!", "error", "dark");
    }
  };

  const { onCancel, cancelWindow } = useCancelProject(project.id);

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
            {project.owner && (
              <StyledTooltip title="Cancel project">
                <button onClick={onCancel} className="cancel-button">
                  <TbCancel />
                </button>
              </StyledTooltip>
            )}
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
      </div>

      <ThemeProvider theme={theme}>
        <div className="content-container">
          <div className="voting-container">
            <h3>Please vote for each option below on a scale from 0 to 100:</h3>
            {votes?.map((v) => (
              <VotingBlock
                projectId={project.id}
                data={v}
                key={v.id}
                onUpdate={fetchVotes}
                disabled={disabled}
              />
            ))}
          </div>
          <div className="chart-container">
            <VotesPieChart votes={votes} />
          </div>
        </div>
      </ThemeProvider>

      <div className="submit-footer">
        <motion.button
          type="button"
          whileHover={{ scale: disabled ? 1 : 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setConfirmWindowOpen(true)}
          disabled={disabled}
        >
          Submit Votes
        </motion.button>
        {disabled && (
          <div className="submitted-sign">
            You have already submitted this form.
          </div>
        )}
      </div>

      <ModalWindow
        title="Are you sure you want to submit your vote?"
        type="confirm"
        open={confirmWindowOpen}
        onClose={() => setConfirmWindowOpen(false)}
        onSubmit={submitVotes}
      />
      {cancelWindow}
    </div>
  );
}
