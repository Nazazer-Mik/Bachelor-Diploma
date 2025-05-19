import { Checkbox } from "@mui/material";
import "./styles.scss";
import DateExtended from "../../../ModifiedClasses/DateExtended";

interface Props {
  title: string;
  description: string;
  completedOn: Date;
  participants: number;
  checked: boolean;
  onClick: () => void;
}

export default function ReportProjectLine({
  title,
  description,
  completedOn,
  participants,
  checked,
  onClick,
}: Props) {
  return (
    <div
      className={`report-project-line ${checked ? "checked" : ""}`}
      onClick={onClick}
    >
      <Checkbox
        checked={checked}
        onChange={(e) => {
          e.stopPropagation();
          onClick();
        }}
      />
      <div className="main-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="participants">Participants: {participants}</p>
      </div>
      <div className="date">
        Completed on: {new DateExtended(completedOn).buildStringDate()}
      </div>
    </div>
  );
}
