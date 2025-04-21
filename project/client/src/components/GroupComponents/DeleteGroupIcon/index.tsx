import React from "react";
import "./styles.scss";
import TableButton from "../../TableButton";
import { MdDeleteForever } from "react-icons/md";

export default function DeleteGroupIcon({ onClick }: { onClick: () => void }) {
  return (
    <div className="delete-group">
      <TableButton
        innerText="Delete Group"
        onClick={onClick}
        innerIcon={<MdDeleteForever />}
      />
    </div>
  );
}
