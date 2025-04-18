import React, { createContext, ReactNode, useContext, useState } from "react";
import ReactDom from "react-dom";
import "./styles.scss";

type PopupContextType = {
  showPopup: (message: string, duration?: number) => void;
};

const PopupContext = createContext<PopupContextType | null>(null);

// Subscribing on context
export const usePopup = () => {
  const context = useContext(PopupContext);
  if (!context) throw new Error("Context not initialized!");
  return context;
};

export default function PopupProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const showPopup = (msg: string, duration = 3000) => {
    if (visible || message) return;

    setMessage(msg);
    setVisible(true);

    setTimeout(() => setVisible(false), duration);
    setTimeout(() => setMessage(null), duration + 500);
  };

  return (
    <PopupContext.Provider value={{ showPopup }}>
      {children}
      <div className={`modal-popup ${visible ? "" : "hidden"}`}>{message}</div>
    </PopupContext.Provider>
  );
}
