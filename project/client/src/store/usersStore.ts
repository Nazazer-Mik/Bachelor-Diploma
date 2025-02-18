import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { UserDataTable } from "../models/user";
import $api from "../http/axios-client";

type usersStoreState = {
  resultSettings: {
    pageNumber: number;
    pageSize: number;
  };

  users: string[][] | null;
  totalPages: number;
};

type usersStoreAction = {
  fetchUsers: () => void;
  setPageSize: (val: any) => void;
  setPageNumber: (num: number) => void;
};

const useUsersStore = create<usersStoreState & usersStoreAction>()(
  devtools(
    persist(
      (set, get) => ({
        resultSettings: {
          pageNumber: 1,
          pageSize: 25,
        },
        totalPages: 1,
        users: null,
        fetchUsers: async () => {
          const usersData = (
            await $api.get("users", {
              params: {
                ...get().resultSettings,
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
          ]);
          set(() => ({ users: convertedList, totalPages: totalPagesNew || 1 }));
        },
        setPageSize: (val: any) =>
          set((state) => ({
            resultSettings: {
              pageNumber: state.resultSettings.pageNumber,
              pageSize: Number(val),
            },
          })),
        setPageNumber: (num: number) => {
          const clamp = (n: number, min: number, max: number) =>
            Math.min(Math.max(n, min), max);

          const numberVerified = clamp(num, 1, get().totalPages);

          set((state) => ({
            resultSettings: {
              pageNumber: numberVerified,
              pageSize: state.resultSettings.pageSize,
            },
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
