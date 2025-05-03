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
  pageNumber: number;
  onOptionCreate: () => void;
}

export default function PreparationControlPanel({
  onAddParticipants,
  onRemoveParticipants,
  searchValue,
  searchOnChange,
  pageNumber,
  onOptionCreate,
}: Props) {
  const tableElelments = (
    <>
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
    </>
  );

  const optionsElements = (
    <TableButton
      innerText="Add Project Option"
      innerIcon={<FaPlus />}
      onClick={onOptionCreate}
    />
  );

  return (
    <div className="control-panel">
      {pageNumber === 0 ? tableElelments : optionsElements}
    </div>
  );
}
