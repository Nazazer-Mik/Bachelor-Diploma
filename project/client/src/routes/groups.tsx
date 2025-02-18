import { createFileRoute } from "@tanstack/react-router";
import TopBar from "../components/TopBar";
import "../styles/groups.scss";
import ViewType from "../components/ViewType";
import SimpleTable from "../components/SimpleTable";
import { useEffect, useRef, useState } from "react";
import GroupPreview from "../components/GroupPreview";

export const Route = createFileRoute("/groups")({
  component: RouteComponent,
});

function RouteComponent() {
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

  const tableHeaders = ["Group Name", "Number of Members"];
  const tempData = [
    ["2024-UAC-EE Prom", "81"],
    ["Distributed specialists East", "16"],
    ["Very important group", "21"],
    ["Very important group Crab Dance", "21"],
    ["Very important group", "21"],
    ["Very important group something", "21"],
  ];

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
            headings={tableHeaders}
            data={tempData}
            useInitials={true}
            idPresent={false}
          />
        ) : (
          tempData.map((row) => <GroupPreview name={row[0]} members={row[1]} />)
        )}
      </div>
    </div>
  );
}
