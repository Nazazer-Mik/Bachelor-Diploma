import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { GroupMember } from "../models/group";
import "../styles/group.id.scss";
import TableButton from "../components/TableButton";
import { FaPlus } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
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
import { useDebounce } from "@uidotdev/usehooks";
import { usePopup } from "../CustomHooks/ModalPopup";
import CommonInput from "../components/CommonInput";
import { SimpleUser } from "../models/user";
import RemoveMemberWindow from "../components/GroupComponents/RemoveMemberWindow";
import useGroupsStore from "../store/groupsStore";
import AddMemberWindow from "../components/GroupComponents/AddMemberWindow";
import GroupHeader from "../components/GroupComponents/GroupHeader";
import FlowerIcon from "../components/SVG/FlowerIcon";
import PagePanel from "../components/PagePanel";
import DeleteGroupIcon from "../components/GroupComponents/DeleteGroupIcon";
import RemoveGroupWindow from "../components/GroupComponents/RemoveGroupWindow";
import useAuthStore from "../store/authStore";
import URLEncryption from "../services/url-encryption-service";
import { Checkbox, createTheme, ThemeProvider } from "@mui/material";
import useSettingsStore from "../store/settingsStore";

export const Route = createFileRoute("/groups/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const selfEmail = useAuthStore((state) => state.user?.email) || "";

  // PAGE CONFIGURATION
  const groupId = URLEncryption.decryptPart(Route.useParams().id, selfEmail);

  const members = useGroupsStore((state) => state.members);

  const pageOptions = useGroupsStore((state) => state.pageOptions);
  const setSearchterm = useGroupsStore((state) => state.setSearchterm);
  const setPage = useGroupsStore((state) => state.setPage);
  const memberSearchDebounced = useDebounce(pageOptions.searchTerm, 300);

  const fetchGroupData = useGroupsStore((state) => state.fetchGroupData);

  useEffect(() => {
    if (selfEmail) fetchGroupData(groupId);
  }, [pageOptions.currentPage, memberSearchDebounced, selfEmail]);

  // TABLE CONFIGURATION
  const [controlledTableSelectState, setControlledTableSelectState] = useState<{
    ids: string[];
  }>({
    ids: [],
  });
  const theme = useTheme([getTheme()]);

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

  // MODAL WINDOW STATES & CONFIGURATION
  const [createWindowOpen, setCreateWindowOpen] = useState(false);
  const addMemberSearch = useGroupsStore((state) => state.addMemberSearch);
  const fetchAvailableUsers = useGroupsStore(
    (state) => state.fetchAvailableUsers
  );
  const debouncedNewMemberSearch = useDebounce(addMemberSearch, 300);
  const setAddMemberSearch = useGroupsStore(
    (state) => state.setAddMemberSearch
  );

  const [selectedUsers, setSelectedUsers] = useState<Set<SimpleUser>>(
    new Set()
  );
  const [addOwners, setAddOwners] = useState(false);
  const { showPopup } = usePopup();

  useEffect(() => {
    if (selfEmail) fetchAvailableUsers(groupId);
  }, [debouncedNewMemberSearch, selfEmail]);

  // Closing ModalWindow and resetting all search attributes
  const closeModalWindow = () => {
    setCreateWindowOpen(false);
    setAddOwners(false);
    setAddMemberSearch("");
    setSelectedUsers(new Set());
  };

  // REMOVE MEMBER TOOLS
  const [removeWindowOpen, setRemoveWindowOpen] = useState(false);

  const removeUsersConfirm = () => {
    if (controlledTableSelectState.ids.length < 1) {
      showPopup("Please select members first.");
      return;
    }

    setRemoveWindowOpen(true);
  };

  // REMOVE GROUP TOOLS
  const [removeGroupWindowOpen, setRemoveGroupWindowOpen] = useState(false);

  // Checkbox Styles
  const darkMode = useSettingsStore((state) => state.darkModeEnabled);
  const checkBoxTheme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: {
        main: "#30638e",
      },
    },
  });

  return (
    <div className="group">
      <DeleteGroupIcon onClick={() => setRemoveGroupWindowOpen(true)} />
      <GroupHeader groupId={groupId} />
      <div className="control-panel">
        <TableButton
          innerIcon={<FaPlus />}
          innerText="Add Members"
          onClick={() => setCreateWindowOpen(true)}
          disabled={members.length === 0}
        />
        <TableButton
          innerIcon={<FaPlus />}
          innerText="Add Owners"
          onClick={() => {
            setCreateWindowOpen(true);
            setAddOwners(true);
          }}
          color="#30638e"
        />
        <TableButton
          innerIcon={<FaTrash />}
          innerText="Remove Users"
          onClick={removeUsersConfirm}
          color="#D1495B"
        />
        <CommonInput
          type="text"
          placeholder="Search..."
          value={pageOptions.searchTerm}
          onChange={setSearchterm}
        />
      </div>
      <div className="table-container">
        {members ? (
          members.length ? (
            <>
              <ThemeProvider theme={checkBoxTheme}>
                <Table data={{ nodes: members }} select={select} theme={theme}>
                  {(tableList: GroupMember[]) => (
                    <>
                      <Header>
                        <HeaderRow>
                          <HeaderCell stiff>
                            <Checkbox
                              size="small"
                              checked={select.state.all}
                              indeterminate={
                                !select.state.all && !select.state.none
                              }
                              onChange={select.fns.onToggleAll}
                            />
                          </HeaderCell>
                          {/* <HeaderCellSelect /> */}
                          <HeaderCell />
                          <HeaderCell>Full Name</HeaderCell>
                          <HeaderCell>Role</HeaderCell>
                          <HeaderCell>Membership</HeaderCell>
                        </HeaderRow>
                      </Header>

                      <Body>
                        {tableList?.map((item) => (
                          <Row key={item.id} item={item}>
                            <Cell stiff>
                              <Checkbox
                                size="small"
                                checked={select.state.ids.includes(item.id)}
                                onChange={() =>
                                  select.fns.onToggleById(item.id)
                                }
                              />
                            </Cell>
                            {/* <CellSelect item={item} /> */}
                            <Cell>{item.icon}</Cell>
                            <Cell>{item.name}</Cell>
                            <Cell>{item.role}</Cell>
                            <Cell>{item.owner ? "Owner" : "Member"}</Cell>
                          </Row>
                        ))}
                      </Body>
                    </>
                  )}
                </Table>
              </ThemeProvider>
              <PagePanel
                currentPage={pageOptions.currentPage}
                totalPages={pageOptions.totalPages}
                setPage={setPage}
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
      <AddMemberWindow
        groupId={groupId}
        open={createWindowOpen}
        addOwners={addOwners}
        closeModalWindow={closeModalWindow}
        selectedUsers={selectedUsers}
        setSelectedUsers={setSelectedUsers}
      />
      <RemoveMemberWindow
        selectedUsers={controlledTableSelectState.ids}
        setSelectedUsers={(val) => setControlledTableSelectState({ ids: val })}
        groupId={groupId}
        open={removeWindowOpen}
        setOpen={setRemoveWindowOpen}
      />
      <RemoveGroupWindow
        open={removeGroupWindowOpen}
        setOpen={setRemoveGroupWindowOpen}
        groupId={groupId}
      />
    </div>
  );
}
