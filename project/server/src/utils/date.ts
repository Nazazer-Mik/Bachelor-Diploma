class DateUtils {
  // Converts JS Date(dd/mm/yyyy) to yyyy-mm-dd
  static convertDateToSQLFormat(date: string) {
    const parts = new Date(date).toLocaleDateString("en-GB").split("/");
    return parts.reverse().join("-");
  }

  static getMiddleDate(start: Date, end: Date) {
    return new Date(start.getTime() + (end.getTime() - start.getTime()) / 2);
  }

  static getFullDate(date: Date) {
    return `${date.getDate().toString().padStart(2, "0")}.${date
      .getMonth()
      .toString()
      .padStart(2, "0")}.${date.getFullYear()}`;
  }
}

export default DateUtils;
