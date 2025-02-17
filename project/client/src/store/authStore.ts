import { create } from "zustand";
import { UserDataSafe } from "../models/user";
import { devtools, persist } from "zustand/middleware";

type authStoreState = {
  user: UserDataSafe | null;
  isAuth: boolean;
  accessToken: string | null;
};

type authStoreAction = {
  checkAuth: () => void;
};

const useAuthStore = create<authStoreState & authStoreAction>()(
  devtools(
    persist(
      (set, get) => ({
        user: null,
        isAuth: false,
        accessToken: null,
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
