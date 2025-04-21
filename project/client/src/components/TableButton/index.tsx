import { ReactNode } from "react";
import { motion } from "motion/react";
import "./styles.scss";

interface ButtonProps {
  innerIcon?: ReactNode;
  innerText: string;
  color?: string;
  onClick: () => void;
  disabled?: boolean;
}

export default function TableButton({
  innerText,
  innerIcon,
  color,
  onClick,
  disabled = false,
}: ButtonProps) {
  return (
    <motion.button
      className="table-button"
      style={{ backgroundColor: color }}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      key={innerText.replaceAll(" ", "-")}
      disabled={disabled}
    >
      {innerIcon}
      <div>{innerText}</div>
    </motion.button>
  );
}
