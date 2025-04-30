import { createFileRoute } from "@tanstack/react-router";
import $api from "../http/axios-client";
import URLEncryption from "../services/url-encryption-service";
import { useEffect, useState } from "react";
import useAuthStore from "../store/authStore";
import { ProjectFull } from "../models/project";

export const Route = createFileRoute("/projects/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const selfEmail = useAuthStore((state) => state.user?.email) || "";
  const projectId = URLEncryption.decryptPart(Route.useParams().id, selfEmail);
  const [project, setProject] = useState<ProjectFull>();

  const fetchProject = async () => {
    if (!selfEmail) return;

    const res = await $api.get(`/projects/${projectId}`);
    setProject(res.data);
  };

  useEffect(() => {
    fetchProject();
  }, [selfEmail]);

  switch (project?.status) {
    case "preparation":
      return <p>prep</p>;
    default:
      return <p>Loading...</p>;
  }
}
