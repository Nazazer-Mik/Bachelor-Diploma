import { Dispatch, SetStateAction, useState } from "react";
import { ModalWindow } from "../../ModalWindow";
import { usePopup } from "../../../CustomHooks/ModalPopup";
import $api from "../../../http/axios-client";
import { AxiosError } from "axios";
import useGroupsStore from "../../../store/groupsStore";

interface RemoveMemberWindowProps {
  groupId: string;
  selectedUsers: string[];
  setSelectedUsers: (val: string[]) => void;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  debouncedNewMemberSearch: string;
}

function RemoveMemberWindow({
  groupId,
  selectedUsers,
  setSelectedUsers,
  open,
  setOpen,
  debouncedNewMemberSearch,
}: RemoveMemberWindowProps) {
  const { showPopup } = usePopup();
  const fetchGroupData = useGroupsStore((state) => state.fetchGroupData);
  const fetchAvailableUsers = useGroupsStore(
    (state) => state.fetchAvailableUsers
  );

  const processRemoveUsers = async () => {
    try {
      await $api.delete(`/groups/${groupId}/members`, {
        data: { userIds: selectedUsers },
      });

      setOpen(false);
      setSelectedUsers([]);
      await fetchGroupData(groupId);
      await fetchAvailableUsers(groupId, debouncedNewMemberSearch);
    } catch (e) {
      if (e instanceof AxiosError) {
        if (e.status === 403 && e.response?.data.message === "LowPermissions") {
          showPopup(
            "Oops! Looks like you don't have permission to do this...",
            "error"
          );
        }
      } else {
        console.log(e);
      }
    }
  };

  return (
    <ModalWindow
      open={open}
      onClose={() => setOpen(false)}
      onSubmit={processRemoveUsers}
      title={`Are you sure you want to delete selected members?`}
      type="confirm"
    />
  );
}

export default RemoveMemberWindow;
