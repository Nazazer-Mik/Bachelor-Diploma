export default class LogicError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }

  static ConflictAction(msg: string) {
    return new LogicError(409, msg);
  }
}
