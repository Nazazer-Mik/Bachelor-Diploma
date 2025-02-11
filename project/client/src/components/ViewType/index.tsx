import { CgMenu, CgMenuGridO } from "react-icons/cg";
import "./styles.scss";
import {
  Dispatch,
  RefObject,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";

interface ViewTypeProps {
  viewState: {
    viewType: string;
    setViewType: Dispatch<SetStateAction<string>>;
  };
  containerWidth: number;
}

export default function ViewType({ viewState, containerWidth }: ViewTypeProps) {
  const listSvg = useRef<HTMLDivElement | null>(null);
  const gridSvg = useRef<HTMLDivElement | null>(null);
  const floatingBg = useRef<HTMLDivElement | null>(null);

  const moveFloatingBg = (target: HTMLDivElement | null) => {
    if (!floatingBg.current || !target) return;
    floatingBg.current.style.left = target.getBoundingClientRect().left + "px";
    console.log(target.getBoundingClientRect());
  };

  useEffect(() => {
    const handleResize = () => {
      if (viewState.viewType === "list") {
        moveFloatingBg(listSvg.current);
      } else {
        moveFloatingBg(gridSvg.current);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);
    return window.removeEventListener("resize", handleResize);
  }, [containerWidth]);

  return (
    <div className="view-type">
      <div className={`tiles-bg ${viewState.viewType}`}>
        <div className="floating-bg" ref={floatingBg}>
          <CgMenu />
        </div>
        <div ref={listSvg}>
          <CgMenu
            onClick={() => {
              viewState.setViewType("list");
              moveFloatingBg(listSvg.current);
            }}
          />
        </div>
        <div ref={gridSvg}>
          <CgMenuGridO
            onClick={() => {
              viewState.setViewType("grid");
              moveFloatingBg(gridSvg.current);
            }}
          />
        </div>
      </div>
    </div>
  );
}
