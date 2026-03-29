// 2. getCambodiaTime returns Date with readable_date method available
export function getCambodiaTimeReadable(date: Date = new Date()): string {
  return date.toLocaleString('en-US', {
    timeZone: 'Asia/Phnom_Penh',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23'
  });
}


export function getDateRangeWithDefaults(range?: { start_date?: Date; end_date?: Date }): Required<{ start_date: Date; end_date: Date }> {
  const CAMBODIA_TIME_OFFSET = 7 * 60 * 60 * 1000; // 7 hours in ms

  const toUTC = (date: Date) => new Date(date.getTime() - CAMBODIA_TIME_OFFSET);

  const now = new Date();
  const defaultStartLocal = new Date(now.getFullYear(), now.getMonth(), 1); // 1st day of month, 00:00:00
  const defaultEndLocal = new Date(now.getFullYear(), now.getMonth() + 1, 0); // last day of month, 00:00:00

  const startLocal = range?.start_date ? new Date(range.start_date) : defaultStartLocal;
  const endLocal = range?.end_date ? new Date(range.end_date) : defaultEndLocal;

  // Always set start time to 00:00:00 (start of day)
  startLocal.setHours(0, 0, 0, 0);

  // Always set end time to 23:59:59.999 (end of day)
  endLocal.setHours(23, 59, 59, 999);

  return {
    start_date: toUTC(startLocal),
    end_date: toUTC(endLocal),
  };
}

export function getMonthRange(date: Date): { start: Date; end: Date } {
  const year = date.getFullYear();
  const month = date.getMonth(); // 0-based

  const start = new Date(year, month, 1); // First day of month
  const end = new Date(year, month + 1, 0, 23, 59, 59, 999); // Last day of month

  return { start, end };
}
