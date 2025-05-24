class DateExtended extends Date {
  constructor(props?: any) {
    super(props);
  }

  buildFullDate() {
    const strDate = this.toDateString().substring(4);
    const month = strDate.substring(0, 3);
    const day = this.getDate();
    const year = this.getFullYear();

    return `${day} ${month}, ${year}`;
  }

  buildStringDate() {
    return `${this.getDate().toString().padStart(2, "0")}.${(this.getMonth() + 1).toString().padStart(2, "0")}.${this.getFullYear()}`;
  }

  buildStringTime() {
    return `${this.getHours().toString().padStart(2, "0")}:${this.getMinutes().toString().padStart(2, "0")}`;
  }

  buildWordDate() {
    return `${this.getDate()} ${this.toLocaleString("eng", { month: "long" })} ${this.getFullYear()}`;
  }
}

export default DateExtended;
