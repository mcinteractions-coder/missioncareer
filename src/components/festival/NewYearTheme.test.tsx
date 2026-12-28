// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NewYearTheme, isNewYearRoute } from "./NewYearTheme";

vi.mock("@tanstack/react-router", () => ({
  useRouterState: () => "/compare-countries",
}));
vi.mock("./NewYearDecor", () => ({ NewYearDecor: () => <div data-testid="new-year-decor" /> }));
vi.mock("./gifts/NewYearGiftExperience", () => ({ NewYearGiftExperience: () => null }));

afterEach(cleanup);

describe("NewYearTheme", () => {
  it("keeps admin routes outside the public seasonal theme", () => {
    expect(isNewYearRoute("/admin")).toBe(false);
    expect(isNewYearRoute("/compare-countries")).toBe(true);
  });

  it("applies the New Year theme and decorations around public content and floating controls", () => {
    const { container, getByTestId } = render(
      <NewYearTheme>
        <main>Public page</main>
        <button>Floating control</button>
      </NewYearTheme>,
    );
    expect(container.querySelector(".theme-new-year")).not.toBeNull();
    expect(document.body.classList.contains("theme-new-year")).toBe(true);
    expect(getByTestId("new-year-decor")).toBeDefined();
    expect(container.querySelector(".theme-new-year")?.contains(screen.getByText("Public page"))).toBe(true);
    expect(container.querySelector(".theme-new-year")?.contains(screen.getByRole("button", { name: "Floating control" }))).toBe(true);
  });

  it("cleans the body-level theme up when the wrapper unmounts", () => {
    const { unmount } = render(<NewYearTheme><div>Page</div></NewYearTheme>);
    unmount();
    expect(document.body.classList.contains("theme-new-year")).toBe(false);
  });
});
