import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

type settingsStoreState = {
  sidePanelMinimized: boolean;
  darkModeEnabled: boolean;
};

type settingsStoreAction = {
  setSidePanel: (status: boolean) => void;
  setDarkMode: (status: boolean) => void;
};

const useSettingsStore = create<settingsStoreState & settingsStoreAction>()(
  devtools(
    persist(
      (set, get) => ({
        sidePanelMinimized: false,
        darkModeEnabled: false,
        setSidePanel: (status) =>
          set((state) => ({ sidePanelMinimized: status })),
        setDarkMode: (status) => set((state) => ({ darkModeEnabled: status })),
      }),
      {
        name: "local-settings",
      }
    )
  )
);

export default useSettingsStore;
