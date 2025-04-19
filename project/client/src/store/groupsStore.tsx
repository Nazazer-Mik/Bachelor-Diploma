import { create } from "zustand";
import { devtools } from "zustand/middleware";
import $api from "../http/axios-client";
import DateExtended from "../ModifiedClasses/DateExtended";
import UserIcon from "../components/UserIcon";
import { GroupData, GroupMember } from "../models/group";
import { SimpleUser } from "../models/user";
import { useDebounce } from "@uidotdev/usehooks";

type groupsStoreState = {
  groupData: GroupData;
  members: GroupMember[];
  availableUsers: SimpleUser[];
  addMemberSearch: string;
};

type groupsStoreAction = {
  fetchGroupData: (groupId: string) => void;
  fetchAvailableUsers: (
    groupId: string,
    debouncedNewMemberSearch: string
  ) => void;
  setAddMemberSearch: (val: string) => void;
};

const useGroupsStore = create<groupsStoreState & groupsStoreAction>()(
  devtools((set, get) => ({
    groupData: {},
    members: [],
    availableUsers: [],
    addMemberSearch: "",
    fetchGroupData: async (groupId) => {
      const res = (await $api.get(`/groups/${groupId}`)).data;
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
      });
    },
    fetchAvailableUsers: async (groupId, debouncedNewMemberSearch) => {
      const availableUsers = (
        await $api.get(`/groups/${groupId}/not-members`, {
          params: {
            search: debouncedNewMemberSearch,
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
  }))
);

export default useGroupsStore;
