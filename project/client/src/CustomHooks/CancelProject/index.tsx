import { useState } from "react";
import { ModalWindow } from "../../components/ModalWindow";
import $api from "../../http/axios-client";
import { usePopup } from "../ModalPopup";
import { useNavigate } from "@tanstack/react-router";

const useCancelProject = (projectId: string | number, redirectTo: string) => {
  const [open, setOpen] = useState(false);
  const onCancel = () => setOpen(true);
  const { showPopup } = usePopup();

  const navigate = useNavigate();

  const onSubmit = async () => {
    try {
      await $api.put(`/projects/${projectId}/cancel`);

      setOpen(false);
      showPopup("Project has been cancelled!", "success", "dark");
      navigate({ to: redirectTo });
    } catch (e) {
      console.log(e);
    }
  };

  const cancelWindow = (
    <ModalWindow
      type="confirm"
      open={open}
      onClose={() => setOpen(false)}
      onSubmit={onSubmit}
      title="Are you sure you want to cancel this project? This action is irreversible."
    />
  );

  return { onCancel, cancelWindow };
};

export default useCancelProject;
