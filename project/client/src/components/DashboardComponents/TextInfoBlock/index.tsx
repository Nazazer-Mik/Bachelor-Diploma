import "./styles.scss";

interface Props {
  title: string;
  value: any;
}

export default function TextInfoBlock({ title, value }: Props) {
  return (
    <div className="dashboard-text-info-block">
      <h3>{title}</h3>
      <p>{value}</p>
    </div>
  );
}
