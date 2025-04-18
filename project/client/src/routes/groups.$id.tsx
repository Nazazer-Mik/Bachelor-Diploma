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
import { CompactTable } from "@table-library/react-table-library/compact";
import {
  useRowSelect,
  HeaderCellSelect,
  CellSelect,
  SelectClickTypes,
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
import { ModalWindow, ModalWindowRow } from "../components/ModalWindow";
import CommonInput from "../components/CommonInput";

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

export const Route = createFileRoute("/groups/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const groupId = Route.useParams().id;
  const [groupData, setGroupData] = useState<GroupData>();
  const [members, setMembers] = useState<GroupMember[]>();
  const [createWindowOpen, setCreateWindowOpen] = useState(false);

  useEffect(() => {
    const fetch = async () => {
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
    fetch();
  }, []);

  // Table configuration
  const onSelectChange = (action: Action, state: State) => {
    console.log(action, state);
  };

  const select = useRowSelect(
    { nodes: members ? members : [] },
    {
      onChange: onSelectChange,
    },
    {
      rowSelect: SelectTypes.MultiSelect,
      buttonSelect: SelectTypes.MultiSelect,
    }
  );

  const theme = useTheme([getTheme()]);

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
          innerText="Add User"
          onClick={() => setCreateWindowOpen(true)}
        />
        <TableButton
          innerIcon={<FaTrash />}
          innerText="Remove User"
          onClick={() => {}}
          color="#D1495B"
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
        onClose={() => setCreateWindowOpen(false)}
        onSubmit={() => console.log("Submitted")}
        title={"Add more members"}
      >
        <ModalWindowRow>
          <label>Enter your name:</label>
          <CommonInput type="text" />
        </ModalWindowRow>
        <ModalWindowRow>
          <label>Enter age:</label>
          <CommonInput type="text" />
        </ModalWindowRow>
        <ModalWindowRow>
          <label>Enter something else:</label>
          <CommonInput type="text" />
        </ModalWindowRow>
      </ModalWindow>
    </div>
  );
}
