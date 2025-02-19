import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { IProject, Project } from "../models/project";
import $api from "../http/axios-client";

type projectsState = {
  projects: Project[];
  searchCriteria: string;
};

type projectsAction = {
  fetchProjects: () => void;
  setSearchCriteria: () => void;
};

const useProjectsStore = create<projectsState & projectsAction>()(
  devtools((set, get) => ({
    projects: [],
    searchCriteria: "",
    setSearchCriteria: (val: string) => {
      set(() => ({ searchCriteria: val }));
    },
    fetchProjects: async () => {
      const projectsRaw = (
        await $api.get("projects", {
          params: {
            search: get().searchCriteria,
          },
        })
      ).data.projects as IProject[];

      const projects = projectsRaw.map((p) => new Project(p));

      set(() => ({ projects }));
    },
  }))
);

export default useProjectsStore;
