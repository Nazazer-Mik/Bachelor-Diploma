class DateExtended extends Date {
  constructor(props?: any) {
    super(props);
  }

  buildStringDate() {
    return `${this.getDate().toString().padStart(2, "0")}.${this.getMonth().toString().padStart(2, "0")}.${this.getFullYear()}`;
  }

  buildStringTime(date: Date) {
    return `${this.getHours().toString().padStart(2, "0")}:${this.getMinutes().toString().padStart(2, "0")}`;
  }
}

export default DateExtended;
