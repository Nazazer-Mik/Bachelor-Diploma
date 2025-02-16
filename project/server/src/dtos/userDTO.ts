export type SafeUser = Pick<
  UserDTO,
  "first_name" | "last_name" | "email" | "role"
>;

export default class UserDTO {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  role: string;
  organizationName: string;
  organizationId?: number;

  constructor(model: any) {
    this.first_name = model.first_name;
    this.last_name = model.last_name;
    this.email = model.email;
    this.password = model.password;
    this.role = model.role;
    this.organizationName = model.organization;
  }

  toSafe(): SafeUser {
    return {
      first_name: this.first_name,
      last_name: this.last_name,
      email: this.email,
      role: this.role,
    };
  }
}
