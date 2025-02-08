import { Outlet, createRootRoute } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import Header from "../components/Header";
import "../styles/root.scss";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <div className="body-container">
        <Header />
        <Outlet />
      </div>

      {/* <TanStackRouterDevtools position="bottom-right" /> */}
    </>
  );
}
