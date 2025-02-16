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

  static InvalidActivationLink() {
    return new ApiError(
      403,
      "Invalid activation link. Please contact IT Support."
    );
  }

  static UnauthorizedError() {
    return new ApiError(401, "User is unauthorized.");
  }
}
