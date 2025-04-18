import React, { HTMLInputTypeAttribute } from "react";
import "./styles.scss";

interface CommonInputProps {
  type: HTMLInputTypeAttribute;
}

export default function CommonInput({ type }: CommonInputProps) {
  return <input type={type} className="common-input" />;
}
