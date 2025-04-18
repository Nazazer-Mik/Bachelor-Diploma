import React, { HTMLInputTypeAttribute } from "react";
import "./styles.scss";

interface HoveringInputProps {
  type: HTMLInputTypeAttribute;
  placeholder?: string;
}

export default function HoveringInput({
  type,
  placeholder,
}: HoveringInputProps) {
  return (
    <input
      className="hovering-input"
      type={type}
      placeholder={placeholder || ""}
    />
  );
}
