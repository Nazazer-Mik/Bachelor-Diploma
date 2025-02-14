export default class ValidationError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }

  static InvalidReqParams() {
    return new ValidationError(
      400,
      "Request input params are invalid or have wrong type"
    );
  }
}
