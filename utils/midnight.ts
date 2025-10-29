const two = (n: number) => n.toString().padStart(2, "0");

export function getTimeUntilMidnightString(now: Date = new Date()): string {
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);

  const msLeft = Math.max(0, midnight.getTime() - now.getTime());
  const totalSec = Math.floor(msLeft / 1000);

  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;

  return `${two(h)}:${two(m)}:${two(s)}`;
}
