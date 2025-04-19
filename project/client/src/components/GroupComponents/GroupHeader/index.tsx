import React from "react";
import "./styles.scss";
import { GroupData } from "../../../models/group";
import useGroupsStore from "../../../store/groupsStore";

export default function GroupHeader() {
  const groupData = useGroupsStore((state) => state.groupData);

  return (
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
  );
}
