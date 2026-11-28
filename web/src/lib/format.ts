/** Shared display formatters for the admin dashboard (money in RWF, dates in Kigali time). */

const rwfFormatter = new Intl.NumberFormat('en-RW', { maximumFractionDigits: 0 });

/** 55000 -> "55,000 RWF" */
export function formatRwf(amount: number | string | null | undefined): string {
  const n = typeof amount === 'string' ? Number(amount) : amount;
  if (n == null || Number.isNaN(n)) return '—';
  return `${rwfFormatter.format(n)} RWF`;
}

const kigaliDateTime = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Kigali',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

const kigaliDate = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Kigali',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

function toDate(value: string | number | Date | null | undefined): Date | null {
  if (value == null || value === '') return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** "28 Oct 2026, 20:23" in Africa/Kigali. */
export function formatKigaliDateTime(value: string | number | Date | null | undefined): string {
  const d = toDate(value);
  if (!d) return '—';
  const parts = Object.fromEntries(kigaliDateTime.formatToParts(d).map((p) => [p.type, p.value]));
  return `${parts.day} ${parts.month} ${parts.year}, ${parts.hour}:${parts.minute}`;
}

/** "28 Oct 2026" in Africa/Kigali. */
export function formatKigaliDate(value: string | number | Date | null | undefined): string {
  const d = toDate(value);
  return d ? kigaliDate.format(d) : '—';
}

/** Minutes waiting -> "<60 min" / "2 h" / "3 days". */
export function formatWaiting(minutes: number | null | undefined): string {
  if (minutes == null || Number.isNaN(minutes)) return '—';
  if (minutes < 60) return '<60 min';
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} h`;
  const days = Math.floor(hours / 24);
  return `${days} ${days === 1 ? 'day' : 'days'}`;
}
