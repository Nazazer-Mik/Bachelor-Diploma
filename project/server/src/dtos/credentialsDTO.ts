export default class CredentialsDTO {
  email: string;
  password: string;
  refreshToken?: string;
  activationLink?: string;
  active?: boolean;

  constructor(model: any) {
    this.email = model.email;
    this.password = model.password;
    this.refreshToken = model.refreshToken;
    this.activationLink = model.activationLink;
  }
}
