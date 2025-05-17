import { createFileRoute } from "@tanstack/react-router";
import "../styles/reporting.scss";
import TopBar from "../components/TopBar";
import { useState } from "react";
import { MenuItem, Select } from "@mui/material";

export const Route = createFileRoute("/reporting")({
  component: RouteComponent,
});

function RouteComponent() {
  type ReportType = "shallow" | "full";
  const [search, setSearch] = useState("");
  const [reportType, setReportType] = useState<ReportType>("shallow");

  return (
    <div className="reporting-container">
      <TopBar search={search} setSearch={setSearch} color="main" />
      <div className="reporting-content">
        <h1>Project Reports</h1>
        <div className="options-container">
          <div className="options-side">
            <h2>Report Configuration</h2>

            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={reportType}
              label="Report Type"
              onChange={setReportType}
            >
              <MenuItem value={"shallow"}>Summary Report</MenuItem>
              <MenuItem value={"full"}>Full Report</MenuItem>
            </Select>
          </div>
          <div className="chosen-side"></div>
        </div>
      </div>
    </div>
  );
}
