import ProjectTile from "../components/ProjectTile";
import DateExtended from "../ModifiedClasses/DateExtended";

export type ProjectStatus =
  | "preparation"
  | "Collecting weights"
  | "Awaiting start"
  | "Voting"
  | "Ended"
  | "Cancelled";

export interface IProject {
  id: number;
  name: string;
  description: string;
  deadline_date: string;
  status: ProjectStatus;
}

export class Project {
  id: number;
  name: string;
  description: string;
  deadlineDate: string;
  status: ProjectStatus;

  constructor(project: IProject) {
    this.id = project.id;
    this.name = project.name;
    this.description = project.description;
    this.deadlineDate = project.deadline_date;
    this.status = project.status;
  }

  getConciseDate() {
    const date = new DateExtended(this.deadlineDate);
    const today = new DateExtended().buildStringDate();
    const tomorrow = new DateExtended(
      Date.now() + 1000 * 60 * 60 * 24
    ).buildStringDate();
    const targetDate = date.buildStringDate();
    const targetTime = date.buildStringTime;

    if (targetDate === today) {
      return `Today ${targetTime}`;
    } else if (targetDate === tomorrow) {
      return `Tomorrow ${targetDate}`;
    } else {
      return targetDate;
    }
  }

  static getProjectsByStatus(projects: Project[], status: ProjectStatus) {
    const filteredProjects = projects.filter((p) => p.status === status);

    if (filteredProjects.length === 0) return null;

    return filteredProjects.map((p) => (
      <ProjectTile
        id={p.id}
        title={p.name}
        description={p.description}
        dueDate={p.getConciseDate()}
        key={p.id}
      />
    ));
  }
}
