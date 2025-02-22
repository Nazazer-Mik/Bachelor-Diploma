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
}

export interface UserFull extends UserDataSafe {
  password?: string;
  created: string;
  organizationId: string;
}
