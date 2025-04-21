import React, { Dispatch, SetStateAction } from "react";
import { ModalWindow } from "../../ModalWindow";
import { usePopup } from "../../../CustomHooks/ModalPopup";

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

  return (
    <ModalWindow
      open={open}
      onClose={() => setOpen(false)}
      onSubmit={() => {}}
      title={`Are you sure you want to delete this group? This action can't be reverted!`}
      type="confirm"
    />
  );
}
