import { describe, expect, it } from "vitest";
import { VERIFIED_2027_DEADLINES as entries } from "./verified-2027-deadlines";
import { deadlineTime } from "./admission-deadlines";

describe("Official 2027 deadlines for the requested countries", () => {
  it("keeps UNSW offshore and onshore Term 2 application deadlines separate", () => {
    const term2 = entries.filter(e => e.name === "UNSW Sydney" && e.intake.includes("Term 2"));
    expect(term2.map(e => [e.deadline, e.scope?.split(" ")[0]])).toEqual([
      ["2027-02-25", "Offshore"], ["2027-04-29", "Onshore"],
    ]);
  });
  it("uses DCU's different non-EU and Irish/EU closing dates", () => {
    const dcu = entries.filter(e => e.name === "Dublin City University");
    expect(dcu.map(e => e.deadline)).toEqual(["2027-07-01", "2027-07-31"]);
    expect(dcu[0]?.scope).toContain("Non-EU");
    expect(dcu[1]?.scope).toContain("Irish and EU");
  });
  it("uses Trinity Business School's published 23:59 Irish Standard Time cutoff", () => {
    const trinity = entries.find(e => e.name === "Trinity College Dublin");
    expect(trinity?.closesAt).toBe("2027-07-31T23:59:00+01:00");
    expect(trinity?.scope).toContain("MSc programmes only");
  });
  it("uses Auckland's different international and domestic Semester 2 dates", () => {
    const auckland = entries.filter(e => e.name === "University of Auckland" && e.intake === "Semester 2 2027");
    expect(auckland.map(e => e.deadline)).toEqual(["2027-06-08", "2027-07-04"]);
    expect(auckland[0]?.scope).toContain("International");
    expect(auckland[1]?.scope).toContain("Domestic");
  });
  it("excludes expired records and retains source links and applicant scope for every addition", () => {
    expect(entries).toHaveLength(47);
    for (const entry of entries) {
      expect(deadlineTime(entry)).toBeGreaterThan(Date.parse("2026-12-11T08:51:00Z"));
      expect(entry.sourceUrl).toMatch(/^https:\/\//);
      expect(entry.scope?.length).toBeGreaterThan(20);
      expect(entry.timeNote?.length).toBeGreaterThan(20);
    }
  });
  it("does not turn UTS's undated international schedule into a 2027 deadline", () => {
    const uts = entries.filter(e => e.name === "UTS Sydney");
    expect(uts).toHaveLength(3);
    expect(uts.every(e => e.scope?.startsWith("Domestic postgraduate"))).toBe(true);
  });
  it("keeps LMU's non-EU and EU summer 2027 deadlines separate", () => {
    const lmu = entries.filter(e => e.name === "LMU Munich" && e.intake === "Summer 2027");
    expect(lmu.map(e => e.deadline)).toEqual(["2027-01-15", "2027-03-31"]);
    expect(lmu[0].scope).toContain("Non-EU");
  });

  it("does not show ETH's closed international master's deadline", () => {
    const eth = entries.filter(e => e.name === "ETH Zurich");
    expect(eth.every(e => e.deadline > "2026-12-14")).toBe(true);
    expect(eth.find(e => e.intake.includes("Master"))?.closesAt).toBe("2027-04-30T11:59:00+02:00");
  });

  it("lists no Netherlands deadline because none was officially confirmed", () => {
    expect(entries.some(e => e.country === "Netherlands")).toBe(false);
  });
});