class DateExtended extends Date {
  constructor(props?: any) {
    super(props);
  }

  buildStringDate() {
    return `${this.getDate().toString().padStart(2, "0")}.${this.getMonth().toString().padStart(2, "0")}.${this.getFullYear()}`;
  }

  buildStringTime() {
    return `${this.getHours().toString().padStart(2, "0")}:${this.getMinutes().toString().padStart(2, "0")}`;
  }

  buildWordDate() {
    return `${this.getDate()} ${this.toLocaleString("eng", { month: "long" })} ${this.getFullYear()}`;
  }
}

export default DateExtended;
