import { createFileRoute } from "@tanstack/react-router";
import "../styles/users.scss";
import TopBar from "../components/TopBar";
import SimpleTable from "../components/SimpleTable";
import SortBy from "../components/SortBy";
import { useEffect, useState } from "react";
import $api from "../http/axios-client";
import useUsersStore from "../store/usersStore";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

function RouteComponent() {
  const pageSettings = useUsersStore((state) => state.resultSettings);
  const users = useUsersStore((state) => state.users);
  const fetchUsers = useUsersStore((state) => state.fetchUsers);

  useEffect(() => {
    fetchUsers();
  }, [pageSettings]);

  return (
    <div className="users">
      <TopBar color="secondary" />

      <div className="table-container">
        <div className="sort-bar">
          <SortBy
            options={["First Name", "Last Name", "Role Up", "Role Down"]}
          />
        </div>
        <div className="user-container">
          <SimpleTable
            headings={["Full Name", "Email address", "Role"]}
            data={users}
            useInitials={false}
            idPresent={true}
          />
        </div>
      </div>
    </div>
  );
}
