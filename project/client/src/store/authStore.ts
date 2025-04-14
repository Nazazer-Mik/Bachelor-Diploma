import { create } from "zustand";
import { UserDataSafe } from "../models/user";
import { devtools, persist } from "zustand/middleware";
import $api from "../http/axios-client";
import { AxiosError } from "axios";
import { registrationFieldInputs } from "../routes/_authentication.registration";
import { Dispatch, SetStateAction } from "react";

type authStoreState = {
  user: UserDataSafe | null;
  isAuth: boolean;
};

type authStoreAction = {
  checkAuth: () => Promise<boolean>;
  login: (email: string, password: string) => Promise<string>;
  register: (
    data: registrationFieldInputs,
    page: number,
    setPage: Dispatch<SetStateAction<number>>
  ) => Promise<string>;
  logout: () => void;
};

const useAuthStore = create<authStoreState & authStoreAction>()(
  devtools(
    (set, get) => ({
      user: null,
      isAuth: false,
      login: async (email: string, password: string) => {
        try {
          const response = await $api.post("authentication/login", {
            email,
            password,
          });
          const userData = response.data.userData as UserDataSafe;
          const accessToken = response.data.accessToken;

          set((state) => ({
            user: userData,
            isAuth: true,
          }));
          localStorage.setItem("accessToken", accessToken);

          return "success";
        } catch (e) {
          console.log(e);

          if (e instanceof AxiosError) {
            if (e.status === 400) {
              return e.response?.data.fieldInfo;
            } else if (e.status === 403) {
              return e.response?.data.message;
            } else if (e.code === "ERR_NETWORK") {
              return "Error! Can't connect to server.";
            }
          }
        }
      },
      register: async (
        data: registrationFieldInputs,
        page: number,
        setPage: Dispatch<SetStateAction<number>>
      ) => {
        try {
          const response = await $api.post("authentication/registration", {
            userData: data,
            part: page,
          });

          setPage(page + 1);

          return "";
        } catch (e) {
          if (e instanceof AxiosError) {
            if (e.status === 400) {
              return e.response?.data.fieldInfo;
            } else if (e.status === 500) {
              return e.response?.data.message;
            }
          }
        }
      },
      checkAuth: async () => {
        try {
          const response = await $api.get("authentication/refresh");

          set((state) => ({
            user: response.data.userData,
            isAuth: true,
          }));
          localStorage.setItem("accessToken", response.data.accessToken);

          return true;
        } catch (e) {
          console.log(e);
          get().logout();
          return false;
        }
      },
      logout: async () => {
        await $api.get("authentication/logout");

        localStorage.removeItem("accessToken");
        set(() => ({ user: null, isAuth: false }));
      },
    }),
    {
      name: "auth-storage",
    }
  )
);

export default useAuthStore;
