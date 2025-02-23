import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { UserFull } from "../models/user";
import Organization from "../models/organization";
import $api from "../http/axios-client";

type userStoreState = {
  user: UserFull | null;
  organization: Organization | null;
};

type userStoreAction = {
  fetchUserData: () => void;
  setUser: (user: UserFull) => Promise<void>;
  setOrganization: (org: Organization) => void;
};

const useUserStore = create<userStoreState & userStoreAction>()(
  devtools((set, get) => ({
    user: null,
    organization: null,
    setUser: (user) => set({ user }),
    setOrganization: (org) => set({ organization: org }),

    fetchUserData: async () => {
      const user = (await $api.get(`users/self`)).data;
      const organization = (
        await $api.get(`organizations/${user.organizationId}`)
      ).data;
      set({ user, organization });
    },
  }))
);

export default useUserStore;
