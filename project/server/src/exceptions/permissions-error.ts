export default class PermissionsError extends Error {
  status: number;
  fieldInfo?: string;

  constructor(status: number, message: string, fieldInfo?: string) {
    super(message);
    this.status = status;
    this.fieldInfo = fieldInfo;
  }

  static LowGroupPermissions() {
    return new PermissionsError(
      403,
      "User doesn't have permission to modify this group!"
    );
  }

  static ContentPermissions() {
    return new PermissionsError(
      403,
      "User doesn't have permission access this content!"
    );
  }
}
