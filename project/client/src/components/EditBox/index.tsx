import { FiEdit3 } from "react-icons/fi";
import "./styles.scss";

interface EditBoxType {
  hoverText: string;
  onClick?: () => any;
}

export default function EditBox({ hoverText, onClick }: EditBoxType) {
  return (
    <div className="edit-box" title={hoverText} onClick={onClick}>
      <FiEdit3 />
    </div>
  );
}
