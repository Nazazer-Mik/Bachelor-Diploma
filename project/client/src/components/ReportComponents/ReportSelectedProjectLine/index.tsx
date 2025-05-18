import { RxCross2 } from "react-icons/rx";
import "./styles.scss";

interface Props {
  title: string;
}

export default function ReportSelectedProjectLine({ title }: Props) {
  return (
    <div className="report-selected-project">
      <p>{title}</p>
      <RxCross2 />
    </div>
  );
}
