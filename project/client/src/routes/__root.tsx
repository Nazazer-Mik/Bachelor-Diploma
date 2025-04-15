import {
  Outlet,
  createRootRoute,
  useLocation,
  useNavigate,
} from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import Header from "../components/Header";
import "../styles/root.scss";
import { useEffect } from "react";
import useAuthStore from "../store/authStore";
import "../styles/_colors.scss";
import useSettingsStore from "../store/settingsStore";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const navigate = useNavigate({ from: "/" });
  const location = useLocation().pathname;
  const checkAuth = useAuthStore((state) => state.checkAuth);
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);

  useEffect(() => {
    (async () => {
      let authed = false;
      const accessToken = localStorage.getItem("accessToken");

      if (accessToken) {
        authed = await checkAuth();
      }

      if (!authed && location !== "/login" && location !== "/registration") {
        await navigate({ to: "/login" });
      }
    })();
  }, []);

  return (
    <>
      <div className={`body-container ${darkMode ? "dark" : ""}`}>
        {!location.match(/login|registration|password/i) && <Header />}

        <div className="main-part-wrapper">
          <Outlet />
        </div>
      </div>

      {/* <TanStackRouterDevtools position="bottom-right" /> */}
    </>
  );
}
