import { describe, expect, it } from "vitest";
import { UNIVERSITIES, FINDER_COUNTRIES, searchUniversities, applyLinks, type University } from "./universities";

const uni = (over: Partial<University>): University => ({
  id: "x", name: "Test University", country: "Germany", city: "Berlin", type: "Public",
  courses: ["Computer Science"], levels: ["Masters"], intakes: ["Fall"],
  ieltsMin: 6.5, greMin: 0, gmatMin: 0, tuitionUSD: 10000, ranking: 100, website: "https://example.org", directorySource: null,
  ...over,
});

describe("university catalogue", () => {
  it("covers all 30 study countries", () => {
    expect(FINDER_COUNTRIES).toHaveLength(30);
  });

  it("has 1000 universities", () => {
    expect(UNIVERSITIES).toHaveLength(1000);
  });

  it("has unique ids and https websites", () => {
    expect(new Set(UNIVERSITIES.map((u) => u.id)).size).toBe(UNIVERSITIES.length);
    for (const u of UNIVERSITIES) expect(u.website.startsWith("https://")).toBe(true);
  });

  it("preserves 515 detailed entries and identifies 485 directory-only additions", () => {
    const additions = UNIVERSITIES.filter((u) => u.directorySource !== null);
    expect(additions).toHaveLength(485);
    expect(UNIVERSITIES.filter((u) => u.directorySource === null)).toHaveLength(515);
    for (const u of additions) {
      expect([u.tuitionUSD, u.ieltsMin, u.greMin, u.gmatMin, u.ranking]).toEqual([null, null, null, null, null]);
      expect(u.courses).toEqual([]);
    }
  });

  it("has no duplicate university names within a country", () => {
    const keys = UNIVERSITIES.map((u) => `${u.country}|${u.name.toLowerCase()}`);
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe("searchUniversities", () => {
  it("does not treat unknown tuition as free tuition", () => {
    expect(searchUniversities({ budget: "Very Low" }, [uni({ tuitionUSD: null })])).toEqual([]);
  });

  it("does not treat unknown IELTS as eligible or not required", () => {
    const list = [uni({ ieltsMin: null })];
    expect(searchUniversities({ ielts: "6.5" }, list)).toEqual([]);
    expect(searchUniversities({ ielts: "Not Required" }, list)).toEqual([]);
    expect(searchUniversities({}, list)).toHaveLength(1);
  });
  it("hides universities whose IELTS minimum is above the student's score", () => {
    const list = [uni({ id: "a", ieltsMin: 7 }), uni({ id: "b", ieltsMin: 6 })];
    expect(searchUniversities({ ielts: "6.5" }, list).map((u) => u.id)).toEqual(["b"]);
  });

  it("puts QS-ranked universities before unranked ones", () => {
    const list = [uni({ id: "u", ranking: null }), uni({ id: "r2", ranking: 200 }), uni({ id: "r1", ranking: 5 })];
    expect(searchUniversities({}, list).map((u) => u.id)).toEqual(["r1", "r2", "u"]);
  });

  it("matches the text search against name or city", () => {
    const list = [uni({ id: "a", name: "Alpha Uni", city: "Munich" }), uni({ id: "b", name: "Beta Uni", city: "Berlin" })];
    expect(searchUniversities({ query: "munich" }, list).map((u) => u.id)).toEqual(["a"]);
  });

  it("keeps only universities inside the chosen tuition band", () => {
    const list = [uni({ id: "free", tuitionUSD: 700 }), uni({ id: "mid", tuitionUSD: 20000 })];
    expect(searchUniversities({ budget: "Very Low" }, list).map((u) => u.id)).toEqual(["free"]);
  });
});


describe("applyLinks", () => {
  it("always starts with the university's own https site", () => {
    for (const u of UNIVERSITIES) {
      const l = applyLinks(u);
      expect(l[0]?.url).toBe(u.website);
      expect(l.every((x) => x.url.startsWith("https://"))).toBe(true);
    }
  });
  it("adds UCAS for UK bachelor's universities", () => {
    const uk = UNIVERSITIES.find((u) => u.country === "UK" && u.levels.includes("Bachelors"));
    expect(uk && applyLinks(uk).some((l) => l.url.includes("ucas.com"))).toBe(true);
  });
});
