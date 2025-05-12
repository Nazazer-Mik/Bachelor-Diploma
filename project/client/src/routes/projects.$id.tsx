import { createFileRoute } from "@tanstack/react-router";
import $api from "../http/axios-client";
import URLEncryption from "../services/url-encryption-service";
import { useEffect, useState } from "react";
import useAuthStore from "../store/authStore";
import { ProjectFullId } from "../models/project";
import PreparationProjectPage from "../components/ProjectComponents/Preparation/Page";
import DateExtended from "../ModifiedClasses/DateExtended";
import AssessmentProjectPage from "../components/ProjectComponents/Assessment/Page";
import UpcomingProjectPage from "../components/ProjectComponents/Upcoming/Page";
import PageManager from "../components/ProjectComponents/Preparation/PageManager";
import PageOptions from "../components/ProjectComponents/Preparation/PageOptions";
import VotingProjectPage from "../components/ProjectComponents/Voting/Page";

export const Route = createFileRoute("/projects/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const selfEmail = useAuthStore((state) => state.user?.email) || "";
  const projectId = URLEncryption.decryptPart(Route.useParams().id, selfEmail);
  const [projectData, setProjectData] = useState<ProjectFullId>();

  const fetchProject = async () => {
    if (!selfEmail) return;

    const res = await $api.get(`/projects/${projectId}`);
    setProjectData({
      ...res.data,
      startDate: new DateExtended(res.data.startDate),
      endDate: new DateExtended(res.data.endDate),
      id: projectId,
    });
  };

  useEffect(() => {
    fetchProject();
  }, [selfEmail]);

  switch (projectData?.status) {
    case "preparation":
      return <PreparationProjectPage project={projectData} />;
    case "ongoing":
      return <UpcomingProjectPage project={projectData} />;
    case "upcoming":
      return <UpcomingProjectPage project={projectData} />;
    case "assessment":
      return <AssessmentProjectPage project={projectData} />;
    case "reviewed":
      return <AssessmentProjectPage project={projectData} disabled={true} />;
    case "voting":
      return <VotingProjectPage project={projectData} />;
    case "voted":
      return <VotingProjectPage project={projectData} disabled={true} />;
    default:
      return <p>Loading...</p>;
  }
}
