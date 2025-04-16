import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import $api from "../http/axios-client";
import { Group } from "../models/group";
import "../styles/group.id.scss";
import DateExtended from "../ModifiedClasses/DateExtended";
import TableButton from "../components/TableButton";
import { FaPlus } from "react-icons/fa6";
import { FaTrash } from "react-icons/fa";
import { AgGridReact } from "ag-grid-react";

interface GroupMember {
  id: number;
  name: string;
  role: string;
  owner: boolean;
}

interface GroupData extends Group {
  ownersNumber: number;
  lastModified: string;
  members: GroupMember[];
}

export const Route = createFileRoute("/groups/$id")({
  component: RouteComponent,
});

function RouteComponent() {
  const groupId = Route.useParams().id;
  const [groupData, setGroupData] = useState<GroupData>();

  useEffect(() => {
    const fetch = async () => {
      const res = (await $api.get(`/groups/${groupId}`)).data;
      const lastModifiedRaw = new DateExtended(res.lastModified);
      const lastModified =
        lastModifiedRaw.buildStringTime() +
        ", " +
        lastModifiedRaw.buildStringDate();
      setGroupData({ ...res, id: groupId, lastModified });
    };
    fetch();
  }, []);

  // Table configuration
  const [columns, setColumns] = useState<ColDef<GroupMember>[]>([
    { field: "id" },
    { field: "name" },
    { field: "role" },
    { field: "owner" },
  ]);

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
          onClick={() => {}}
        />
        <TableButton
          innerIcon={<FaTrash />}
          innerText="Remove User"
          onClick={() => {}}
          color="#cd0000"
        />
      </div>
      <div className="table-container">
        <AgGridReact
          rowData={groupData?.members as GroupMember[]}
          columnDefs={columns}
        />
      </div>
    </div>
  );
}
