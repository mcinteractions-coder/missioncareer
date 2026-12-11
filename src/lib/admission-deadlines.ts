export type AdmissionDeadline = {
  name: string;
  country: string;
  domain: string;
  intake: string;
  deadline: string;
  closesAt?: string;
  scope?: string;
  sourceUrl?: string;
  timeNote?: string;
};

// Legacy countries retain their existing local-day cutoff. Verified entries
// carry an explicit institution-local instant, independent of visitor timezone.
export function deadlineTime(entry: Pick<AdmissionDeadline, "deadline" | "closesAt">) {
  return new Date(entry.closesAt ?? `${entry.deadline}T23:59:59`).getTime();
}

export function countdown(entry: Pick<AdmissionDeadline, "deadline" | "closesAt">, now: number | null) {
  const diff = now === null ? 0 : deadlineTime(entry) - now;
  const remaining = Math.max(0, diff);
  return {
    d: Math.floor(remaining / 86400000),
    h: Math.floor((remaining % 86400000) / 3600000),
    m: Math.floor((remaining % 3600000) / 60000),
    s: Math.floor((remaining % 60000) / 1000),
    expired: now !== null && diff <= 0,
    urgent: now !== null && diff > 0 && diff < 30 * 86400000,
    ready: now !== null,
  };
}

export function sortDeadlines<T extends AdmissionDeadline>(entries: T[], now: number) {
  return [...entries].sort((a, b) => {
    const da = deadlineTime(a) - now;
    const db = deadlineTime(b) - now;
    if (da <= 0 && db > 0) return 1;
    if (db <= 0 && da > 0) return -1;
    return da - db;
  });
}