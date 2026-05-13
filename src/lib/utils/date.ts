export type DateInput = string | number | Date | null | undefined;

export function toDate(value: DateInput): Date | null {
  if (!value) return null;
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function formatDate(value: DateInput, options: Intl.DateTimeFormatOptions = {}): string {
  const date = toDate(value);
  if (!date) return "N/A";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    ...options,
  }).format(date);
}

export function formatDateTime(value: DateInput): string {
  return formatDate(value, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function daysBetween(start: DateInput, end: DateInput = new Date()): number {
  const startDate = toDate(start);
  const endDate = toDate(end);
  if (!startDate || !endDate) return 0;

  const diff = endDate.getTime() - startDate.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export function getDateRange(range: "7d" | "30d" | "90d" | "all") {
  const end = new Date();
  const start = new Date();

  if (range === "all") return { start: null, end };

  const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
  start.setDate(end.getDate() - days);

  return { start, end };
}
