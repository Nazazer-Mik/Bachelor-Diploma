import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import $api from "../http/axios-client";
import URLEncryption from "../services/url-encryption-service";
import useAuthStore from "../store/authStore";
import "../styles/projects.incomplete.id.scss";
import { ProjectFull, ProjectMember } from "../models/project";
import DateExtended from "../ModifiedClasses/DateExtended";
import PreparationMovableWindow from "../components/ProjectComponents/PreparationMovableWindow";
import PreparationControlPanel from "../components/ProjectComponents/PreparationControlPanel";
import PreparationProjectControls from "../components/ProjectComponents/PreparationProjectControls";

export const Route = createFileRoute("/projects/incomplete/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const [projectData, setProjectData] = useState<ProjectFull>();
  const [members, setMembers] = useState<ProjectMember[]>();

  const selfEmail = useAuthStore((state) => state.user?.email) || "";
  const projectId = URLEncryption.decryptPart(Route.useParams().id, selfEmail);

  const fetchProject = async () => {
    if (!selfEmail || !projectId) return;

    const res = await $api.get(`/projects/${projectId}`);
    setProjectData({
      ...res.data,
      startDate: new DateExtended(res.data.startDate),
      endDate: new DateExtended(res.data.endDate),
    });
  };

  const fetchMembers = async () => {
    if (!selfEmail) return;

    const res = await $api.get(`/projects/${projectId}/members`);
    setMembers(res.data);
  };

  useEffect(() => {
    const fetchData = async () => {
      await fetchProject();
      await fetchMembers();
    };
    fetchData();
  }, [selfEmail]);

  return (
    <div className="project-incomplete-container">
      <PreparationMovableWindow projectData={projectData} />
      <div className="page-bones">
        <PreparationControlPanel
          onAddParticipants={() => {}}
          onRemoveParticipants={() => {}}
          searchValue=""
          searchOnChange={() => {}}
        />
        <div className="members-page">//</div>
        <PreparationProjectControls onPublish={() => {}} onDelete={() => {}} />
      </div>
    </div>
  );
}
