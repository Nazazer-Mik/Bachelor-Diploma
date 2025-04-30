import React, { Dispatch, SetStateAction } from "react";
import { ModalWindow } from "../../../ModalWindow";
import { useNavigate } from "@tanstack/react-router";
import { usePopup } from "../../../../CustomHooks/ModalPopup";
import $api from "../../../../http/axios-client";

interface Props {
  projectId: string;
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function PreparationRemoveProjectWindow({
  projectId,
  open,
  setOpen,
}: Props) {
  const navigate = useNavigate({ from: "/projects/incomplete/$id" });
  const { showPopup } = usePopup();

  const processDelete = async () => {
    try {
      await $api.delete(`/projects/${projectId}`);
      () => setOpen(false);
      showPopup("Project deleted successfully!", "success");
      navigate({ to: "/projects" });
    } catch (e) {
      console.log(e);
      showPopup("Unknown exception occured!", "error");
    }
  };

  return (
    <ModalWindow
      open={open}
      onClose={() => setOpen(false)}
      onSubmit={processDelete}
      title={`Are you sure you want to delete this project? This action can't be reverted!`}
      type="confirm"
    />
  );
}
