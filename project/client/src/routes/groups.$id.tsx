import { createFileRoute } from "@tanstack/react-router";
import { ReactNode, useEffect, useState } from "react";
import $api from "../http/axios-client";
import { Group } from "../models/group";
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
import { IoIosCloseCircleOutline } from "react-icons/io";
import { usePopup } from "../CustomHooks/ModalPopup";
import { AxiosError } from "axios";
import CommonInput from "../components/CommonInput";

interface SimpleUser {
  id: string;
  name: string;
  avatar: ReactNode;
}

interface GroupMember {
  id: number;
  icon: ReactNode;
  name: string;
  role: string;
  owner: boolean;
}

interface GroupData extends Group {
  ownersNumber: number;
  lastModified: string;
}

// Small Components for ModalWindow

interface UserComponentProps {
  user: SimpleUser;
  onClick: () => void;
}

function SelectedUser({
  user,
  onClick,
  glow,
}: UserComponentProps & { glow: boolean }) {
  return (
    <div
      className={`selected-user ${glow ? "glow" : ""}`}
      key={user.id}
      onClick={onClick}
    >
      <div className="name">{user.name}</div>
      <div className="cross">
        <IoIosCloseCircleOutline />
      </div>
    </div>
  );
}

function UserLine({ user, onClick }: UserComponentProps) {
  return (
    <div className="user-line" key={user.id} onClick={onClick}>
      <div className="avatar">{user.avatar}</div>
      <div className="name">{user.name}</div>
    </div>
  );
}

export const Route = createFileRoute("/groups/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  // PAGE CONFIGURATION
  const groupId = Route.useParams().id;
  const [groupData, setGroupData] = useState<GroupData>();
  const [members, setMembers] = useState<GroupMember[]>();

  const fetchGroupData = async () => {
    const res = (await $api.get(`/groups/${groupId}`)).data;
    const lastModifiedRaw = new DateExtended(res.lastModified);
    const lastModified =
      lastModifiedRaw.buildStringTime() +
      ", " +
      lastModifiedRaw.buildStringDate();

    // Temporary measure until user icons are stored
    const membersWithIcons = (res.members as GroupMember[]).map((m) => ({
      ...m,
      icon: <UserIcon />,
    }));
    setGroupData({
      ...res,
      id: groupId,
      lastModified,
    });
    setMembers(membersWithIcons);
  };

  useEffect(() => {
    fetchGroupData();
  }, []);

  // TABLE CONFIGURATION
  const [controlledTableSelectState, setControlledTableSelectState] = useState({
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
  const [addMemberSearch, setAddMemberSearch] = useState("");
  const debouncedNewMemberSearch = useDebounce(addMemberSearch, 300);
  const [availableUsers, setAvailableUsers] = useState<SimpleUser[]>();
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
  const fetchAvailableUsers = async () => {
    const availableUsers = (
      await $api.get(`/groups/${groupId}/not-members`, {
        params: {
          search: debouncedNewMemberSearch,
        },
      })
    ).data;

    // Temporary measure
    const usersWithIcons = (availableUsers.users as SimpleUser[]).map((u) => ({
      ...u,
      avatar: <UserIcon />,
    }));

    setAvailableUsers(usersWithIcons);
  };

  useEffect(() => {
    fetchAvailableUsers();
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

      await fetchGroupData();
      await fetchAvailableUsers();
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

  // REMOVE MEMBERS FUNCTIONALITY
  const [removeWindowOpen, setRemoveWindowOpen] = useState(false);

  const removeUsersConfirm = () => {
    const userIds = select.state.ids as string[];
    if (userIds.length < 1) {
      showPopup("Please select members first.");
      return;
    }

    setRemoveWindowOpen(true);
  };

  const processRemoveUsers = async () => {
    try {
      const userIds = select.state.ids as string[];

      await $api.delete(`/groups/${groupId}/members`, {
        data: { userIds },
      });

      setRemoveWindowOpen(false);
      setControlledTableSelectState({ ids: [] });
      await fetchGroupData();
      await fetchAvailableUsers();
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
              <UserLine key={u.name} user={u} onClick={() => selectUser(u)} />
            ))}
          </div>
        )}
      </ModalWindow>
      <ModalWindow
        open={removeWindowOpen}
        onClose={() => setRemoveWindowOpen(false)}
        onSubmit={processRemoveUsers}
        title={`Are you sure you want to delete selected members?`}
        type="confirm"
      />
    </div>
  );
}
