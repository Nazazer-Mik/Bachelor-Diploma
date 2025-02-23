import { FiCheck, FiEdit3 } from "react-icons/fi";
import "./styles.scss";
import { TbCheck } from "react-icons/tb";

interface EditBoxType {
  hoverText: string;
  onClick?: () => any;
  editMode: boolean;
}

export default function EditBox({ hoverText, onClick, editMode }: EditBoxType) {
  return editMode ? (
    <button
      className={`edit-box ${editMode ? "edit" : ""}`}
      title={hoverText}
      type="submit"
    >
      <TbCheck />
    </button>
  ) : (
    <div
      className={`edit-box ${editMode ? "edit" : ""}`}
      title={hoverText}
      onClick={onClick}
    >
      <FiEdit3 />
    </div>
  );
}
