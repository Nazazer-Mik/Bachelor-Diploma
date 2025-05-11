import { useEffect, useState } from "react";
import $api from "../../../../http/axios-client";
import { ProjectFullId, ProjectVote } from "../../../../models/project";
import "./styles.scss";
import VotePage from "../../../SVG/VotePage";
import { FaCalendarCheck } from "react-icons/fa";
import VotingBlock from "../VotingBlock";
import { pieArcLabelClasses, PieChart } from "@mui/x-charts/PieChart";
import { createTheme, ThemeProvider } from "@mui/material";
import useSettingsStore from "../../../../store/settingsStore";
import { legendClasses } from "@mui/x-charts";

interface Props {
  project: ProjectFullId;
}

export default function VotingProjectPage({ project }: Props) {
  const [votes, setVotes] = useState<ProjectVote[]>();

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
  const valueFormatter = (item: { value: number }) => `${item.value}%`;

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
      </div>

      <ThemeProvider theme={theme}>
        <div className="content-container">
          <div className="voting-container">
            {votes?.map((v) => <VotingBlock data={v} key={v.id} />)}
          </div>
          <div className="chart-container">
            <PieChart
              series={[
                {
                  data:
                    votes?.map((v) => ({
                      id: v.id,
                      value: v.score,
                      label: v.title,
                    })) || [],
                  innerRadius: 25,
                  outerRadius: 150,
                  cornerRadius: 6,
                  paddingAngle: 3,
                  arcLabel: valueFormatter,
                  arcLabelMinAngle: 30,
                  valueFormatter,
                  highlighted: { outerRadius: 165, innerRadius: 40 },
                  highlightScope: { highlight: "item" },
                },
              ]}
              sx={{
                [`& .${pieArcLabelClasses.root}`]: {
                  fill: "#fffbfa",
                  fontWeight: "bold",
                  fontFamily: "Cal Sans, sans-serif",
                  fontSize: "1.1em",
                  letterSpacing: "1px",
                  textShadow: "0 0 5px rgba(0, 0, 0, 0.5)",
                },
                "& path": {
                  stroke: "transparent",
                  strokeWidth: 0,
                  filter: "drop-shadow(0px 0px 5px rgba(0, 0, 0, 0.3))",
                },
                [`& .${legendClasses.root}`]: {
                  fontFamily: "Inter, sans-serif",
                  color: "#fffbfa",
                  fontSize: "1.1em",
                  fontWeight: 600,
                  textShadow: "0 0 5px rgba(0, 0, 0, 0.25)",
                },
                [`& .${legendClasses.mark}`]: {
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  marginRight: "10px",
                },
              }}
            />
          </div>
        </div>
      </ThemeProvider>
    </div>
  );
}
