import { ReactNode } from "@tanstack/react-router";
import "./styles.scss";
import { useState } from "react";

interface Props {
  avatar: ReactNode;
  name: string;
}

export default function AssessmentUserCard({ name, avatar }: Props) {
  const [value, setValue] = useState(0.2);
  const [inputValue, setInputValue] = useState("0.2");

  const handleChange = (value: number | number[]) => {
    if (isNaN(Number(value))) return;

    setValue(Number(value));
    setInputValue(value.toString());
  };

  return (
    <div className="assessment-user-card">
      <div className="card-header">
        <div>{avatar}</div>
        <p>{name}</p>
      </div>
    </div>
  );
}
