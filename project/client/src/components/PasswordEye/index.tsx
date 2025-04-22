import React, { Dispatch, SetStateAction } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import "./styles.scss";

interface PasswordEyeProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}

export default function PasswordEye({ open, setOpen }: PasswordEyeProps) {
  return (
    <div onClick={() => setOpen((state) => !state)} className="password-eye">
      {open ? <FaRegEye /> : <FaRegEyeSlash />}
    </div>
  );
}
