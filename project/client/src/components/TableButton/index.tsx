import { ReactNode } from "react";
import { motion } from "motion/react";
import "./styles.scss";

interface ButtonProps {
  innerIcon?: ReactNode;
  innerText: string;
  color?: string;
  onClick: () => void;
  disabled?: boolean;
  svgPosition?: "right" | "left";
}

export default function TableButton({
  innerText,
  innerIcon,
  color,
  onClick,
  disabled = false,
  svgPosition = "left",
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
      {svgPosition === "left" && innerIcon}
      <div>{innerText}</div>
      {svgPosition === "right" && innerIcon}
    </motion.button>
  );
}
