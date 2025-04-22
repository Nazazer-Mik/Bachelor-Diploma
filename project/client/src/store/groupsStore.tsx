import { create } from "zustand";
import { devtools } from "zustand/middleware";
import $api from "../http/axios-client";
import DateExtended from "../ModifiedClasses/DateExtended";
import UserIcon from "../components/SVG/UserIcon";
import { GroupData, GroupMember } from "../models/group";
import { SimpleUser } from "../models/user";

type groupsStoreState = {
  groupData: GroupData;
  members: GroupMember[];
  availableUsers: SimpleUser[]; // Users available to be added to the group
  addMemberSearch: string;
  pageOptions: {
    currentPage: number;
    totalPages: number;
    searchTerm: string;
  };
};

type groupsStoreAction = {
  fetchGroupData: (groupId: string) => void;
  fetchAvailableUsers: (groupId: string) => void;
  setAddMemberSearch: (val: string) => void;
  setSearchterm: (val: string) => void;
  setPage: (val: number) => void;
};

const useGroupsStore = create<groupsStoreState & groupsStoreAction>()(
  devtools((set, get) => ({
    groupData: {},
    members: [],
    availableUsers: [],
    addMemberSearch: "",
    pageOptions: {
      currentPage: 1,
      totalPages: 1,
      searchTerm: "",
    },
    fetchGroupData: async (groupId) => {
      const res = (
        await $api.get(`/groups/${groupId}`, {
          params: {
            page: get().pageOptions.currentPage,
            search: get().pageOptions.searchTerm,
          },
        })
      ).data;
      const lastModifiedRaw = new DateExtended(res.lastModified);
      const lastModified =
        lastModifiedRaw.buildStringTime() +
        ", " +
        lastModifiedRaw.buildStringDate();

      // Temporary measure until user icons are stored
      const membersWithIcons = (res.members as GroupMember[]).map((m) => ({
        ...m,
        icon: <UserIcon />,
      }));
      set({
        groupData: {
          ...res,
          id: groupId,
          lastModified,
        },
        members: membersWithIcons,
        pageOptions: {
          ...get().pageOptions,
          totalPages: Number(res.totalPages),
        },
      });
    },
    fetchAvailableUsers: async (groupId) => {
      const availableUsers = (
        await $api.get(`/groups/${groupId}/not-members`, {
          params: {
            search: get().addMemberSearch,
          },
        })
      ).data;

      // Temporary measure
      const usersWithIcons = (availableUsers.users as SimpleUser[]).map(
        (u) => ({
          ...u,
          avatar: <UserIcon />,
        })
      );

      set({ availableUsers: usersWithIcons });
    },
    setAddMemberSearch: (val) => {
      set({ addMemberSearch: val });
    },
    setSearchterm: (val) => {
      set({
        pageOptions: {
          ...get().pageOptions,
          searchTerm: val,
        },
      });
    },
    setPage: (val) => {
      set({
        pageOptions: {
          ...get().pageOptions,
          currentPage: val,
        },
      });
    },
  }))
);

export default useGroupsStore;
