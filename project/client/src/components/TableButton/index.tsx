import { ReactNode } from "react";
import "./styles.scss";

interface ButtonProps {
  innerIcon?: ReactNode;
  innerText: string;
  color?: string;
  onClick: () => void;
}

export default function TableButton({
  innerText,
  innerIcon,
  color,
  onClick,
}: ButtonProps) {
  return (
    <button
      className="table-button"
      style={{ backgroundColor: color }}
      onClick={onClick}
    >
      {innerIcon}
      <div>{innerText}</div>
    </button>
  );
}
