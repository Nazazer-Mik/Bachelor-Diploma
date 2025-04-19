import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

type settingsStoreState = {
  sidePanelMinimized: boolean;
  darkModeEnabled: boolean;
  groupsView: "list" | "grid";
};

type settingsStoreAction = {
  setSidePanel: (status: boolean) => void;
  setDarkMode: (status: boolean) => void;
  setGroupsView: (status: "list" | "grid") => void;
};

const useSettingsStore = create<settingsStoreState & settingsStoreAction>()(
  devtools(
    persist(
      (set) => ({
        sidePanelMinimized: false,
        darkModeEnabled: false,
        groupsView: "list",
        setSidePanel: (status) =>
          set((state) => ({ sidePanelMinimized: status })),
        setDarkMode: (status) => set((state) => ({ darkModeEnabled: status })),
        setGroupsView: (status) => set((state) => ({ groupsView: status })),
      }),
      {
        name: "local-settings",
      }
    )
  )
);

export default useSettingsStore;
