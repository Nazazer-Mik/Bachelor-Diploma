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
  accessToken: string | null;
};

type authStoreAction = {
  checkAuth: () => void;
  login: (email: string, password: string) => Promise<string>;
  register: (
    data: registrationFieldInputs,
    page: number,
    setPage: Dispatch<SetStateAction<number>>
  ) => Promise<string>;
};

const useAuthStore = create<authStoreState & authStoreAction>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        isAuth: false,
        accessToken: null,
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
              accessToken,
              isAuth: true,
            }));

            return "";
          } catch (e) {
            console.log(e);

            if (e instanceof AxiosError) {
              if (e.status === 400) {
                return e.response?.data.fieldInfo;
              } else if (e.status === 403) {
                return e.response?.data.message;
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
          // SEND REFRESH TOKEN /authentication/refresh
          // SUCCESS: UPDATE STORE
          // CATCH: REDIRECT TO LOGIN PAGE
          console.log("SEND REFRESH TOKEN");
        },
      }),
      {
        name: "auth-storage",
        partialize: (state) => ({ accessToken: state.accessToken }),
      }
    )
  )
);

export default useAuthStore;
