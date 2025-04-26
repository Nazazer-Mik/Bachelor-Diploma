import React, { createContext, ReactNode, useContext, useState } from "react";
import ReactDom from "react-dom";
import "./styles.scss";
import useSettingsStore from "../../store/settingsStore";

const colors = {
  info: "#42b4d0",
  error: "#d1495b",
  success: "#00bd9d",
};

type Mode = "info" | "error" | "success";

type Shade = "light" | "dark";

type PopupContextType = {
  showPopup: (
    message: string,
    mode?: Mode,
    shade?: Shade,
    duration?: number
  ) => void;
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
  const [bgColor, setBgColor] = useState("#42b4d0");
  const [shadeColor, setShadeColor] = useState<Shade>("light");
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);

  const showPopup = (
    msg: string,
    mode: Mode = "info",
    shade: Shade = "light",
    duration = 3000
  ) => {
    if (visible || message) return;

    setBgColor(colors[mode]);
    setMessage(msg);
    setVisible(true);
    setShadeColor(shade);

    setTimeout(() => setVisible(false), duration);
    setTimeout(() => setMessage(null), duration + 500);
  };

  return (
    <PopupContext.Provider value={{ showPopup }}>
      {children}
      <div
        className={`modal-popup ${visible ? "" : "hidden"} ${darkMode ? "dark" : ""} shade-${shadeColor}`}
        style={{ backgroundColor: bgColor }}
      >
        {message}
      </div>
    </PopupContext.Provider>
  );
}
