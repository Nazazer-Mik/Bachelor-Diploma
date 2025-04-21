import React, { Dispatch, SetStateAction } from "react";
import { ModalWindow } from "../../ModalWindow";
import { usePopup } from "../../../CustomHooks/ModalPopup";
import { useNavigate } from "@tanstack/react-router";
import $api from "../../../http/axios-client";
import { AxiosError } from "axios";

interface RemoveGroupWindowProps {
  groupId: string;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function RemoveGroupWindow({
  open,
  setOpen,
  groupId,
}: RemoveGroupWindowProps) {
  const { showPopup } = usePopup();
  const navigate = useNavigate({ from: "/groups/$id" });

  const processDelete = async () => {
    try {
      await $api.delete(`/groups/${groupId}`);

      navigate({ to: "/groups" });
    } catch (e) {
      if (e instanceof AxiosError) {
        if (e.status === 403 && e.response?.data.message === "LowPermissions") {
          showPopup(
            "Oops! Looks like you don't have permission to do this...",
            "error"
          );
        } else {
          console.log(e);
          showPopup("Unhandled error occured.", "error");
        }
      }
    } finally {
      setOpen(false);
    }
  };

  return (
    <ModalWindow
      open={open}
      onClose={() => setOpen(false)}
      onSubmit={processDelete}
      title={`Are you sure you want to delete this group? This action can't be reverted!`}
      type="confirm"
    />
  );
}
