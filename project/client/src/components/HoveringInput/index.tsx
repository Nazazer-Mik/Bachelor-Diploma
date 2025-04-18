import React, { HTMLInputTypeAttribute } from "react";
import "./styles.scss";

interface HoveringInputProps {
  type: HTMLInputTypeAttribute;
  placeholder?: string;
  value: string;
  onChange: (valu: string) => void;
}

export default function HoveringInput({
  type,
  placeholder,
  value,
  onChange,
}: HoveringInputProps) {
  return (
    <input
      className="hovering-input"
      type={type}
      placeholder={placeholder || ""}
      value={value}
      onChange={(v) => onChange(v.currentTarget.value)}
    />
  );
}
