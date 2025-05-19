import { createFileRoute } from "@tanstack/react-router";
import "../styles/reporting.scss";
import TopBar from "../components/TopBar";
import { useEffect, useState } from "react";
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
import $api from "../http/axios-client";
import { IProject } from "../models/project";
import PlaceholderWrapper from "../components/PlaceholderWrapper";
import { useDebounce } from "@uidotdev/usehooks";
import TableButton from "../components/TableButton";
import { FiDownload } from "react-icons/fi";
import { usePopup } from "../CustomHooks/ModalPopup";
import { useForm } from "react-hook-form";
import DownloadService from "../services/download-service";

export const Route = createFileRoute("/reporting")({
  component: RouteComponent,
});

function RouteComponent() {
  const [search, setSearch] = useState("");
  const searchDebounced = useDebounce(search, 300);
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);
  const { showPopup } = usePopup();

  interface ReportingProject
    extends Omit<IProject, "status" | "deadline_date"> {
    deadline_date: Date;
    participants: number;
  }

  const [projects, setProjects] = useState<ReportingProject[]>([]);
  const [selectedProjects, setSelectedProjects] = useState<number[]>([]);

  const toggleProjectSelection = (id: number) => {
    if (selectedProjects.includes(id)) {
      setSelectedProjects(selectedProjects.filter((s) => s !== id));
    } else {
      setSelectedProjects([...selectedProjects, id]);
    }
  };

  const generateSelectedProjects = () => {
    return selectedProjects.map((id) => {
      const title = projects.filter((p) => p.id === id)[0].name;
      return (
        <ReportSelectedProjectLine
          key={id}
          title={title}
          onClick={() => toggleProjectSelection(id)}
        />
      );
    });
  };

  const fetchProjects = async (searchStr: string) => {
    const projectsFetched = (
      await $api.get("/projects/reporting", { params: { search: searchStr } })
    ).data;
    setProjects(projectsFetched);
  };

  type ReportFormOptions = {
    reportType: "full" | "partial";
    reportFormat: "pdf" | "excel";
    overview: boolean;
    participants: boolean;
    options: boolean;
    results: boolean;
  };

  const { register, handleSubmit, reset } = useForm<ReportFormOptions>();

  useEffect(() => {
    fetchProjects(searchDebounced);
  }, [searchDebounced]);

  const generateReport = async (options: ReportFormOptions) => {
    if (selectedProjects.length) {
      for (const id of selectedProjects) {
        const res = await $api.get("/projects/reporting/generate", {
          params: {
            id: Number(id),
            ...options,
          },

          responseType: "blob",
        });

        await DownloadService.downloadFile(res.data);
      }
    } else {
      showPopup("Please select projects first.", "error", "dark");
    }
  };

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

  const checkboxProjectTheme = createTheme({
    palette: {
      primary: {
        main: "#2d3142",
      },
    },
  });

  return (
    <div className="reporting-container">
      <ThemeProvider theme={theme}>
        <TopBar search={search} setSearch={setSearch} color="main" />
        <div className="reporting-content">
          <div className="header-container">
            <h1>Project Reports </h1>
            <TableButton
              innerText="Generate Report"
              svgPosition="left"
              innerIcon={<FiDownload />}
              onClick={handleSubmit(generateReport)}
            />
          </div>

          <div className="options-container">
            <div className="options-side">
              <h2>Report Configuration</h2>

              <div className="selects-container">
                <div className="select-container">
                  <label htmlFor="select-report-type">Report Type</label>
                  <Select
                    id="select-report-type"
                    sx={{ width: "20vw" }}
                    {...register("reportType")}
                    defaultValue={"shallow"}
                  >
                    <MenuItem value={"shallow"}>Summary Report</MenuItem>
                    <MenuItem value={"full"}>Full Report</MenuItem>
                  </Select>
                </div>

                <div className="select-container">
                  <label htmlFor="select-report-format">Report Format</label>
                  <Select
                    id="select-report-format"
                    sx={{ width: "20vw" }}
                    {...register("reportFormat")}
                    defaultValue={"pdf"}
                  >
                    <MenuItem value={"pdf"}>PDF Document</MenuItem>
                    <MenuItem value={"excel"} disabled>
                      Excel Spreadsheet
                    </MenuItem>
                  </Select>
                </div>
              </div>

              <div className="sections-container">
                <label>Report Sections</label>
                <ThemeProvider theme={checkboxTheme}>
                  <div className="checkbox-container">
                    <FormControlLabel
                      control={
                        <Checkbox defaultChecked {...register("overview")} />
                      }
                      label="Project Overview"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox defaultChecked {...register("options")} />
                      }
                      label="Project Options"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox
                          defaultChecked
                          {...register("participants")}
                        />
                      }
                      label="Participants"
                    />
                    <FormControlLabel
                      control={
                        <Checkbox defaultChecked {...register("results")} />
                      }
                      label="Results"
                    />
                  </div>
                </ThemeProvider>
              </div>
            </div>
            <div className="chosen-side">
              <h2>Selected Projects</h2>
              {selectedProjects.length ? (
                generateSelectedProjects()
              ) : (
                <p className="no-projects">No projects selected</p>
              )}
              <p className="project-counter">
                {selectedProjects.length} project(s) selected
              </p>
            </div>
          </div>

          <h2 className="completed">Completed Projects</h2>

          <ThemeProvider theme={checkboxProjectTheme}>
            <div className="projects-container">
              <PlaceholderWrapper
                itemName="completed projects"
                contentArray={projects}
              >
                {projects.map((p) => (
                  <ReportProjectLine
                    key={p.id}
                    title={p.name}
                    description={p.description}
                    completedOn={p.deadline_date}
                    participants={p.participants}
                    checked={selectedProjects.includes(p.id)}
                    onClick={() => toggleProjectSelection(p.id)}
                  />
                ))}
              </PlaceholderWrapper>
            </div>
          </ThemeProvider>
        </div>
      </ThemeProvider>
    </div>
  );
}
