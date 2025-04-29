class DateUtils {
  // Converts JS Date(dd/mm/yyyy) to yyyy-mm-dd
  static convertDateToSQLFormat(date: string) {
    const parts = new Date(date).toLocaleDateString("en-GB").split("/");
    return parts.reverse().join("-");
  }
}

export default DateUtils;
