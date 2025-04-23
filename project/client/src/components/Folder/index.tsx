import { IoIosArrowDown } from "react-icons/io";
import "./styles.scss";
import { ReactNode, useState } from "react";

interface FolderProps {
  name: string;
  children?: ReactNode;
}

export default function Folder({ name, children }: FolderProps) {
  const [folded, setFolded] = useState(false);

  return (
    <div className={`folder ${folded ? "folded" : ""}`}>
      <div className="title-wrapper" onClick={() => setFolded(!folded)}>
        <IoIosArrowDown />
        <h4>{name}</h4>
        <hr />
      </div>

      <div className="items-container">{children}</div>
    </div>
  );
}
