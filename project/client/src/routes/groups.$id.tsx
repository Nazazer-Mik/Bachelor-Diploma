import { createFileRoute } from "@tanstack/react-router";
import { ReactNode, useEffect, useState } from "react";
import $api from "../http/axios-client";
import { Group, GroupData, GroupMember } from "../models/group";
import "../styles/group.id.scss";
import DateExtended from "../ModifiedClasses/DateExtended";
import TableButton from "../components/TableButton";
import { FaPlus } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
import UserIcon from "../components/UserIcon";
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
import { ModalWindow } from "../components/ModalWindow";
import HoveringInput from "../components/HoveringInput";
import { useDebounce } from "@uidotdev/usehooks";
import { usePopup } from "../CustomHooks/ModalPopup";
import { AxiosError } from "axios";
import CommonInput from "../components/CommonInput";
import { SimpleUser } from "../models/user";
import SelectedUser from "../components/GroupComponents/SelectedUser";
import AvailableUserLine from "../components/GroupComponents/AvaliableUserLine";
import RemoveMemberWindow from "../components/GroupComponents/RemoveMemberWindow";
import useGroupsStore from "../store/groupsStore";

export const Route = createFileRoute("/groups/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  // PAGE CONFIGURATION
  const groupId = Route.useParams().id;
  const groupData = useGroupsStore((state) => state.groupData);
  const members = useGroupsStore((state) => state.members);
  const availableUsers = useGroupsStore((state) => state.availableUsers);

  const fetchGroupData = useGroupsStore((state) => state.fetchGroupData);
  const fetchAvailableUsers = useGroupsStore(
    (state) => state.fetchAvailableUsers
  );

  useEffect(() => {
    fetchGroupData(groupId);
  }, []);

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

  const theme = useTheme([getTheme()]);

  // MODAL WINDOW STATES & CONFIGURATION
  const [createWindowOpen, setCreateWindowOpen] = useState(false);

  const addMemberSearch = useGroupsStore((state) => state.addMemberSearch);
  const debouncedNewMemberSearch = useDebounce(addMemberSearch, 300);
  const setAddMemberSearch = useGroupsStore(
    (state) => state.setAddMemberSearch
  );

  const [selectedUsers, setSelectedUsers] = useState<Set<SimpleUser>>(
    new Set()
  );
  const [addOwners, setAddOwners] = useState(false);
  const { showPopup } = usePopup();

  // When user is selected, but customer is trying to do it again
  // the SelectedUser will glow to indicate that the person is already selected.
  // Contains array of double selected items (IDs).
  const [doubleSelectedUsers, setDoubleSelectedUsers] = useState<string[]>([]);

  const selectUser = (u: SimpleUser) => {
    if (selectedUsers.has(u) && !doubleSelectedUsers.includes(u.id)) {
      setDoubleSelectedUsers((prev) => [...prev, u.id]);
      setTimeout(() => {
        setDoubleSelectedUsers((prev) => prev.filter((id) => u.id !== id));
      }, 1500); // Racing condition
      return;
    } else {
      selectedUsers.size < 10
        ? setSelectedUsers(new Set([...selectedUsers, u]))
        : showPopup("Please add 10 users at a time!");
    }
  };

  // // MODAL WINDOW STATES & CONFIGURATION - INTERNAL
  useEffect(() => {
    fetchAvailableUsers(groupId, debouncedNewMemberSearch);
  }, [debouncedNewMemberSearch]);

  // Closing ModalWindow and resetting all search attributes
  const closeModalWindow = () => {
    setCreateWindowOpen(false);
    setAddOwners(false);
    setAddMemberSearch("");
    setSelectedUsers(new Set());
  };

  // ModalWindow OK POST
  const addUsers = async () => {
    try {
      const uids = [...selectedUsers].map((u) => u.id);
      if (uids.length < 1) {
        closeModalWindow();
        return;
      }

      // Privileges here specify which privileges should new members have
      await $api.post(`/groups/${groupId}/members`, {
        users: uids,
        privileges: addOwners,
      });

      closeModalWindow();

      await fetchGroupData(groupId);
      await fetchAvailableUsers(groupId, debouncedNewMemberSearch);
    } catch (e) {
      if (e instanceof AxiosError) {
        if (e.status === 403 && e.response?.data.message === "LowPermissions") {
          showPopup(
            "Oops! Looks like you don't have permission to do this...",
            "error"
          );
        }
      } else {
        console.log(e);
      }
    }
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

  return (
    <div className="group">
      <div className="group-header">
        <h1>{groupData?.name}</h1>
        <div className="stats-panel">
          <p>Group</p>
          <div className="divider" />
          <p>Members: &nbsp; {groupData?.membersNumber}</p>
          <div className="divider" />
          <p>Owners: &nbsp; {groupData?.ownersNumber}</p>
          <div className="divider" />
          <p>Last Modified: &nbsp; {groupData?.lastModified}</p>
        </div>
        <div className="description">
          <h3>Description:</h3>
          <p>{groupData?.description}</p>
        </div>
      </div>
      <div className="control-panel">
        <TableButton
          innerIcon={<FaPlus />}
          innerText="Add Users"
          onClick={() => setCreateWindowOpen(true)}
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
          value=""
          onChange={(s) => {}}
        />
      </div>
      <div className="table-container">
        {members ? (
          <Table data={{ nodes: members }} select={select} theme={theme}>
            {(tableList: GroupMember[]) => (
              <>
                <Header>
                  <HeaderRow>
                    <HeaderCellSelect />
                    <HeaderCell />
                    <HeaderCell>Full Name</HeaderCell>
                    <HeaderCell>Role</HeaderCell>
                    <HeaderCell>Membership</HeaderCell>
                  </HeaderRow>
                </Header>

                <Body>
                  {tableList.map((item) => (
                    <Row key={item.id} item={item}>
                      <CellSelect item={item} />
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
        ) : (
          <p>Loading...</p>
        )}
      </div>
      <ModalWindow
        open={createWindowOpen}
        onClose={closeModalWindow}
        onSubmit={addUsers}
        title={`Add more ${addOwners ? "owners" : "members"}`}
        type="form"
      >
        <HoveringInput
          type="text"
          placeholder="Start typing name..."
          value={addMemberSearch}
          onChange={setAddMemberSearch}
        />
        <div className="group-selected-users">
          {[...selectedUsers].map((u) => (
            <SelectedUser
              key={u.name}
              user={u}
              onClick={() =>
                setSelectedUsers(
                  new Set([...selectedUsers].filter((f) => f.id !== u.id))
                )
              }
              glow={doubleSelectedUsers.includes(u.id)}
            />
          ))}
        </div>
        {availableUsers && (
          <div className="group-user-search-list">
            {availableUsers?.map((u) => (
              <AvailableUserLine
                key={u.name}
                user={u}
                onClick={() => selectUser(u)}
              />
            ))}
          </div>
        )}
      </ModalWindow>
      <RemoveMemberWindow
        selectedUsers={controlledTableSelectState.ids}
        setSelectedUsers={(val) => setControlledTableSelectState({ ids: val })}
        groupId={groupId}
        open={removeWindowOpen}
        setOpen={setRemoveWindowOpen}
        debouncedNewMemberSearch={debouncedNewMemberSearch}
      />
    </div>
  );
}
