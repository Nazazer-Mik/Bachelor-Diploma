import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { IProject, Project } from "../models/project";
import $api from "../http/axios-client";

type projectsState = {
  projects: Project[];
  resultSettings: {
    pageSize: number;
    pageNumber: number;
    searchCriteria: string;
    sort: string;
    totalPages: number;
  };
};

type projectsAction = {
  fetchProjects: (archived?: boolean) => void;
  setSearchCriteria: () => void;
  setSort: () => void;
  setPageSize: (val: number) => void;
  setPageNumber: (val: number) => void;
};

const useProjectsStore = create<projectsState & projectsAction>()(
  devtools((set, get) => ({
    projects: [],
    resultSettings: {
      pageNumber: 1,
      pageSize: 10,
      sort: "Title",
      searchCriteria: "",
      totalPages: 1,
    },
    setSearchCriteria: (val: string) => {
      set((state) => ({
        resultSettings: {
          ...state.resultSettings,
          searchCriteria: val,
          pageNumber: 1,
        },
      }));
    },
    setSort: (val: string) => {
      set((state) => ({
        resultSettings: { ...state.resultSettings, sort: val },
      }));
    },
    fetchProjects: async (archived = false) => {
      const response = (
        await $api.get(`projects${archived ? "/archived" : ""}`, {
          params: {
            search: get().resultSettings.searchCriteria,
            sort: get().resultSettings.sort.toLowerCase().replace(" ", "_"),
            pageSize: get().resultSettings.pageSize,
            pageNumber: get().resultSettings.pageNumber,
          },
        })
      ).data as {
        projects: IProject[];
        totalPages: number;
      };

      const projects = response.projects.map((p) => new Project(p));
      const totalPages = response.totalPages;

      set((state) => ({
        projects,
        resultSettings: { ...state.resultSettings, totalPages },
      }));
    },
    setPageSize: (val: any) =>
      set((state) => ({
        resultSettings: {
          ...state.resultSettings,
          pageNumber: 1,
          pageSize: Number(val),
        },
      })),
    setPageNumber: (num: number) => {
      set((state) => ({
        resultSettings: {
          ...state.resultSettings,
          pageNumber: num,
        },
      }));
    },
  }))
);

export default useProjectsStore;
