import React, { ReactNode } from "react";
import ReactDom from "react-dom";

interface ModalWindowProps {
  children: ReactNode;
  open: boolean;
  onClose: () => void;
}

function ModalWindow({ children, open, onClose }: ModalWindowProps) {
  if (!open) return null;

  return ReactDom.createPortal(
    <>
      <div className="modal-window-overlay" />
      <div className="modal-window">
        ModalWindow
        <button onClick={onClose}>X</button>
      </div>
    </>,
    document.getElementById("portal") as HTMLElement
  );
}

export default ModalWindow;
