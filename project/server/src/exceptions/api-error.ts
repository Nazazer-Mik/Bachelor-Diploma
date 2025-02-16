export default class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }

  static EmailNotVerified() {
    return new ApiError(
      403,
      "Email address is not activated. Please check your mailbox for activation link."
    );
  }
}
