import { CgMenu, CgMenuGridO } from "react-icons/cg";
import "./styles.scss";
import { useRef, useState } from "react";

export default function ViewType() {
  const [menuType, setMenuType] = useState("list");
  const listSvg = useRef<HTMLDivElement | null>(null);
  const gridSvg = useRef<HTMLDivElement | null>(null);
  const floatingBg = useRef<HTMLDivElement | null>(null);

  const moveFloatingBg = (target: HTMLDivElement | null) => {
    if (!floatingBg.current || !target) return;
    floatingBg.current.style.left = target.getBoundingClientRect().left + "px";
  };

  return (
    <div className="view-type">
      <div className={`tiles-bg ${menuType}`}>
        <div className="floating-bg" ref={floatingBg}>
          <CgMenu />
        </div>
        <div ref={listSvg}>
          <CgMenu
            onClick={() => {
              setMenuType("list");
              moveFloatingBg(listSvg.current);
            }}
          />
        </div>
        <div ref={gridSvg}>
          <CgMenuGridO
            onClick={() => {
              setMenuType("grid");
              moveFloatingBg(gridSvg.current);
            }}
          />
        </div>
      </div>
    </div>
  );
}
