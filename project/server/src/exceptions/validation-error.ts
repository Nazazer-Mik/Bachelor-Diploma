export default class ValidationError extends Error {
  status: number;
  fieldInfo?: string;

  constructor(status: number, message: string, fieldInfo?: string) {
    super(message);
    this.status = status;
    this.fieldInfo = fieldInfo;
  }

  static InvalidReqParams() {
    return new ValidationError(
      400,
      "Request input params are invalid or have wrong type"
    );
  }

  static InvalidUserField(fieldInfo: string) {
    return new ValidationError(
      400,
      "Invalid format of registration field.",
      fieldInfo
    );
  }
}
