import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./styles.scss";
import PreparationHeader from "../PreparationHeader";
import { ProjectFull, ProjectFullId } from "../../../../models/project";
import { useMouse } from "@uidotdev/usehooks";

export default function PreparationMovableWindow({
  projectData,
}: {
  projectData: ProjectFullId | undefined;
}) {
  const [mouse, mouseRef] = useMouse<HTMLDivElement>();
  const pageRef = useRef<HTMLDivElement>(null); // the window itself
  const sizeRef = useRef<{ w: number; h: number }>(null); // cached rect
  const rafRef = useRef<number>(null); // rAF id

  // cache width/height once (runs after first paint)
  useLayoutEffect(() => {
    if (!pageRef.current) return;
    const { width: w, height: h } = pageRef.current.getBoundingClientRect();
    sizeRef.current = { w, h };
  }, []);

  // move the window every frame
  // useLayoutEffect(() => { --------------------- ANIMATION DISABLED
  //   const el = pageRef.current;
  //   const size = sizeRef.current;
  //   if (!el || !size) return;

  //   const clamp = (n: number, min: number, max: number) =>
  //     Math.min(Math.max(n, min), max);
  //   const movementLength = 10;

  //   const loop = () => {
  //     const { elementX, elementY } = mouse; // latest coords
  //     const { w, h } = size;

  //     const dx = (movementLength * elementX - w / 2) / w;
  //     const dy = (movementLength * elementY) / h;

  //     const newX = Math.abs(dx) > movementLength ? 0 : dx;
  //     const newY = Math.abs(dy) > movementLength ? 0 : dy;

  //     el.style.transform = `translate(${newX}px, ${newY}px)`;
  //     rafRef.current = requestAnimationFrame(loop);
  //   };

  //   rafRef.current = requestAnimationFrame(loop);
  //   return () => cancelAnimationFrame(rafRef.current!);
  // }, [mouse]); // <- updates rAF callback when the hook object changes

  // tell useMouse which element we’re tracking
  useLayoutEffect(() => {
    mouseRef.current = pageRef.current!;
  }, []);

  return (
    <div className="project-page" ref={pageRef}>
      <PreparationHeader project={projectData} />
    </div>
  );
}
