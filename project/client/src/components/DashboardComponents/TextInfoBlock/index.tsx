import { ReactNode } from "react";
import "./styles.scss";

interface Props {
  title: string;
  value: any;
  svg?: ReactNode;
}

export default function TextInfoBlock({ title, value, svg }: Props) {
  return (
    <div className="dashboard-text-info-block">
      <h3>{title}</h3>
      <div className="content-wrapper">
        <p>{value}</p>
        {svg}
      </div>
    </div>
  );
}
