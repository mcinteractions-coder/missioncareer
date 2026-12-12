// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { Blog } from "./Blog";

const content = vi.hoisted(() => ({
  fetchPosts: vi.fn(),
  fetchPostPreviews: vi.fn(),
  fetchPostImage: vi.fn(),
}));

vi.mock("@/lib/content-store", () => content);
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, params, className }: { children: ReactNode; params: { id: string }; className?: string }) => (
    <a href={`/blog/${params.id}`} className={className}>{children}</a>
  ),
}));

const publishedPost = {
  id: "post-exeter",
  kind: "blog" as const,
  title: "University of Exeter Scholarship 2027/28",
  text: "Indian nationals can apply for this postgraduate scholarship.",
  created_at: "2026-12-12T07:16:09Z",
};

describe("Published blog posts appear on the homepage", () => {
  beforeEach(() => {
    content.fetchPosts.mockResolvedValue([]);
    content.fetchPostPreviews.mockResolvedValue([publishedPost]);
    content.fetchPostImage.mockResolvedValue("data:image/jpeg;base64,thumbnail");
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it("A visitor sees a published scholarship post and its article link", async () => {
    render(<Blog />);

    expect(await screen.findByText("University of Exeter Scholarship 2027/28")).toBeTruthy();
    const articleLink = screen.getByRole("link", { name: /University of Exeter Scholarship 2027\/28/ });
    expect(articleLink.getAttribute("href")).toBe("/blog/post-exeter");
    expect(screen.queryByText("New blog posts coming soon")).toBeNull();
  });
});
