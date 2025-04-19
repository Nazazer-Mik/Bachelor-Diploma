import { createFileRoute } from "@tanstack/react-router";
import TopBar from "../components/TopBar";
import "../styles/groups.scss";
import ViewType from "../components/ViewType";
import SimpleTable from "../components/SimpleTable";
import { useEffect, useRef, useState } from "react";
import GroupPreview from "../components/GroupPreview";
import $api from "../http/axios-client";
import { Group } from "../models/group";
import useSettingsStore from "../store/settingsStore";

export const Route = createFileRoute("/groups_")({
  component: RouteComponent,
});

function RouteComponent() {
  const [groups, setGroups] = useState<string[][] | null>(null);
  const [search, setSearch] = useState("");

  // Tracking container width for custom styling to work
  const [width, setWidth] = useState(0);
  const container = useRef<HTMLDivElement | null>(null);

  // Saving setting of groups view (Grid OR List view)
  const groupsView = useSettingsStore((state) => state.groupsView);
  const setGroupsView = useSettingsStore((state) => state.setGroupsView);

  const fetchGroups = async () => {
    const groups = (
      await $api.get("groups", {
        params: {
          search,
        },
      })
    ).data.groups as Group[];

    const converted = groups.map((g) => [
      String(g.id),
      g.name,
      String(g.membersNumber),
    ]);

    return converted;
  };

  useEffect(() => {
    if (!container.current) return;

    const resizeObserver = new ResizeObserver(() => {
      if (container.current?.offsetWidth !== width) {
        setWidth(container.current?.offsetWidth as number);
      }
    });
    resizeObserver.observe(container.current);

    fetchGroups().then((val) => setGroups(val));

    return function cleanup() {
      resizeObserver.disconnect();
    };
  }, [container.current, search]);

  return (
    <div className="groups">
      <TopBar color="secondary" search={search} setSearch={setSearch} />
      <div className="groups-container" ref={container}>
        <ViewType
          viewState={{ viewType: groupsView, setViewType: setGroupsView }}
          containerWidth={width}
        />
        {groupsView === "list" ? (
          <SimpleTable
            headings={["Group Name", "Number of Members"]}
            data={groups}
            useInitials={true}
            idPresent={true}
          />
        ) : (
          groups?.map((row) => (
            <GroupPreview id={row[0]} name={row[1]} members={row[2]} />
          ))
        )}
      </div>
    </div>
  );
}
