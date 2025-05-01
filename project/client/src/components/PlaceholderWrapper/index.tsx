import { ReactNode } from "react";
import "./styles.scss";
import FlowerIcon from "../SVG/FlowerIcon";

interface Props {
  contentArray: any[] | null;
  children: ReactNode;
}

export default function PlaceholderWrapper({ contentArray, children }: Props) {
  return contentArray?.length ? (
    children
  ) : (
    <div className="no-members-global">
      <div>No groups found here...</div>
      <FlowerIcon />
    </div>
  );
}
