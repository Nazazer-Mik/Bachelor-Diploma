import { createFileRoute } from "@tanstack/react-router";
import "../styles/reporting.scss";
import TopBar from "../components/TopBar";
import { useState } from "react";
import {
  Checkbox,
  createTheme,
  FormControlLabel,
  MenuItem,
  Select,
  ThemeProvider,
} from "@mui/material";
import useSettingsStore from "../store/settingsStore";
import ReportProjectLine from "../components/ReportComponents/ReportProjectLine";
import ReportSelectedProjectLine from "../components/ReportComponents/ReportSelectedProjectLine";

export const Route = createFileRoute("/reporting")({
  component: RouteComponent,
});

function RouteComponent() {
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState<string>("shallow");
  const [reportFormat, setReportFormat] = useState<string>("pdf");
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);

  const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
  });

  const checkboxTheme = createTheme({
    palette: {
      primary: {
        main: "#49c6e5",
      },
    },
  });

  return (
    <div className="reporting-container">
      <ThemeProvider theme={theme}>
        <TopBar search={search} setSearch={setSearch} color="main" />
        <div className="reporting-content">
          <h1>Project Reports</h1>
          <div className="options-container">
            <div className="options-side">
              <h2>Report Configuration</h2>

              <div className="selects-container">
                <div className="select-container">
                  <label htmlFor="select-report-type">Report Type</label>
                  <Select
                    id="select-report-type"
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                    sx={{ width: "20vw" }}
                  >
                    <MenuItem value={"shallow"}>Summary Report</MenuItem>
                    <MenuItem value={"full"}>Full Report</MenuItem>
                  </Select>
                </div>

                <div className="select-container">
                  <label htmlFor="select-report-format">Report Format</label>
                  <Select
                    id="select-report-format"
                    value={reportFormat}
                    onChange={(e) => setReportFormat(e.target.value)}
                    sx={{ width: "20vw" }}
                  >
                    <MenuItem value={"pdf"}>PDF Document</MenuItem>
                    <MenuItem value={"excel"}>Excel Spreadsheet</MenuItem>
                  </Select>
                </div>
              </div>

              <div className="sections-container">
                <label>Report Sections</label>
                <ThemeProvider theme={checkboxTheme}>
                  <div className="checkbox-container">
                    <FormControlLabel
                      control={<Checkbox defaultChecked />}
                      label="Project Overview"
                    />
                    <FormControlLabel
                      control={<Checkbox defaultChecked />}
                      label="Project Options"
                    />
                    <FormControlLabel
                      control={<Checkbox defaultChecked />}
                      label="Participants"
                    />
                    <FormControlLabel
                      control={<Checkbox defaultChecked />}
                      label="Results"
                    />
                  </div>
                </ThemeProvider>
              </div>
            </div>
            <div className="chosen-side">
              <h2>Selected Projects</h2>
              {/* <p className="no-projects">No projects selected</p> */}
              <ReportSelectedProjectLine title="Lorem Ipsum AI Project" />
              <ReportSelectedProjectLine title="Lorem Ipsum ABC Project" />
              <p className="project-counter">{0} project(s) selected</p>
            </div>
          </div>

          <h2 className="completed">Completed Projects</h2>

          <div className="projects-container">
            <ReportProjectLine
              title="Lorem Ipsum AI Project"
              description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
              completedOn={new Date()}
              participants={14}
              status="ended"
            />

            <ReportProjectLine
              title="Lorem Ipsum AI Project"
              description="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
              completedOn={new Date()}
              participants={14}
              status="cancelled"
            />
          </div>
        </div>
      </ThemeProvider>
    </div>
  );
}
