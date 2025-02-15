import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authentication/registration")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/_authentication/registration"!</div>;
}
