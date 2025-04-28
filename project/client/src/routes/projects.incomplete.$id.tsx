import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import $api from "../http/axios-client";
import URLEncryption from "../services/url-encryption-service";
import useAuthStore from "../store/authStore";
import "../styles/projects.incomplete.id.scss";
import { ProjectFull, ProjectMember } from "../models/project";
import DateExtended from "../ModifiedClasses/DateExtended";
import PreparationMovableWindow from "../components/ProjectComponents/PreparationMovableWindow";
import PreparationControlPanel from "../components/ProjectComponents/PreparationControlPanel";
import PreparationProjectControls from "../components/ProjectComponents/PreparationProjectControls";
import PagePanel from "../components/PagePanel";
import FlowerIcon from "../components/SVG/FlowerIcon";
import UserIcon from "../components/SVG/UserIcon";
import {
  useRowSelect,
  SelectTypes,
} from "@table-library/react-table-library/select";
import { Action, State } from "@table-library/react-table-library/types/common";
import PreparationTable from "../components/ProjectComponents/PreparationTable";
import { useDebounce } from "@uidotdev/usehooks";
import { usePopup } from "../CustomHooks/ModalPopup";
import PreparationRemoveMemberWindow from "../components/ProjectComponents/PreparationRemoveMemberWindow";
import SelectionWindow, { SimpleEntity } from "../components/SelectionWindow";
import PreparationRemoveProjectWindow from "../components/ProjectComponents/PreparationRemoveProjectWindow";

export const Route = createFileRoute("/projects/incomplete/$id")({
  component: RouteComponent,
});

interface TableConfigType {
  page: number;
  totalPages: number;
  membersByPage: number | null;
  search: string;
}

