// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { Route } from "@/routes/compare-countries";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options, useSearch: () => ({}) }),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
afterEach(cleanup);

function openComparison() {
  const Page = (Route as unknown as { options: { component: () => ReactNode } }).options.component;
  render(<Page />);
}

describe("Visitors can change the countries in their comparison", () => {
  it("A visitor removes Canada and sees only Germany and the UK in the comparison", () => {
    openComparison();
    fireEvent.click(screen.getByRole("button", { name: "Remove Canada" }));
    expect(screen.getAllByRole("combobox")).toHaveLength(2);
    expect((screen.getByRole("combobox", { name: "Country 2" }) as HTMLSelectElement).value).toBe("uk");
    expect(screen.queryByRole("img", { name: "Canada flag" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Still confused between Germany and UK?" })).toBeTruthy();
    expect(within(screen.getByRole("region", { name: "Where these numbers come from" })).queryByText("Canada")).toBeNull();
  });

  it("A visitor adds a third country after removing Canada", () => {
    openComparison();
    fireEvent.click(screen.getByRole("button", { name: "Remove Canada" }));
    fireEvent.click(screen.getByRole("button", { name: "Add a third country" }));
    expect(screen.getAllByRole("combobox")).toHaveLength(3);
    expect((screen.getByRole("combobox", { name: "Country 3" }) as HTMLSelectElement).value).toBe("canada");
    expect(screen.queryByRole("button", { name: "Add a third country" })).toBeNull();
  });

  it("A visitor replaces Canada with Australia and sees Australia's costs and guide", () => {
    openComparison();
    fireEvent.change(screen.getByRole("combobox", { name: "Country 2" }), { target: { value: "australia" } });
    expect(screen.getByRole("img", { name: "Australia flag" })).toBeTruthy();
    expect(screen.queryByRole("img", { name: "Canada flag" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Still confused between Germany, Australia and UK?" })).toBeTruthy();
    expect(within(screen.getByRole("region", { name: "Where these numbers come from" })).getByText("Australia")).toBeTruthy();
  });
});