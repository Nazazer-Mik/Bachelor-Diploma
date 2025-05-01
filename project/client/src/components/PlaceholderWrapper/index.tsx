import { ReactNode } from "react";
import "./styles.scss";
import FlowerIcon from "../SVG/FlowerIcon";

interface Props {
  itemName: string;
  contentArray: any[] | null;
  children: ReactNode;
}

export default function PlaceholderWrapper({
  itemName,
  contentArray,
  children,
}: Props) {
  return contentArray?.length ? (
    children
  ) : (
    <div className="no-members-global">
      <div>No {itemName} found here...</div>
      <FlowerIcon />
    </div>
  );
}
