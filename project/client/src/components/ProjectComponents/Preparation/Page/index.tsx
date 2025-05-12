import { ProjectFullId, ProjectMember } from "../../../../models/project";
import "./styles.scss";
import { useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  useRowSelect,
  SelectTypes,
} from "@table-library/react-table-library/select";
import { Action, State } from "@table-library/react-table-library/types/common";
import { useDebounce } from "@uidotdev/usehooks";
import { usePopup } from "../../../../CustomHooks/ModalPopup";
import $api from "../../../../http/axios-client";
import UserIcon from "../../../SVG/UserIcon";
import SelectionWindow, { SimpleEntity } from "../../../SelectionWindow";
import PreparationMovableWindow from "../PreparationMovableWindow";
import PreparationControlPanel from "../PreparationControlPanel";
import PreparationTable from "../PreparationTable";
import PagePanel from "../../../PagePanel";
import PreparationProjectControls from "../PreparationProjectControls";
import PreparationRemoveMemberWindow from "../PreparationRemoveMemberWindow";
import PreparationRemoveProjectWindow from "../PreparationRemoveProjectWindow";
import PlaceholderWrapper from "../../../PlaceholderWrapper";
import PageManager from "../PageManager";
import PageOptions from "../PageOptions";

interface TableConfigType {
  page: number;
  totalPages: number;
  membersByPage: number | null;
  search: string;
}

interface Props {
  project: ProjectFullId;
}

export default function PreparationProjectPage({ project }: Props) {
  const [pageNumber, setPageNumber] = useState(0);

  const navigate = useNavigate({ from: "/projects/incomplete/$id" });
  const [members, setMembers] = useState<ProjectMember[]>();

  const membersComponent = useRef<HTMLDivElement>(null);
  const { showPopup } = usePopup();

  const fetchMembers = async (tbCfg: TableConfigType) => {
    if (!project.id) return;

    const res = await $api.get(`/projects/${project.id}/members`, {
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
    if (tableComponent) {
      const pageHeight = tableComponent.getBoundingClientRect().height;
      const lineHeight = 80; // 40px SVG + 2*20px padding
      return Math.floor(pageHeight / lineHeight - 3); // first line is heading, last line is page panel
    } else {
      return 1;
    }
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
  }, [membersComponent.current?.getBoundingClientRect().height, pageNumber]);

  useEffect(() => {
    if (tableConfig.membersByPage !== null) fetchMembers(tableConfig);
  }, [
    project.id,
    tableConfig.page,
    tableConfig.membersByPage,
    searchDebounced,
  ]);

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
    if (!project.id) return [];

    const res = await $api.get(`/projects/${project.id}/available-users`, {
      params: { search },
    });

    return res.data as SimpleEntity[];
  };

  // REMOVE PROJECT CONFIG
  const [rmProjectWindowOpen, setRmProjectWindowOpen] = useState(false);

  // PUBLISH
  const publishProject = async () => {
    try {
      if (members && members?.length < 2) {
        showPopup("Please select at least 2 members first.", "error", "dark");
        return;
      }

      const options = (await $api.get(`/projects/${project.id}/options`)).data;
      if (options.length < 2) {
        showPopup("Please create at least 2 project options.", "error", "dark");
        return;
      }

      await $api.post(`/projects/${project.id}/publish`);
      showPopup("Project published successfully!", "success", "dark");
      navigate({ to: "/projects" });
    } catch (e) {
      console.log(e);
      showPopup("Unknown exception occured!", "error");
    }
  };

  const membersTable = (
    <>
      {members ? (
        <PlaceholderWrapper itemName="members" contentArray={members}>
          <>
            <PreparationTable
              projectId={project.id}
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
        </PlaceholderWrapper>
      ) : (
        <p>Loading...</p>
      )}
    </>
  );

  // OPTION PAGE CONFIG
  const [optionWindowOpen, setOptionWindowOpen] = useState(false);

  return (
    <div className="project-incomplete-container">
      <PreparationMovableWindow projectData={project} />
      <div className="page-bones">
        <PreparationControlPanel
          onAddParticipants={() => setAddWindowOpen(true)}
          onRemoveParticipants={checkRemoveSelected}
          searchValue={tableConfig.search}
          searchOnChange={(search) =>
            setTableConfig((state) => ({ ...state, search }))
          }
          pageNumber={pageNumber}
          onOptionCreate={() => setOptionWindowOpen(true)}
        />

        <div className="members-page" ref={membersComponent}>
          <PageManager
            pageNumber={pageNumber}
            pages={[
              membersTable,
              <PageOptions
                project={project}
                open={optionWindowOpen}
                setOpen={setOptionWindowOpen}
              />,
            ]}
          />
        </div>

        <PreparationProjectControls
          onPublish={publishProject}
          onDelete={() => setRmProjectWindowOpen(true)}
          pageNumber={pageNumber}
          setPageNumber={setPageNumber}
        />
      </div>
      <PreparationRemoveMemberWindow
        open={removeWindowOpen}
        setOpen={setRemoveWindowOpen}
        setSelect={setControlledTableSelectState}
        fetchMembers={() => fetchMembers(tableConfig)}
        projectId={project.id}
        selectedIds={controlledTableSelectState.ids}
      />
      <SelectionWindow
        objectId={project.id}
        title="Add project members"
        open={addWindowOpen}
        onClose={() => {
          setAddWindowOpen(false);
          fetchMembers(tableConfig);
        }}
        fetchAvailableUsers={fetchAvailableUsers}
        onSubmitURL={`/projects/${project.id}/members`}
      />
      <PreparationRemoveProjectWindow
        projectId={project.id}
        open={rmProjectWindowOpen}
        setOpen={setRmProjectWindowOpen}
      />
    </div>
  );
}
