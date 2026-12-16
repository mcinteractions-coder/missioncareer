import { describe, expect, it, vi } from "vitest";
import { Route as courses } from "@/routes/study-course";
import { Route as reasons } from "@/routes/why-study-abroad";
import { Route as steps } from "@/routes/steps-to-study-abroad";
import { Route as games } from "@/routes/diwali-games";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options }),
  redirect: (options: unknown) => options,
}));

function checkRedirect(route: unknown, hash?: string) {
  const options = (route as { options: { beforeLoad: () => void } }).options;
  expect(options.beforeLoad).toThrow(expect.objectContaining({
    to: "/", statusCode: 301, replace: true, ...(hash ? { hash } : {}),
  }));
}

describe("Old page links lead visitors to relevant current content", () => {
  it("A visitor opening the old course page is redirected to study destinations", () => {
    checkRedirect(courses, "destinations");
  });
  it("A visitor opening the old study-abroad benefits page is redirected to About", () => {
    checkRedirect(reasons, "about");
  });
  it("A visitor opening the old steps page is redirected to the study-abroad process", () => {
    checkRedirect(steps, "process");
  });
  it("A visitor opening the retired Diwali page is redirected home without restoring games", () => {
    checkRedirect(games);
  });
});
