import { isoToZoned, zonedToIso } from "@/lib/shifts";
import { GALA_DAY } from "@/lib/venue";

/**
 * Email schedule (Toronto time). Shared by the server planner and the admin
 * panel, so both always agree on when each email goes out.
 *
 *   Morning shift reminder (starts before 12:00): the day before the event, at 5:30 PM
 *   Later shift reminder (starts at 12:00 or after): the event day at 7:00 AM
 *
 * Volunteers with no shift get no automatic email.
 */
export const MORNING_CUTOFF_HOUR = 12;

export function isMorningShift(startIso: string): boolean {
  const { time } = isoToZoned(startIso);
  return Number(time.slice(0, 2)) < MORNING_CUTOFF_HOUR;
}

/** The calendar day before a "YYYY-MM-DD" date. */
function dayBefore(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d - 1)).toISOString().slice(0, 10);
}

/** When the morning shift reminder goes out. */
export function morningReminderSendAt(): string {
  return zonedToIso(dayBefore(GALA_DAY), "17:30");
}

/** When the later shift reminder goes out. */
export function laterReminderSendAt(): string {
  return zonedToIso(GALA_DAY, "07:00");
}
