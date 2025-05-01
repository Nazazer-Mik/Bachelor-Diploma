import { createFileRoute, Outlet } from "@tanstack/react-router";
import "../styles/users.scss";
import TopBar from "../components/TopBar";
import SimpleTable from "../components/SimpleTable";
import { useEffect } from "react";
import useUsersStore from "../store/usersStore";
import SortBox from "../components/SortBox";
import PagePanel from "../components/PagePanel";
import { useDebounce } from "@uidotdev/usehooks";
import FlowerIcon from "../components/SVG/FlowerIcon";

export const Route = createFileRoute("/users")({
  component: RouteComponent,
});

function RouteComponent() {
  const pageSettings = useUsersStore((state) => state.resultSettings);
  const maxPages = useUsersStore((state) => state.totalPages);

  const users = useUsersStore((state) => state.users);
  const fetchUsers = useUsersStore((state) => state.fetchUsers);

  const setPageSize = useUsersStore((state) => state.setPageSize);
  const setPageNumber = useUsersStore((state) => state.setPageNumber);
  const setSortBy = useUsersStore((state) => state.setSortBy);

  const search = useUsersStore((state) => state.searchCriteria);
  const searchDebounced = useDebounce(search, 300);
  const setSearch = useUsersStore((state) => state.setSearchCriteria);

  useEffect(() => {
    fetchUsers();
  }, [
    pageSettings.pageNumber,
    pageSettings.pageSize,
    pageSettings.sort,
    searchDebounced,
  ]);

  return (
    <>
      <div className="users">
        <TopBar color="secondary" search={search} setSearch={setSearch} />
        <Outlet />

        <div className="table-container">
          <div className="sort-bar">
            <SortBox
              name="Sort By"
              options={["First Name", "Last Name", "Join date"]}
              property={pageSettings.sort}
              setProperty={setSortBy}
            />
            <SortBox
              name="Users per page"
              options={["10", "20", "30", "50"]}
              property={String(pageSettings.pageSize)}
              setProperty={setPageSize}
            />
          </div>
          <div className="user-container">
            {users?.length ? (
              <SimpleTable
                headings={["Full Name", "Email address", "Role"]}
                data={users}
                useInitials={false}
                idPresent={true}
              />
            ) : (
              <div className="no-members-global">
                <div>No users found here...</div>
                <FlowerIcon />
              </div>
            )}

            <PagePanel
              currentPage={pageSettings.pageNumber}
              totalPages={maxPages}
              setPage={setPageNumber}
            />
          </div>
        </div>
      </div>
    </>
  );
}
