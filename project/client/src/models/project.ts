export type ProjectStatus =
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
    const date = new Date(this.deadlineDate);
    const today = this.#buildDate(new Date());
    const tomorrow = this.#buildDate(
      new Date(Date.now() + 1000 * 60 * 60 * 24)
    );
    const targetDate = this.#buildDate(date);
    const targetTime = `${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`;

    console.log("Today: " + today);
    console.log("Tomorrow: " + tomorrow);

    if (targetDate === today) {
      return `Today ${targetTime}`;
    } else if (targetDate === tomorrow) {
      return `Tomorrow ${targetDate}`;
    } else {
      return targetDate;
    }
  }

  #buildDate(date: Date) {
    return `${date.getDate().toString().padStart(2, "0")}.${date.getMonth().toString().padStart(2, "0")}.${date.getFullYear()}`;
  }
}
