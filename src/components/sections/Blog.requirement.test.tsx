// @vitest-environment jsdom
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode, Ref } from "react";
import { Blog } from "./Blog";

const content = vi.hoisted(() => ({
  fetchPosts: vi.fn(),
  fetchPostPreviews: vi.fn(),
  fetchPostImage: vi.fn(),
}));

vi.mock("@/lib/content-store", () => content);
vi.mock("@tanstack/react-router", () => ({
  Link: ({ children, params, className, ref }: { children: ReactNode; params: { id: string }; className?: string; ref?: Ref<HTMLAnchorElement> }) => (
    <a ref={ref} href={`/blog/${params.id}`} className={className}>{children}</a>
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
    vi.stubGlobal("IntersectionObserver", class {
      constructor(private callback: IntersectionObserverCallback) {}
      observe(target: Element) {
        this.callback([{ target, isIntersecting: true } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
      }
      disconnect() {}
    });
    content.fetchPosts.mockResolvedValue([]);
    content.fetchPostPreviews.mockResolvedValue([publishedPost]);
    content.fetchPostImage.mockResolvedValue("data:image/jpeg;base64,thumbnail");
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it("A visitor sees a published scholarship post and its article link", async () => {
    render(<Blog />);

    expect(await screen.findByText("University of Exeter Scholarship 2027/28")).toBeTruthy();
    const articleLink = screen.getByRole("link", { name: /University of Exeter Scholarship 2027\/28/ });
    expect(articleLink.getAttribute("href")).toBe("/blog/post-exeter");
    expect(screen.queryByText("New blog posts coming soon")).toBeNull();
    expect(await screen.findByRole("img", { name: publishedPost.title })).toBeTruthy();
  });
});

describe("Blog photos load without overwhelming the website", () => {
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it("A visitor's blog photos are requested one at a time as cards approach the screen", async () => {
    const callbacks: Array<IntersectionObserverCallback> = [];
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: IntersectionObserverCallback) { callbacks.push(callback); }
      observe() {}
      disconnect() {}
    });
    let finishFirst: (src: string) => void = () => {};
    content.fetchPostPreviews.mockResolvedValue([
      publishedPost,
      { ...publishedPost, id: "post-ireland", title: "Study in Ireland 2027" },
    ]);
    content.fetchPostImage
      .mockImplementationOnce(() => new Promise<string>((resolve) => { finishFirst = resolve; }))
      .mockResolvedValueOnce("/ireland.webp");

    render(<Blog />);
    expect(await screen.findByText("Study in Ireland 2027")).toBeTruthy();
    expect(content.fetchPostImage).not.toHaveBeenCalled();

    await act(async () => {
      callbacks.forEach((callback) => callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
    });
    expect(content.fetchPostImage).toHaveBeenCalledTimes(1);

    await act(async () => { finishFirst("/exeter.webp"); });
    await waitFor(() => expect(content.fetchPostImage).toHaveBeenCalledTimes(2));
  });

  it("A visitor can read both posts and see the next photo when one photo request fails", async () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    content.fetchPostPreviews.mockResolvedValue([
      publishedPost,
      { ...publishedPost, id: "post-ireland", title: "Study in Ireland 2027" },
    ]);
    content.fetchPostImage
      .mockRejectedValueOnce(new Error("Photo service unavailable"))
      .mockResolvedValueOnce("/ireland.webp");

    render(<Blog />);
    expect(await screen.findByRole("img", { name: "Study in Ireland 2027" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /University of Exeter Scholarship 2027\/28/ }).getAttribute("href")).toBe("/blog/post-exeter");
    expect(content.fetchPostImage).toHaveBeenCalledTimes(2);
  });
});
