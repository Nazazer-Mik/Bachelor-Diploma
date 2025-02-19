import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { IProject, Project } from "../models/project";
import $api from "../http/axios-client";

type projectsState = {
  projects: Project[];
  searchCriteria: string;
  sort: string;
};

type projectsAction = {
  fetchProjects: (archived?: boolean) => void;
  setSearchCriteria: () => void;
  setSort: () => void;
};

const useProjectsStore = create<projectsState & projectsAction>()(
  devtools((set, get) => ({
    projects: [],
    searchCriteria: "",
    sort: "",
    setSearchCriteria: (val: string) => {
      set(() => ({ searchCriteria: val }));
    },
    setSort: (val: string) => {
      set(() => ({ sort: val }));
    },
    fetchProjects: async (archived = false) => {
      const projectsRaw = (
        await $api.get(`projects${archived ? "/archived" : ""}`, {
          params: {
            search: get().searchCriteria,
            sort: get().sort.toLowerCase().replace(" ", "_"),
          },
        })
      ).data.projects as IProject[];

      const projects = projectsRaw.map((p) => new Project(p));

      set(() => ({ projects }));
    },
  }))
);

export default useProjectsStore;
