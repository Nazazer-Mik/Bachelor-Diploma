import { FiCheck, FiEdit3 } from "react-icons/fi";
import "./styles.scss";
import { BsCheck, BsCheckLg } from "react-icons/bs";
import { TbCheck } from "react-icons/tb";

interface EditBoxType {
  hoverText: string;
  onClick?: () => any;
  editMode: boolean;
}

export default function EditBox({ hoverText, onClick, editMode }: EditBoxType) {
  return (
    <div
      className={`edit-box ${editMode ? "edit" : ""}`}
      title={hoverText}
      onClick={onClick}
    >
      {editMode ? <TbCheck /> : <FiEdit3 />}
    </div>
  );
}
