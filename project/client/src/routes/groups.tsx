import { createFileRoute } from "@tanstack/react-router";
import TopBar from "../components/TopBar";
import "../styles/groups.scss";
import ViewType from "../components/ViewType";
import SimpleTable from "../components/SimpleTable";
import { useEffect, useRef, useState } from "react";
import GroupPreview from "../components/GroupPreview";
import $api from "../http/axios-client";
import { Group } from "../models/group";

async function fetchGroups() {
  const { groups } = (await $api.get("groups")).data;
  return groups;
}

export const Route = createFileRoute("/groups")({
  loader: fetchGroups,
  component: RouteComponent,
});

function RouteComponent() {
  const groupsReceived = Route.useLoaderData() as Group[];

  // TEMPORARY MEASURE
  const groups = groupsReceived.map((g) => [String(g.id), g.name, "99"]);
  // -----------------

  // Grid OR List view of groups
  const [viewType, setViewType] = useState<"list" | "grid">("list");

  // Tracking container width for custom styling to work
  const [width, setWidth] = useState(0);
  const container = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!container.current) return;

    const resizeObserver = new ResizeObserver(() => {
      if (container.current?.offsetWidth !== width) {
        setWidth(container.current?.offsetWidth as number);
      }
    });
    resizeObserver.observe(container.current);

    return function cleanup() {
      resizeObserver.disconnect();
    };
  }, [container.current]);

  return (
    <div className="groups">
      <TopBar color="secondary" />
      <div className="groups-container" ref={container}>
        <ViewType
          viewState={{ viewType, setViewType }}
          containerWidth={width}
        />
        {viewType === "list" ? (
          <SimpleTable
            headings={["Group Name", "Number of Members"]}
            data={groups}
            useInitials={true}
            idPresent={true}
          />
        ) : (
          groups.map((row) => <GroupPreview name={row[1]} members={row[2]} />)
        )}
      </div>
    </div>
  );
}
