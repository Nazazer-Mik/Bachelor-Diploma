import React, { Dispatch, SetStateAction } from "react";
import { ModalWindow } from "../../ModalWindow";
import { usePopup } from "../../../CustomHooks/ModalPopup";
import { AxiosError } from "axios";

interface Props {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  setSelect: Dispatch<
    React.SetStateAction<{
      ids: string[];
    }>
  >;
  fetchMembers: () => void;
}

export default function PreparationRemoveMemberWindow({
  open,
  setOpen,
  setSelect,
  fetchMembers,
}: Props) {
  const { showPopup } = usePopup();

  const processRemoveUsers = async () => {
    try {
      // await $api.delete(`/projects/${projectId}/members`, {
      //   data: { userIds: controlledTableSelectState.ids },
      // });

      setOpen(false);
      setSelect({ ids: [] });
      await fetchMembers();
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
      type="confirm"
      title="Are you sure you want to delete selected members?"
      open={open}
      onClose={() => setOpen(false)}
      onSubmit={processRemoveUsers}
    />
  );
}
