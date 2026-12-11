import { describe, expect, it } from "vitest";
import { countdown, deadlineTime, sortDeadlines } from "./admission-deadlines";

describe("Admission deadline countdowns", () => {
  it("counts down to the institution's offset rather than the visitor's local midnight", () => {
    expect(deadlineTime({ deadline: "2027-01-14", closesAt: "2027-01-14T23:59:59+11:00" }))
      .toBe(Date.parse("2027-01-14T12:59:59Z"));
  });
  it("keeps a deadline open until its cutoff and closes it at that instant", () => {
    const entry = { deadline: "2027-07-31", closesAt: "2027-07-31T23:59:00+01:00" };
    expect(countdown(entry, Date.parse("2027-07-31T22:58:59Z"))).toMatchObject({ s: 1, expired: false });
    expect(countdown(entry, Date.parse("2027-07-31T22:59:00Z"))).toMatchObject({ s: 0, expired: true });
  });
  it("ticks every second without showing negative time after closing", () => {
    const entry = { deadline: "2027-01-14", closesAt: "2027-01-14T23:59:59+11:00" };
    const start = Date.parse("2027-01-13T12:59:57Z");
    expect(countdown(entry, start)).toMatchObject({ d: 1, s: 2 });
    expect(countdown(entry, start + 1000)).toMatchObject({ d: 1, s: 1 });
    expect(countdown(entry, start + 2 * 86400000)).toMatchObject({ d: 0, h: 0, m: 0, s: 0, expired: true });
  });
  it("does not show urgent before the clock has hydrated", () => {
    expect(countdown({ deadline: "2027-01-14" }, null).urgent).toBe(false);
  });
  it("moves newly expired entries behind upcoming entries when the clock advances", () => {
    const a = { name: "University A", country: "Australia", domain: "a.edu.au", intake: "2027", deadline: "2027-01-14", closesAt: "2027-01-14T23:59:59+11:00" };
    const b = { ...a, name: "University B", deadline: "2027-01-25", closesAt: "2027-01-25T23:59:59+11:00" };
    expect(sortDeadlines([b, a], deadlineTime(a) - 1).map(e => e.name)).toEqual(["University A", "University B"]);
    expect(sortDeadlines([a, b], deadlineTime(a)).map(e => e.name)).toEqual(["University B", "University A"]);
  });
});