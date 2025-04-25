import React, { useEffect, useRef } from "react";
import "./styles.scss";
import PreparationHeader from "../PreparationHeader";
import { ProjectFull } from "../../../models/project";
import { useMouse } from "@uidotdev/usehooks";

export default function PreparationMovableWindow({
  projectData,
}: {
  projectData: ProjectFull | undefined;
}) {
  const [mouse, mouseRef] = useMouse<HTMLDivElement>();
  const componentRef = useRef<HTMLDivElement>(null);

  const p = componentRef.current?.getBoundingClientRect();
  if (p)
    console.log(
      "EL X: " + (mouse.elementX - p?.x) + ", EL Y: " + (mouse.elementY - p?.y)
    );
  //   console.log(p);

  useEffect(() => {
    if (componentRef.current) mouseRef.current = componentRef.current;
  }, [componentRef]);

  return (
    <div className="project-page" ref={componentRef}>
      <PreparationHeader project={projectData} />
    </div>
  );
}
