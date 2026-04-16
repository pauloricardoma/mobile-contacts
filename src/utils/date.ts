import dayjs from "dayjs";

export function formatTime(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

export function formatDate(isoString: string) {
  return dayjs(isoString).format("DD/MM/YYYY");
};

export function formatDuration(startedAt: string, endedAt: string | null, totalPausedMs = 0) {
  if (!endedAt) return "--";
  const diffMs = dayjs(endedAt).diff(dayjs(startedAt)) - totalPausedMs;
  const activMs = Math.max(0, diffMs);
  const hours = Math.floor(activMs / (1000 * 60 * 60));
  const minutes = Math.floor((activMs % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}h ${minutes}min`;
};

export function getDayLabel(isoString: string) {
  return dayjs(isoString).format("ddd").replace(".", "");
};

export function getDurationHours(startedAt: string, endedAt: string | null, totalPausedMs = 0) {
  if (!endedAt) return 0;
  const diffMs = dayjs(endedAt).diff(dayjs(startedAt)) - totalPausedMs;
  return Math.max(0, diffMs) / (1000 * 60 * 60);
};