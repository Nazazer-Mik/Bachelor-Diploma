import React, { ReactNode } from "react";
import ReactDom from "react-dom";
import "./styles.scss";
import { CgCloseR } from "react-icons/cg";
import { IoMdClose } from "react-icons/io";

interface ModalWindowProps {
  children: ReactNode;
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  title: string;
}

export function ModalWindowRow({ children }: { children: ReactNode }) {
  return <div className="row">{children}</div>;
}

export function ModalWindow({
  children,
  open,
  onClose,
  onSubmit,
  title,
}: ModalWindowProps) {
  if (!open) return null;

  return ReactDom.createPortal(
    <>
      <div className="modal-window-overlay" />
      <div className="modal-window">
        <div className="top-part">
          <h3>{title}</h3>
          <button onClick={onClose}>
            <IoMdClose />
          </button>
        </div>
        <div className="middle-part">{children}</div>
        <div className="bottom-part">
          <button onClick={onSubmit} type="button">
            OK
          </button>
          <button onClick={onClose} type="button">
            Cancel
          </button>
        </div>
      </div>
    </>,
    document.getElementById("portal-modal-window") as HTMLElement
  );
}
