import React, { useState } from "react";
import ReactDom from "react-dom";
import "./styles.scss";

export default function ModalPopup({ message }: { message: string }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={`modal-popup ${visible ? "" : "hidden"}`}>{message}</div>
  );
}
