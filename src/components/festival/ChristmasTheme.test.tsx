// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ChristmasTheme, isChristmasRoute } from "./ChristmasTheme";

vi.mock("@tanstack/react-router", () => ({
  useRouterState: () => "/compare-countries",
}));
vi.mock("./ChristmasDecor", () => ({ ChristmasDecor: () => <div data-testid="christmas-decor" /> }));
vi.mock("./gifts/ChristmasGiftExperience", () => ({ ChristmasGiftExperience: () => null }));

afterEach(cleanup);

describe("ChristmasTheme", () => {
  it("keeps admin routes outside the public seasonal theme", () => {
    expect(isChristmasRoute("/admin")).toBe(false);
    expect(isChristmasRoute("/compare-countries")).toBe(true);
  });

  it("applies the theme and decorations around public content and floating controls", () => {
    const { container, getByTestId } = render(
      <ChristmasTheme>
        <main>Public page</main>
        <button>Floating control</button>
      </ChristmasTheme>,
    );
    expect(container.querySelector(".theme-christmas")).not.toBeNull();
    expect(document.body.classList.contains("theme-christmas")).toBe(true);
    expect(getByTestId("christmas-decor")).toBeDefined();
    expect(container.querySelector(".theme-christmas")?.contains(screen.getByText("Public page"))).toBe(true);
    expect(container.querySelector(".theme-christmas")?.contains(screen.getByRole("button", { name: "Floating control" }))).toBe(true);
  });

  it("cleans the body-level theme up when the wrapper unmounts", () => {
    const { unmount } = render(<ChristmasTheme><div>Page</div></ChristmasTheme>);
    unmount();
    expect(document.body.classList.contains("theme-christmas")).toBe(false);
  });
});
