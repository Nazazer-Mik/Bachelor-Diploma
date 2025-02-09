import { Outlet, createRootRoute, useLocation } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/router-devtools";
import Header from "../components/Header";
import "../styles/root.scss";

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  const location = useLocation().pathname;

  return (
    <>
      <div className="body-container">
        {/* Use conditional rendering for auth pages */}
        <Header />
        <div className="main-part-wrapper">
          <Outlet />
        </div>
      </div>

      {/* <TanStackRouterDevtools position="bottom-right" /> */}
    </>
  );
}
