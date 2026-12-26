// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { Deadlines } from "./Deadlines";
import { WorldMap } from "./WorldMap";
import { Globe3D } from "./Globe3D";
import { DocumentGrader } from "./DocumentGrader";

const grade = vi.hoisted(() => vi.fn());

vi.mock("react-simple-maps", () => ({
  ComposableMap: () => null,
  Geographies: () => null,
  Geography: () => null,
  Marker: () => null,
  Line: () => null,
}));

vi.mock("@react-three/fiber", () => ({
  Canvas: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  useFrame: () => undefined,
}));

vi.mock("@react-three/drei", () => ({
  OrbitControls: () => null,
  Stars: () => null,
  Html: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/lib/grader.functions", () => ({ gradeDocument: {} }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: () => grade }));

const metric = { score: 80, verdict: "Clear", notes: "Specific enough." };
const gradeResult = {
  overallScore: 80,
  grade: "B+",
  oneLineSummary: "A clear draft with room for stronger evidence.",
  wordCount: 60,
  readingLevel: "Undergraduate",
  metrics: {
    clarity: metric,
    structure: metric,
    grammar: metric,
    vocabulary: metric,
    relevance: metric,
    impact: metric,
    originality: metric,
    formatting: metric,
  },
  aiDetection: {
    aiLikelihoodPercent: 10,
    verdict: "Mostly personal",
    reasoning: "The draft includes individual choices.",
    flaggedPhrases: [],
  },
  plagiarismRisk: {
    riskPercent: 5,
    verdict: "Low risk",
    clichedPhrases: [],
    note: "This is a cliché estimate, not a web check.",
  },
  strengths: ["Clear motivation"],
  weaknesses: ["Needs an example"],
  lineByLineSuggestions: [],
  rewriteTips: ["Add evidence", "Explain your choice", "Shorten the ending"],
};

describe("Public counseling buttons open the contact form", () => {
  beforeEach(() => {
    grade.mockResolvedValue(gradeResult);
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("A visitor using a deadline card reaches the contact form", () => {
    render(<Deadlines />);
    fireEvent.change(screen.getByPlaceholderText("Search university..."), {
      target: { value: "University of Amsterdam" },
    });

    const links = screen.getAllByRole("link", { name: /Apply to University of Amsterdam/ });
    expect(links).toHaveLength(3);
    expect(links.every(link => link.getAttribute("href") === "#contact")).toBe(true);
  });

  it("A visitor using a country map reaches the contact form", () => {
    render(<WorldMap />);

    expect(screen.getByRole("link", { name: /Free counseling for/ }).getAttribute("href")).toBe("#contact");
  });

  it("A visitor selecting Canada on the map sees Canada's counseling link", () => {
    render(<WorldMap />);
    fireEvent.click(screen.getByRole("button", { name: "🇨🇦 Canada" }));

    expect(screen.getByRole("link", { name: "Free counseling for Canada" }).getAttribute("href")).toBe("#contact");
    expect(screen.queryByRole("link", { name: "Free counseling for USA" })).toBeNull();
  });

  it("A visitor who selects a globe university reaches the contact form", async () => {
    const { container } = render(<Globe3D />);
    const firstUniversityPin = container.querySelectorAll("mesh")[3];
    expect(firstUniversityPin).toBeDefined();
    fireEvent.click(firstUniversityPin as Element);

    const link = await screen.findByRole("link", { name: "Get Free Counselling →" });
    expect(link.getAttribute("href")).toBe("#contact");
  });

  it("A visitor who receives a document review reaches the contact form", async () => {
    render(<DocumentGrader />);
    fireEvent.change(screen.getByPlaceholderText("Paste your SOP here..."), {
      target: { value: "I want to study environmental economics because my community work showed how policy shapes local decisions." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Grade My Document" }));

    const link = await screen.findByRole("link", { name: "Get Expert Review from Mission Career →" });
    expect(link.getAttribute("href")).toBe("#contact");
  });
});
