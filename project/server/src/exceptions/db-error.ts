export default class DBError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }

  static NotFound() {
    return new DBError(404, "Record not found in database.");
  }
}
