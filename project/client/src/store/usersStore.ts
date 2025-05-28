import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { UserDataTable } from "../models/user";
import $api from "../http/axios-client";

type usersStoreState = {
  resultSettings: {
    pageNumber: number;
    pageSize: number;
    sort: string;
  };

  users: string[][] | null;
  totalPages: number;
  searchCriteria: string;
};

type usersStoreAction = {
  fetchUsers: () => void;
  setPageSize: (val: any) => void;
  setPageNumber: (num: number) => void;
  setSortBy: (val: string) => void;
  setSearchCriteria: (val: string) => void;
};

const useUsersStore = create<usersStoreState & usersStoreAction>()(
  devtools(
    persist(
      (set, get) => ({
        resultSettings: {
          pageNumber: 1,
          pageSize: 10,
          sort: "first_name",
        },
        totalPages: 1,
        searchCriteria: "",
        users: null,
        fetchUsers: async () => {
          const usersData = (
            await $api.get("users", {
              params: {
                ...get().resultSettings,
                search: get().searchCriteria,
              },
            })
          ).data as { users: UserDataTable[]; totalPages: number };

          const usersList = usersData.users;
          const totalPagesNew = usersData.totalPages;

          const convertedList = usersList.map((row) => [
            row.id,
            row.fullName,
            row.email,
            row.role,
            row.approved,
          ]);
          set(() => ({ users: convertedList, totalPages: totalPagesNew || 1 }));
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
        setSortBy: (val: string) => {
          set((state) => ({
            resultSettings: {
              ...state.resultSettings,
              sort: val,
            },
          }));
        },
        setSearchCriteria: (val: string) => {
          set((state) => ({
            searchCriteria: val,
            resultSettings: { ...state.resultSettings, pageNumber: 1 },
          }));
        },
      }),
      {
        name: "users-storage",
        partialize: (state) => ({ resultSettings: state.resultSettings }),
      }
    )
  )
);

export default useUsersStore;
