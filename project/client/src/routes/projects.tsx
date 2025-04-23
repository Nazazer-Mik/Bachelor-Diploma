import { createFileRoute } from "@tanstack/react-router";
import "../styles/projects.scss";
import TopBar from "../components/TopBar";
import Folder from "../components/Folder";
import { useEffect, useState } from "react";
import useProjectsStore from "../store/projectsStore";
import { Project } from "../models/project";
import { GiCheckMark } from "react-icons/gi";
import TableButton from "../components/TableButton";
import { FiPlus } from "react-icons/fi";
import { ModalWindow, ModalWindowRow } from "../components/ModalWindow";
import CommonInput from "../components/CommonInput";
import CommonTextarea from "../components/CommonTextarea";
import { useForm } from "react-hook-form";
import $api from "../http/axios-client";

export const Route = createFileRoute("/")({
  component: ProjectsComponent,
});

function ProjectsComponent() {
  const projects = useProjectsStore((state) => state.projects);

  const search = useProjectsStore(
    (state) => state.resultSettings.searchCriteria
  );
  const setSearch = useProjectsStore((state) => state.setSearchCriteria);

  const fetchProjects = useProjectsStore((state) => state.fetchProjects);

  const notFound = (
    <div className="no-projects">
      No projects left here <GiCheckMark />
    </div>
  );

  // CREATE PROJECT MODAL WINDOW CONFIG
  const [open, setOpen] = useState(false);

  type ProjectFormInputs = {
    name: string;
    description: string;
    startDate: Date;
    endDate: Date;
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitted },
  } = useForm<ProjectFormInputs>();

  const createProject = async (data: ProjectFormInputs) => {
    await $api.post("/projects", {
      ...data,
    });

    await fetchProjects();
    reset();
    setOpen(false);
  };

  // Validation error handling
  const requiredFieldMsg = (field: string) => `Please fill the ${field} field.`;
  const pastDateMsg = (field: string) => `${field} can't be in past!`;

  const validateDate = (date: Date, field: string) => {
    const today = new Date(new Date().toDateString()).getTime();
    const dateSeconds = date.getTime();

    if (dateSeconds < today) {
      return pastDateMsg(field);
    }
  };

  const validateEndDate = (date: Date, inputs: ProjectFormInputs) => {
    const pastCheck = validateDate(date, "End Date");
    if (pastCheck) return pastCheck;

    // Check if start date is empty yet
    if (!inputs.startDate.getDate()) return;

    if (date.getTime() < inputs.startDate.getTime()) {
      return "End Date can't be before start date!";
    }
  };

  const showError = () => {
    return Object.entries(errors)[0]?.[1].message;
  };

  useEffect(() => {
    fetchProjects();
  }, [search]);

  console.log(projects);

  return (
    <div className="projects">
      <TopBar color="secondary" search={search} setSearch={setSearch} />
      <div className="projects-container">
        <div className="control-panel">
          <TableButton
            innerIcon={<FiPlus />}
            innerText="New Project"
            onClick={() => setOpen(true)}
          />
        </div>
        <Folder name="Finish creation of the project">
          {Project.getProjectsByStatus(projects, "preparation") ?? notFound}
        </Folder>
        <Folder name="User strength assignment">
          {Project.getProjectsByStatus(projects, "Collecting weights") ??
            notFound}
        </Folder>
        <Folder name="Starting soon">
          {Project.getProjectsByStatus(projects, "Awaiting start") ?? notFound}
        </Folder>
        <Folder name="Awaiting your vote">
          {Project.getProjectsByStatus(projects, "Voting") ?? notFound}
        </Folder>
      </div>
      <ModalWindow
        title="Create New Project"
        type="form"
        open={open}
        onClose={() => {
          setOpen(false);
          reset();
        }}
        onSubmit={handleSubmit(createProject)}
      >
        <ModalWindowRow>
          <label>Project Name: </label>
          <CommonInput
            value=""
            onChange={() => {}}
            type="text"
            formProps={register("name", { required: requiredFieldMsg("Name") })}
            showError={Boolean(isSubmitted && errors.name)}
          />
        </ModalWindowRow>
        <ModalWindowRow>
          <label>Description: </label>
          <CommonTextarea
            value=""
            onChange={() => {}}
            formProps={register("description", {
              required: requiredFieldMsg("Description"),
            })}
            showError={Boolean(isSubmitted && errors.description)}
          />
        </ModalWindowRow>
        <ModalWindowRow>
          <label>Start Date: </label>
          <CommonInput
            value=""
            onChange={() => {}}
            type="date"
            formProps={register("startDate", {
              required: requiredFieldMsg("Start Date"),
              valueAsDate: true,
              validate: (date: Date) => validateDate(date, "Start Date"),
            })}
            showError={Boolean(isSubmitted && errors.startDate)}
          />
        </ModalWindowRow>
        <ModalWindowRow>
          <label>End Date: </label>
          <CommonInput
            value=""
            onChange={() => {}}
            type="date"
            formProps={register("endDate", {
              required: requiredFieldMsg("End Date"),
              valueAsDate: true,
              validate: validateEndDate,
            })}
            showError={Boolean(isSubmitted && errors.endDate)}
          />
        </ModalWindowRow>

        {isSubmitted && errors && (
          <p className="group-creation-error">{showError()}</p>
        )}
      </ModalWindow>
    </div>
  );
}
