import { createFileRoute } from "@tanstack/react-router";
import "../styles/users.scss";
import TopBar from "../components/TopBar";
import SimpleTable from "../components/SimpleTable";
import { useEffect } from "react";
import useUsersStore from "../store/usersStore";
import SortBox from "../components/SortBox";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

function RouteComponent() {
  const pageSettings = useUsersStore((state) => state.resultSettings);
  const users = useUsersStore((state) => state.users);
  const fetchUsers = useUsersStore((state) => state.fetchUsers);
  const setPageSize = useUsersStore((state) => state.setPageSize);

  useEffect(() => {
    fetchUsers();
  }, [pageSettings]);

  return (
    <div className="users">
      <TopBar color="secondary" />

      <div className="table-container">
        <div className="sort-bar">
          <SortBox
            name="Sort By"
            options={["First Name", "Last Name", "Role Up", "Role Down"]}
            setProperty={() => {}}
          />
          <SortBox
            name="Users per page"
            options={["10", "20", "30", "50"]}
            setProperty={setPageSize}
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
