export default class ValidationError extends Error {
  status: number;
  fieldInfo?: string;

  constructor(status: number, message: string, fieldInfo?: string) {
    super(message);
    this.status = status;
    this.fieldInfo = fieldInfo;
  }

  static InvalidUserField(fieldInfo: string) {
    return new ValidationError(400, "Invalid format of field.", fieldInfo);
  }
}
