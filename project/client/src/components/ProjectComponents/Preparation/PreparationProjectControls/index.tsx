import React from "react";
import TableButton from "../../../TableButton";
import { IoClose } from "react-icons/io5";
import { FaCloudUploadAlt } from "react-icons/fa";
import "./styles.scss";

interface Props {
  onPublish: () => void;
  onDelete: () => void;
}

export default function PreparationProjectControls({
  onPublish,
  onDelete,
}: Props) {
  return (
    <div className="project-controls">
      <TableButton
        innerText="Delete Project"
        innerIcon={<IoClose />}
        onClick={onDelete}
        color="#D1495B"
      />
      <TableButton
        innerText="Publish Project"
        innerIcon={<FaCloudUploadAlt />}
        onClick={onPublish}
      />
    </div>
  );
}
