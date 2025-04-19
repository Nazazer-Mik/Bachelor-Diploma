import React, { HTMLInputTypeAttribute } from "react";
import "./styles.scss";

interface CommonInputProps {
  type: HTMLInputTypeAttribute;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
}

export default function CommonInput({
  type,
  placeholder = "",
  value,
  onChange,
}: CommonInputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.currentTarget.value)}
      className="common-input"
    />
  );
}
