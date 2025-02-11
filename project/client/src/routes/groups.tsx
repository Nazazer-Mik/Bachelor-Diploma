import { createFileRoute } from "@tanstack/react-router";
import TopBar from "../components/TopBar";
import "../styles/groups.scss";
import ViewType from "../components/ViewType";
import SimpleTable from "../components/SimpleTable";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/groups")({
  component: RouteComponent,
});

function RouteComponent() {
  const [viewType, setViewType] = useState("list");
  const [width, setWidth] = useState(0);
  const container = useRef<HTMLDivElement | null>(null);

  // Tracking container width for custom styling to work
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

  const tempData = {
    h: ["Group Name", "Number of Members"],
    d: [
      ["2024-UAC-EE Prom", "81"],
      ["Distributed specialists East", "16"],
      ["Very important group", "21"],
    ],
  };

  return (
    <div className="groups">
      <TopBar color="secondary" />
      <div className="groups-container" ref={container}>
        <ViewType
          viewState={{ viewType, setViewType }}
          containerWidth={width}
        />
        <SimpleTable headings={tempData.h} data={tempData.d} />
      </div>
    </div>
  );
}
