import { FaCalendarAlt, FaCalendarCheck } from "react-icons/fa";
import { ProjectFullId } from "../../../../models/project";
import "./styles.scss";
import AssessmentUserCard from "../AssessmentUserCard";
import UserIcon from "../../../SVG/UserIcon";
import { motion } from "motion/react";
import { createTheme, TextField } from "@mui/material";
import { ThemeProvider } from "@emotion/react";
import { IoSearchOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
import $api from "../../../../http/axios-client";
import { UserWeight } from "../../../../models/user";
import { useDebounce } from "@uidotdev/usehooks";
import { usePopup } from "../../../../CustomHooks/ModalPopup";
import { useNavigate } from "@tanstack/react-router";
import useCancelProject from "../../../../CustomHooks/CancelProject";
import StyledTooltip from "../../../StyledTooltip";
import { TbCancel } from "react-icons/tb";

interface Props {
  project: ProjectFullId;
  disabled?: boolean;
}

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#fffbfa",
    },
  },
  components: {
    MuiInputLabel: {
      styleOverrides: {
        root: {
          paddingLeft: "25px",
          fontFamily: "Quicksand, sans-serif",
          fontSize: "1.2em",
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        input: {
          paddingLeft: "25px",
          fontFamily: "Quicksand, sans-serif",
          fontSize: "1.2em",
          fontWeight: 600,
          color: "#fffbfa",
        },
      },
    },
  },
});

export default function AssessmentProjectPage({
  project,
  disabled = false,
}: Props) {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);
  const [members, setMembers] = useState<UserWeight[]>([]);
  const { showPopup } = usePopup();
  const navigate = useNavigate({ from: "/projects/$id" });

  const fetchMembersWeights = async () => {
    if (!project.id) return;

    const res = await $api.get(`/projects/${project.id}/users-weights`, {
      params: {
        search: debouncedSearch,
      },
    });

    setMembers(res.data);
  };

  const submitWeights = async () => {
    try {
      await $api.post(`/projects/${project.id}/submit-weights`);
      showPopup("Power assignment completed successfully!", "success", "dark");
      navigate({ to: "/projects" });
    } catch (e) {
      console.log(e);
      showPopup("Unexpected error happened.", "error");
    }
  };

  const { onCancel, cancelWindow } = useCancelProject(project.id);

  useEffect(() => {
    fetchMembersWeights();
  }, [debouncedSearch]);

  return (
    <div className="project-assessment-container">
      <div className="main-content">
        <h1>Voting Power Assignment</h1>
        <ThemeProvider theme={theme}>
          <div className="search-wrapper">
            <TextField
              id="standard-basic"
              type="search"
              label={
                <div className="search-label">
                  <IoSearchOutline />
                  <div>Search...</div>
                </div>
              }
              variant="standard"
              fullWidth={true}
              value={search}
              onChange={(e) => setSearch(e.currentTarget.value)}
              disabled={disabled}
            />
          </div>
        </ThemeProvider>
        <div className={`card-container ${disabled ? "inactive" : ""}`}>
          {members.map((u) => (
            <AssessmentUserCard
              key={u.id}
              id={u.id}
              name={u.name}
              avatar={<UserIcon />}
              defaultWeight={u.weight}
              projectId={Number(project.id)}
              disabled={disabled}
            />
          ))}
        </div>
      </div>
      <div className="project-details">
        {project.owner && (
          <StyledTooltip title="Cancel project">
            <button onClick={onCancel} className="cancel-button">
              <TbCancel />
            </button>
          </StyledTooltip>
        )}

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
            whileHover={{ scale: disabled ? 1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={submitWeights}
            disabled={disabled}
          >
            Submit Weights
          </motion.button>
          {disabled && (
            <div className="submitted-sign">
              You have already submitted this form.
            </div>
          )}
        </div>
      </div>
      {cancelWindow}
    </div>
  );
}
