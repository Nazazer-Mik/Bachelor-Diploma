export type SafeUser = {
  firstName: string;
  lastName: string;
  email: string;
  role: string;
};

export type FullUser = SafeUser & {
  organizationId?: number;
  created?: string;
};

export default class UserDTO {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role: string;
  organizationName: string;
  organizationId?: number;
  created?: string;

  constructor(model: any) {
    this.first_name = model.first_name;
    this.last_name = model.last_name;
    this.email = (model.email || model.email_fk)?.toLowerCase();
    this.password = model.password;
    this.role = model.role;
    this.organizationName = model.organization;
    this.organizationId = model.organization_fk;
    this.created = model.created;
  }

  toSafe(): SafeUser {
    return {
      firstName: this.first_name,
      lastName: this.last_name,
      email: this.email,
      role: this.role,
    };
  }

  toFull(): FullUser {
    return {
      ...this.toSafe(),
      organizationId: this.organizationId,
      created: this.created,
    };
  }
}
