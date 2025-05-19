import { RxCross2 } from "react-icons/rx";
import "./styles.scss";

interface Props {
  title: string;
  onClick: () => void;
}

export default function ReportSelectedProjectLine({ title, onClick }: Props) {
  return (
    <div className="report-selected-project">
      <p>{title}</p>
      <RxCross2 onClick={onClick} />
    </div>
  );
}
