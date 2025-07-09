import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";
import "../styles/users.scss";
import TopBar from "../components/TopBar";
import SimpleTable from "../components/SimpleTable";
import { useEffect } from "react";
import useUsersStore from "../store/usersStore";
import SortBox from "../components/SortBox";
import PagePanel from "../components/PagePanel";
import { useDebounce } from "@uidotdev/usehooks";
import PlaceholderWrapper from "../components/PlaceholderWrapper";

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
      <div className={`users`}>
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
            <PlaceholderWrapper itemName="users" contentArray={users}>
              <SimpleTable
                headings={["Full Name", "Email address", "Role"]}
                data={users?.map((u) => u.slice(0, u.length - 1)) as string[][]}
                useInitials={false}
                idPresent={true}
              />
            </PlaceholderWrapper>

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