function RouteComponent() {
  const navigate = useNavigate({ from: "/projects/incomplete/$id" });
  const [projectData, setProjectData] = useState<ProjectFull>();
  const [members, setMembers] = useState<ProjectMember[]>();

  const selfEmail = useAuthStore((state) => state.user?.email) || "";
  const projectId = URLEncryption.decryptPart(Route.useParams().id, selfEmail);

  const membersComponent = useRef<HTMLDivElement>(null);
  const { showPopup } = usePopup();

  const fetchProject = async () => {
    if (!selfEmail || !projectId) return;

    const res = await $api.get(`/projects/${projectId}`);
    setProjectData({
      ...res.data,
      startDate: new DateExtended(res.data.startDate),
      endDate: new DateExtended(res.data.endDate),
    });
  };

  const fetchMembers = async (tbCfg: TableConfigType) => {
    if (!selfEmail) return;

    const res = await $api.get(`/projects/${projectId}/members`, {
      params: {
        pageNumber: tbCfg.page,
        pageSize: tbCfg.membersByPage,
        search: tbCfg.search,
      },
    });

    // Temporary measure until user icons are stored
    const membersWithIcons = (res.data.members as ProjectMember[]).map((m) => ({
      ...m,
      icon: <UserIcon />,
    }));

    setMembers(membersWithIcons);
    setTableConfig((state) => ({ ...state, totalPages: res.data.totalPages }));
  };

  // TABLE CONFIGURATION
  const [controlledTableSelectState, setControlledTableSelectState] = useState<{
    ids: string[];
  }>({
    ids: [],
  });

  const select = useRowSelect(
    { nodes: members ? members : [] },
    {
      state: controlledTableSelectState,
      onChange: (action: Action, state: State) =>
        setControlledTableSelectState({ ids: state.ids }),
    },
    {
      rowSelect: SelectTypes.MultiSelect,
      buttonSelect: SelectTypes.MultiSelect,
    }
  );

  // TABLE - Page settings
  const countMembersByPage = () => {
    const tableComponent = membersComponent.current;
    const pageHeight = tableComponent!.getBoundingClientRect().height;
    const lineHeight = 80; // 40px SVG + 2*20px padding
    return Math.floor(pageHeight / lineHeight - 3); // first line is heading, last line is page panel
  };

  const [tableConfig, setTableConfig] = useState<TableConfigType>({
    page: 1,
    totalPages: 1,
    membersByPage: null,
    search: "",
  });
  const searchDebounced = useDebounce(tableConfig.search, 300);

  useEffect(() => {
    if (membersComponent.current) {
      const membersByPage = countMembersByPage();
      setTableConfig((state) => ({ ...state, membersByPage }));
    }
  }, [membersComponent.current?.getBoundingClientRect().height]);

  useEffect(() => {
    fetchProject();
  }, [selfEmail]);

  useEffect(() => {
    if (tableConfig.membersByPage !== null) fetchMembers(tableConfig);
  }, [selfEmail, tableConfig.page, tableConfig.membersByPage, searchDebounced]);

  // REMOVE MEMBER CONFIG
  const [removeWindowOpen, setRemoveWindowOpen] = useState(false);

  const checkRemoveSelected = () => {
    if (controlledTableSelectState.ids.length) {
      setRemoveWindowOpen(true);
    } else {
      showPopup("Please select members first.", "info", "dark");
    }
  };

  // ADD MEMBER CONFIG
  const [addWindowOpen, setAddWindowOpen] = useState(false);

  const fetchAvailableUsers = async (search: string) => {
    if (!projectId) return [];

    const res = await $api.get(`/projects/${projectId}/available-users`, {
      params: { search },
    });

    return res.data as SimpleEntity[];
  };

  // REMOVE PROJECT CONFIG
  const [rmProjectWindowOpen, setRmProjectWindowOpen] = useState(false);

  // PUBLISH
  const publishProject = async () => {
    try {
      await $api.post(`/projects/${projectId}/publish`);
      showPopup("Project published successfully!", "success");
      navigate({ to: "/projects" });
    } catch (e) {
      console.log(e);
      showPopup("Unknown exception occured!", "error");
    }
  };

  return (
    <div className="project-incomplete-container">
      <PreparationMovableWindow projectData={projectData} />
      <div className="page-bones">
        <PreparationControlPanel
          onAddParticipants={() => setAddWindowOpen(true)}
          onRemoveParticipants={checkRemoveSelected}
          searchValue={tableConfig.search}
          searchOnChange={(search) =>
            setTableConfig((state) => ({ ...state, search }))
          }
        />
        <div className="members-page" ref={membersComponent}>
          {members ? (
            members.length ? (
              <>
                <PreparationTable
                  projectId={projectId}
                  members={members}
                  select={select}
                />
                <PagePanel
                  currentPage={tableConfig.page}
                  totalPages={tableConfig.totalPages}
                  setPage={(page) =>
                    setTableConfig((state) => ({ ...state, page }))
                  }
                />
              </>
            ) : (
              <div className="no-members">
                <div>No members here so far...</div>
                <FlowerIcon />
              </div>
            )
          ) : (
            <p>Loading...</p>
          )}
        </div>
        <PreparationProjectControls
          onPublish={publishProject}
          onDelete={() => setRmProjectWindowOpen(true)}
        />
      </div>
      <PreparationRemoveMemberWindow
        open={removeWindowOpen}
        setOpen={setRemoveWindowOpen}
        setSelect={setControlledTableSelectState}
        fetchMembers={() => fetchMembers(tableConfig)}
        projectId={projectId}
        selectedIds={controlledTableSelectState.ids}
      />
      <SelectionWindow
        objectId={projectId}
        title="Add project members"
        open={addWindowOpen}
        onClose={() => {
          setAddWindowOpen(false);
          fetchMembers(tableConfig);
        }}
        fetchAvailableUsers={fetchAvailableUsers}
        onSubmitURL={`/projects/${projectId}/members`}
      />
      <PreparationRemoveProjectWindow
        projectId={projectId}
        open={rmProjectWindowOpen}
        setOpen={setRmProjectWindowOpen}
      />
    </div>
  );
}
