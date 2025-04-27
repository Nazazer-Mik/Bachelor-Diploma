import React, { HTMLInputTypeAttribute } from "react";
import "./styles.scss";

interface CommonInputProps {
  type: HTMLInputTypeAttribute;
  placeholder?: string;
  value?: string;
  onChange: (val: string) => void;
  formProps?: any;
  showError?: boolean;
  onBlur?: (val: any) => void;
  defaultValue?: string;
  max?: number;
  min?: number;
}

export default function CommonInput({
  type,
  placeholder = "",
  value,
  onChange,
  formProps,
  showError,
  onBlur,
  defaultValue,
  max,
  min,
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
      onBlur={onBlur}
      defaultValue={defaultValue}
      max={max}
      min={min}
    />
  );
}
