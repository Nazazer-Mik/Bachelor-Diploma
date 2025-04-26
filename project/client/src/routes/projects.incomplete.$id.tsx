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
import { GroupMember } from "../models/group";
import PagePanel from "../components/PagePanel";
import FlowerIcon from "../components/SVG/FlowerIcon";
import UserIcon from "../components/SVG/UserIcon";
import {
  useRowSelect,
  HeaderCellSelect,
  CellSelect,
  SelectTypes,
} from "@table-library/react-table-library/select";
import { Action, State } from "@table-library/react-table-library/types/common";
import { useTheme } from "@table-library/react-table-library/theme";
import { getTheme } from "@table-library/react-table-library/baseline";
import {
  Table,
  Header,
  HeaderRow,
  HeaderCell,
  Body,
  Row,
  Cell,
} from "@table-library/react-table-library/table";
import CommonInput from "../components/CommonInput";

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

    // Temporary measure until user icons are stored
    const membersWithIcons = (res.data as ProjectMember[]).map((m) => ({
      ...m,
      icon: <UserIcon />,
    }));

    setMembers(membersWithIcons);
  };

  useEffect(() => {
    const fetchData = async () => {
      await fetchProject();
      await fetchMembers();
    };
    fetchData();
  }, [selfEmail]);

  // TABLE CONFIGURATION
  const [controlledTableSelectState, setControlledTableSelectState] = useState<{
    ids: string[];
  }>({
    ids: [],
  });
  const theme = useTheme([
    getTheme(),
    {
      Table: `
        --data-table-library_grid-template-columns:  0.1fr 0.1fr 1fr 1fr;
      `,
    },
  ]);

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
        <div className="members-page">
          {members ? (
            members.length ? (
              <>
                <Table data={{ nodes: members }} select={select} theme={theme}>
                  {(tableList: ProjectMember[]) => (
                    <>
                      <Header>
                        <HeaderRow>
                          <HeaderCellSelect />
                          <HeaderCell />
                          <HeaderCell>Full Name</HeaderCell>
                          <HeaderCell>Power</HeaderCell>
                        </HeaderRow>
                      </Header>

                      <Body>
                        {tableList?.map((item) => (
                          <Row key={item.id} item={item}>
                            <CellSelect item={item} />
                            <Cell>{item.icon}</Cell>
                            <Cell>{item.name}</Cell>
                            <Cell>
                              <CommonInput
                                type="number"
                                value={String(item.weight)}
                                onChange={() => {}}
                              />
                            </Cell>
                          </Row>
                        ))}
                      </Body>
                    </>
                  )}
                </Table>
                <PagePanel currentPage={1} totalPages={1} setPage={() => {}} />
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
        <PreparationProjectControls onPublish={() => {}} onDelete={() => {}} />
      </div>
    </div>
  );
}
