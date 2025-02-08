import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/reporting")({
  component: RouteComponent,
});

function RouteComponent() {
  return <div>Hello "/reporting"!</div>;
}
