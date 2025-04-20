import React, { HTMLInputTypeAttribute } from "react";
import "./styles.scss";

interface CommonInputProps {
  type: HTMLInputTypeAttribute;
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  formProps?: any;
  showError?: boolean;
}

export default function CommonInput({
  type,
  placeholder = "",
  value,
  onChange,
  formProps,
  showError,
}: CommonInputProps) {
  return formProps ? (
    <input
      type={type}
      placeholder={placeholder}
      className={`common-input ${showError ? "error" : ""}`}
      {...formProps}
    />
  ) : (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.currentTarget.value)}
      className="common-input"
    />
  );
}
