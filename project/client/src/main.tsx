import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import PopupProvider from "./CustomHooks/ModalPopup";

// import { HeroUIProvider } from "@heroui/react";
//
// Set up a Router instance
const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

// Register things for typesafety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById("app")!;

if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    // <HeroUIProvider>
    <PopupProvider>
      <RouterProvider router={router} />
    </PopupProvider>
    // </HeroUIProvider>
  );
}
