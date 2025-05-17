import { createFileRoute } from "@tanstack/react-router";
import "../styles/reporting.scss";
import TopBar from "../components/TopBar";
import { useState } from "react";
import {
  createTheme,
  FormControlLabel,
  MenuItem,
  Select,
  ThemeProvider,
} from "@mui/material";
import useSettingsStore from "../store/settingsStore";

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
            </div>
            <div className="chosen-side">
              <h2>Selected Projects</h2>
            </div>
          </div>
        </div>
      </ThemeProvider>
    </div>
  );
}
