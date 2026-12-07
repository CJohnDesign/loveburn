export const when = (d: string | Date) => new Date(d).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/New_York" });
export const day = (d: string | Date) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "America/New_York" });
export const money = (cents: number | null) => (cents == null ? "" : `$${(cents / 100).toLocaleString("en-US")}`);
export const label = <T extends readonly { key: string; label: string }[]>(list: T, key: string) => list.find((s) => s.key === key)?.label ?? key;
export const human = (k: string) => k.replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
