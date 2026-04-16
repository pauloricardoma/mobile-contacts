import {
  formatTime,
  formatDate,
  formatDuration,
  getDayLabel,
  getDurationHours,
} from "../date";

describe("formatTime", () => {
  it("should format 0ms as 00:00:00", () => {
    expect(formatTime(0)).toBe("00:00:00");
  });

  it("should format 1 hour in milliseconds", () => {
    expect(formatTime(3600000)).toBe("01:00:00");
  });

  it("should format mixed hours, minutes, and seconds", () => {
    const ms = (2 * 3600 + 30 * 60 + 45) * 1000;
    expect(formatTime(ms)).toBe("02:30:45");
  });

  it("should format only seconds", () => {
    expect(formatTime(5000)).toBe("00:00:05");
  });

  it("should format only minutes and seconds", () => {
    expect(formatTime(90000)).toBe("00:01:30");
  });
});

describe("formatDate", () => {
  it("should format ISO string to pt-BR date", () => {
    const result = formatDate("2024-01-15T10:30:00.000Z");
    expect(result).toMatch(/15\/01\/2024/);
  });

  it("should format another date correctly", () => {
    const result = formatDate("2024-12-25T12:00:00.000Z");
    expect(result).toMatch(/25\/12\/2024/);
  });
});

describe("formatDuration", () => {
  it('should return "--" when endedAt is null', () => {
    expect(formatDuration("2024-01-01T08:00:00Z", null)).toBe("--");
  });

  it("should format duration in hours and minutes", () => {
    const start = "2024-01-01T08:00:00Z";
    const end = "2024-01-01T10:30:00Z";
    expect(formatDuration(start, end)).toBe("2h 30min");
  });

  it("should format 0 hours correctly", () => {
    const start = "2024-01-01T08:00:00Z";
    const end = "2024-01-01T08:45:00Z";
    expect(formatDuration(start, end)).toBe("0h 45min");
  });

  it("should subtract paused time from duration", () => {
    const start = "2024-01-01T08:00:00Z";
    const end = "2024-01-01T10:30:00Z"; // 2h30min total
    const pausedMs = 30 * 60 * 1000; // 30min paused
    expect(formatDuration(start, end, pausedMs)).toBe("2h 0min");
  });
});

describe("getDayLabel", () => {
  it("should return a short weekday label without dot", () => {
    const result = getDayLabel("2024-01-15T10:00:00Z");
    expect(result).not.toContain(".");
    expect(result.length).toBeGreaterThan(0);
  });
});

describe("getDurationHours", () => {
  it("should return 0 when endedAt is null", () => {
    expect(getDurationHours("2024-01-01T08:00:00Z", null)).toBe(0);
  });

  it("should return correct number of hours", () => {
    const start = "2024-01-01T08:00:00Z";
    const end = "2024-01-01T14:00:00Z";
    expect(getDurationHours(start, end)).toBe(6);
  });

  it("should return fractional hours", () => {
    const start = "2024-01-01T08:00:00Z";
    const end = "2024-01-01T09:30:00Z";
    expect(getDurationHours(start, end)).toBe(1.5);
  });

  it("should subtract paused time from hours", () => {
    const start = "2024-01-01T08:00:00Z";
    const end = "2024-01-01T14:00:00Z"; // 6h total
    const pausedMs = 2 * 60 * 60 * 1000; // 2h paused
    expect(getDurationHours(start, end, pausedMs)).toBe(4);
  });
});
