import { ReactNode } from "react";
import { motion } from "motion/react";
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
    <motion.button
      className="table-button"
      style={{ backgroundColor: color }}
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
      key={innerText.replaceAll(" ", "-")}
    >
      {innerIcon}
      <div>{innerText}</div>
    </motion.button>
  );
}
