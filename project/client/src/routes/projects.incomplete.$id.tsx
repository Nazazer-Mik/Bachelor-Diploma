import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import $api from "../http/axios-client";
import URLEncryption from "../services/url-encryption-service";
import useAuthStore from "../store/authStore";
import "../styles/projects.incomplete.id.scss";
import { ProjectFull } from "../models/project";
import DateExtended from "../ModifiedClasses/DateExtended";
import PreparationHeader from "../components/ProjectComponents/PreparationHeader";
import TableButton from "../components/TableButton";
import { FaCloudUploadAlt, FaPlus, FaTrash } from "react-icons/fa";
import CommonInput from "../components/CommonInput";
import { Table } from "@table-library/react-table-library/table/Table";
import { GroupMember } from "../models/group";
import Header from "../components/Header";
import { HeaderRow, Row } from "@table-library/react-table-library/table/Row";
import { HeaderCellSelect } from "@table-library/react-table-library/select/HeaderCellSelect";
import {
  Cell,
  HeaderCell,
} from "@table-library/react-table-library/table/Cell";
import { Body } from "@table-library/react-table-library/table/Body";
import { CellSelect } from "@table-library/react-table-library/select/CellSelect";
import PagePanel from "../components/PagePanel";
import { RxCross2 } from "react-icons/rx";
import { IoClose } from "react-icons/io5";
import PreparationMovableWindow from "../components/ProjectComponents/PreparationMovableWindow";
import PreparationControlPanel from "../components/ProjectComponents/PreparationControlPanel";
import PreparationProjectControls from "../components/ProjectComponents/PreparationProjectControls";

export const Route = createFileRoute("/projects/incomplete/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const [projectData, setProjectData] = useState<ProjectFull>();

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

  useEffect(() => {
    fetchProject();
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
