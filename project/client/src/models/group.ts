import { ReactNode } from "react";

export interface Group {
  id: number;
  name: string;
  description?: string;
  membersNumber: number;
}

export interface GroupMember {
  id: number;
  icon: ReactNode;
  name: string;
  role: string;
  owner: boolean;
}

export interface GroupData extends Group {
  ownersNumber: number;
  lastModified: string;
}
