import { ReactNode } from "react";

export interface UserDataSafe {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

export interface UserDataTable {
  id: string;
  fullName: string;
  email: string;
  role: string;
  approved: string;
}

export interface UserFull extends UserDataSafe {
  password?: string;
  created: string;
  organizationId: string;
}

export interface SimpleUser {
  id: string;
  name: string;
  avatar: ReactNode;
}

export interface UserDataFull extends UserDataSafe {
  created: string;
  organizationId: string;
}

export interface UserWeight {
  id: number;
  name: string;
  weight: number;
}
