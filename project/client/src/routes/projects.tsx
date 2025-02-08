import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: ProjectsComponent,
});

function ProjectsComponent() {
  return (
    <div className="p-2">
      <h3>Welcome to Projects Page!</h3>
    </div>
  );
}
