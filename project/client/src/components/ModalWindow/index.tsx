import React, { ReactNode } from "react";
import ReactDom from "react-dom";
import "./styles.scss";
import { CgCloseR } from "react-icons/cg";
import { IoMdClose } from "react-icons/io";
import useSettingsStore from "../../store/settingsStore";

interface ModalWindowProps {
  children?: ReactNode;
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
  title: string;
  type: "form" | "confirm" | "info";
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
  type,
}: ModalWindowProps) {
  if (!open) return null;
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);

  return ReactDom.createPortal(
    <>
      <div className="modal-window-overlay" onClick={onClose} />
      <div className={`modal-window ${type} ${darkMode ? "dark" : ""}`}>
        <div className="top-part">
          <h3>{title}</h3>
          {type === "form" && (
            <button onClick={onClose}>
              <IoMdClose />
            </button>
          )}
        </div>

        {type === "form" && <div className="middle-part">{children}</div>}

        <div className="bottom-part">
          <button onClick={onSubmit} type="button">
            OK
          </button>

          {(type === "form" || type === "confirm") && (
            <button onClick={onClose} type="button">
              Cancel
            </button>
          )}
        </div>
      </div>
    </>,
    document.getElementById("portal-modal-window") as HTMLElement
  );
}
