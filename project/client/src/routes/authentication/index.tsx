import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/authentication/")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/authentication/"!</div>;
}
