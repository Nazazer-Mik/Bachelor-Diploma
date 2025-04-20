import React, { HTMLInputTypeAttribute } from "react";
import "./styles.scss";

interface CommonTextareaProps {
  placeholder?: string;
  value: string;
  onChange: (val: string) => void;
  formProps?: any;
  showError?: boolean;
}

export default function CommonTextarea({
  placeholder = "",
  value,
  onChange,
  formProps,
  showError,
}: CommonTextareaProps) {
  return formProps ? (
    <textarea
      placeholder={placeholder}
      className={`common-textarea ${showError ? "error" : ""}`}
      {...formProps}
    />
  ) : (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.currentTarget.value)}
      className="common-textarea"
    />
  );
}
