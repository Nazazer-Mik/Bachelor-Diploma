import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <button type="button" onClick={() => console.log("ok")}>
        Whatever
      </button>
    </div>
  );
}
