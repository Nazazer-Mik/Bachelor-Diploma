import React, { ReactNode } from "react";
import ReactDom from "react-dom";
import "./styles.scss";
import { CgCloseR } from "react-icons/cg";

interface ModalWindowProps {
  children: ReactNode;
  open: boolean;
  onClose: () => void;
  title: string;
}

function ModalWindow({ children, open, onClose, title }: ModalWindowProps) {
  if (!open) return null;

  return ReactDom.createPortal(
    <>
      <div className="modal-window-overlay" />
      <div className="modal-window">
        <div className="top-part">
          <h3>{title}</h3>
          <button onClick={onClose}>
            <CgCloseR />
          </button>
        </div>
        <div className="middle-part">{children}</div>
        <div className="bottom-part">
          <button>OK</button>
          <button onClick={onClose}>Cancel</button>
        </div>
      </div>
    </>,
    document.getElementById("portal") as HTMLElement
  );
}

export default ModalWindow;
