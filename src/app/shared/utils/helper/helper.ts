export function convertRefToNumber(formattedString): number {
  if (!formattedString || typeof formattedString !== 'string') {
    throw new Error('Input must be a valid string.');
  }

  // Use a regular expression to remove non-numeric characters and leading zeros
  const numericPart = formattedString.replace(/[^0-9]/g, ''); // Keep only digits
  const number = parseInt(numericPart, 10); // Convert the cleaned string to an integer

  if (isNaN(number)) {
    throw new Error('No valid numeric part found in the input string.');
  }
  return number;
}



export function startDateRecord(month: number = 0) {
  const now = new Date();

  // Adjust for the correct month by adding or subtracting from current month
  const startDate = new Date(now.getFullYear(), now.getMonth() + month, 25);

  // Ensure that startDate is correctly calculated
  return startDate;
}

export function endDateRecord(month: number = 0) {
  const now = new Date();

  // Adjust for the correct month by adding or subtracting from current month
  const endDate = new Date(now.getFullYear(), now.getMonth() + month + 1, 7);

  // Ensure that endDate is correctly calculated
  return endDate;
}


export function convertPhoneNumber(phoneNumber) {
  // Replace the country code +855 with 0
  if (phoneNumber.startsWith('+855')) {
    phoneNumber = '0' + phoneNumber.slice(4); // Replace +855 with 0
  }

  return phoneNumber;
}


export function calculateDueDate(daysToAdd: number, currentDate?: Date): Date {
  const dueDate = currentDate ? currentDate : new Date();
  dueDate.setDate(dueDate.getDate() + daysToAdd); // Add the specified number of days
  return dueDate;
}


export function extractDateFromDateTime(datetime: Date) {
  return datetime ? datetime.toISOString().split('T')[0] : null;
}

export function addCurrentDate(day: number) {
  const currentDate = new Date();
  currentDate.setDate(currentDate.getDate() + day);
  return currentDate;
}

export function getDateMonthsAgoWithDay({ monthsAgo, day }: { monthsAgo: number, day: number }): Date {
  const now = new Date();

  // Adjust the date by subtracting the months
  const previousDate = new Date(
    now.getFullYear(),
    now.getMonth() - monthsAgo,
    day
  );

  // Handle cases where the day exceeds the number of days in the new month
  if (previousDate.getDate() !== day) {
    previousDate.setDate(0);
  }

  return previousDate;
}

export async function getCurrentDateTimeInCambodia(): Promise<string> {
  const now = new Date();

  // Options for Cambodia time zone with 12-hour format
  const options: Intl.DateTimeFormatOptions = {
    timeZone: 'Asia/Phnom_Penh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true, // Use 12-hour format with AM/PM
  };

  const formatter = new Intl.DateTimeFormat('en-GB', options);
  const parts = formatter.formatToParts(now);

  // Extract date and time components
  const day = parts.find(p => p.type === 'day')?.value;
  const month = parts.find(p => p.type === 'month')?.value;
  const year = parts.find(p => p.type === 'year')?.value;
  const hour = parts.find(p => p.type === 'hour')?.value;
  const minute = parts.find(p => p.type === 'minute')?.value;
  const dayPeriod = parts.find(p => p.type === 'dayPeriod')?.value; // AM/PM

  // Short date format: dd/mm/yyyy hh:mm AM/PM
  return `${day}/${month}/${year} ${hour}:${minute} ${dayPeriod}`;
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
      style: 'decimal',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
  }).format(price);
}


export function formatDateToDDMMYYYY(date: Date): string {
    const day = String(date.getUTCDate()).padStart(2, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0'); // Months are 0-indexed
    const year = date.getUTCFullYear();
    return `${day}-${month}-${year}`;
}