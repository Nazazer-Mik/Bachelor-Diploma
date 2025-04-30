import React from "react";
import TableButton from "../../../TableButton";
import CommonInput from "../../../CommonInput";
import { FaPlus, FaTrash } from "react-icons/fa";
import "./styles.scss";

interface Props {
  onAddParticipants: () => void;
  onRemoveParticipants: () => void;
  searchValue: string;
  searchOnChange: (val: string) => void;
}

export default function PreparationControlPanel({
  onAddParticipants,
  onRemoveParticipants,
  searchValue,
  searchOnChange,
}: Props) {
  return (
    <div className="control-panel">
      <TableButton
        innerText="Add Participants"
        innerIcon={<FaPlus />}
        onClick={onAddParticipants}
      />
      <TableButton
        innerText="Remove Participants"
        innerIcon={<FaTrash />}
        onClick={onRemoveParticipants}
        color="#D1495B"
      />
      <CommonInput
        type="text"
        placeholder="Search..."
        value={searchValue}
        onChange={searchOnChange}
      />
    </div>
  );
}
