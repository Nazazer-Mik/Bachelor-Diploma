import { FiEdit3 } from "react-icons/fi";
import "./styles.scss";

interface EditBoxType {
  hoverText: string;
}

export default function EditBox({ hoverText }: EditBoxType) {
  return (
    <div className="edit-box" title={hoverText}>
      <FiEdit3 />
    </div>
  );
}
