import { Link } from "@tanstack/react-router";
import ProjectTile from "../components/ProjectTile";
import DateExtended from "../ModifiedClasses/DateExtended";
import URLEncryption from "../services/url-encryption-service";
import { ReactNode } from "react";

export type ProjectStatus =
  | "preparation"
  | "upcoming"
  | "assessment"
  | "reviewed"
  | "voting"
  | "voted"
  | "ended"
  | "cancelled"
  | "ongoing";

export interface ProjectFull {
  name: string;
  description: string;
  startDate: DateExtended;
  endDate: DateExtended;
  status?: ProjectStatus;
  owner?: boolean;
}

export type ProjectFullId = ProjectFull & { id: string };

export interface ProjectMember {
  id: number;
  icon?: ReactNode;
  name: string;
  weight: number;
}

export interface IProject {
  id: number;
  name: string;
  description: string;
  deadline_date: string;
  status: ProjectStatus;
  finalOption?: string;
}

export interface ProjectOption {
  id: number;
  title: string;
  description: string;
  project_id_fk?: number;
}

export interface ProjectVote {
  id: number;
  title: string;
  description: string;
  score: number;
}

export class Project {
  id: number;
  name: string;
  description: string;
  deadlineDate: string;
  status: ProjectStatus;
  finalOption?: string;

  constructor(project: IProject) {
    this.id = project.id;
    this.name = project.name;
    this.description = project.description;
    this.deadlineDate = project.deadline_date;
    this.status = project.status;
    this.finalOption = project.finalOption;
  }

  getConciseDate() {
    const date = new DateExtended(this.deadlineDate);
    const today = new DateExtended().buildStringDate();
    const tomorrow = new DateExtended(
      Date.now() + 1000 * 60 * 60 * 24
    ).buildStringDate();
    const targetDate = date.buildStringDate();
    const targetTime = date.buildStringTime();

    if (targetDate === today) {
      return `Today`; // `Today ${targetTime}`
    } else if (targetDate === tomorrow) {
      return `Tomorrow`;
    } else {
      return targetDate;
    }
  }

  static getProjectsByStatus(
    projects: Project[],
    status: ProjectStatus,
    email: string
  ) {
    const filteredProjects = projects.filter((p) => p.status === status);

    if (filteredProjects.length === 0) return null;

    return filteredProjects.map((p) => (
      <Link to={`/projects/` + URLEncryption.encryptPart(String(p.id), email)}>
        <ProjectTile
          id={p.id}
          title={p.name}
          description={p.description}
          dueDate={p.getConciseDate()}
          key={p.id}
        />
      </Link>
    ));
  }
}
