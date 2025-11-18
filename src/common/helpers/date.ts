// eslint-disable-next-line import/no-extraneous-dependencies
import dayjs from 'dayjs';
// eslint-disable-next-line import/no-extraneous-dependencies
import utc from 'dayjs/plugin/utc';
// eslint-disable-next-line import/no-extraneous-dependencies
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

export type Weekday =
  | 'sunday'
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday';

export const WEEKDAYS: Weekday[] = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

export function getIsoDate(date: Date | string): string {
  return dayjs(date).format('YYYY-MM-DD');
}

export function isoDateToWeekday(isoDate: string): Weekday {
  return dayjs(isoDate).format('dddd').toLowerCase() as Weekday;
}

// from: '2025-10-18', to: '2025-10-22' -> ['2025-10-18', '2025-10-19', '2025-10-20', '2025-10-21', '2025-10-22']
export function getDateRange(from: string, to: string): string[] {
  const dateRange: string[] = [];
  const currentDate = new Date(from);
  const toDate = new Date(to);

  while (currentDate <= toDate) {
    // Format: YYYY-MM-DD
    const isoDate = currentDate.toISOString().split('T')[0];
    dateRange.push(isoDate);

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return dateRange;
}

// dateFrom: '2025-10-18', dateTo = '2025-10-22'; -> 4 nights
export function getNightsCount(dateFrom: string | Date, dateTo: string | Date): number {
  return dayjs(dateTo).diff(dayjs(dateFrom), 'day');
}

export function isValidTimeZone(tz: string): boolean {
  try {
    dayjs().tz(tz);

    return true;
  } catch {
    return false;
  }
}
