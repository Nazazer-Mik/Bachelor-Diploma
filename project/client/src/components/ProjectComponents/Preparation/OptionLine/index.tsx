import { MdDeleteForever } from "react-icons/md";
import { ProjectOption } from "../../../../models/project";
import "./styles.scss";

interface Props extends Omit<ProjectOption, "project_id_fk" | "id"> {
  onDelete: () => void;
}

export default function OptionLine({ title, description, onDelete }: Props) {
  return (
    <div className="option-line">
      <p>{title}</p>
      {description && <p>{description}</p>}

      <MdDeleteForever onClick={onDelete} />
    </div>
  );
}
