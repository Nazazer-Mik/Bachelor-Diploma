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
};

type usersStoreAction = {
  fetchUsers: () => void;
};

const useUsersStore = create<usersStoreState & usersStoreAction>()(
  devtools(
    persist(
      (set, get) => ({
        resultSettings: {
          pageNumber: 1,
          pageSize: 25,
        },
        users: null,
        fetchUsers: async () => {
          const usersList = (
            await $api.get("users", {
              params: {
                ...get().resultSettings,
              },
            })
          ).data as UserDataTable[];

          const convertedList = usersList.map((row) => [
            row.id,
            row.fullName,
            row.email,
            row.role,
          ]);
          set(() => ({ users: convertedList }));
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
