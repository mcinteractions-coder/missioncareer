// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { Blog } from "@/components/sections/Blog";
import { Success } from "@/components/sections/Success";
import { fetchPostById, fetchPostImage } from "@/lib/content-store";

const fixtures = vi.hoisted(() => [
  { id: "visible-blog", kind: "blog", title: "Published article", text: "Public text", active: true, created_at: "2026-12-14T00:00:00Z" },
  { id: "083e0dba-ece1-4b8a-9e69-d0365c1a62a1", kind: "blog", title: "Unpublished optimised article", text: "Private text", active: false, created_at: "2026-12-14T00:00:00Z" },
  { id: "private-blog", kind: "blog", title: "Unpublished article", text: "Private text", active: false, created_at: "2026-12-14T00:00:00Z" },
  { id: "visible-story", kind: "success", title: "Published story", text: "Public text", active: true, created_at: "2026-12-14T00:00:00Z" },
  { id: "private-story", kind: "success", title: "Unpublished story", text: "Private text", active: false, created_at: "2026-12-14T00:00:00Z" },
]);
// The network is mocked, not the content reader: removing a publication filter breaks these tests.
vi.mock("@/integrations/supabase/client", () => ({ supabase: { from: () => {
  let rows = [...fixtures];
  const query = {
    select: () => query,
    order: () => query,
    eq: (column: string, value: unknown) => { rows = rows.filter(row => row[column as keyof typeof row] === value); return query; },
    maybeSingle: async () => ({ data: rows[0] ?? null, error: null }),
    then: (resolve: (value: unknown) => unknown) => Promise.resolve({ data: rows, error: null }).then(resolve),
  };
  return query;
} } }));
vi.mock("@tanstack/react-router", () => ({ Link: ({ children }: { children: ReactNode }) => <a>{children}</a> }));
afterEach(cleanup);

describe("Public visitors can read only published posts and stories", () => {
  it("A visitor sees the published article but not the unpublished article on the homepage", async () => {
    render(<Blog />);
    expect(await screen.findByText("Published article")).toBeTruthy();
    expect(screen.queryByText("Unpublished article")).toBeNull();
  });
  it("A visitor sees the published story but not the unpublished story on the homepage", async () => {
    render(<Success />);
    expect(await screen.findByText("Published story")).toBeTruthy();
    expect(screen.queryByText("Unpublished story")).toBeNull();
  });
  it("A visitor cannot open an unpublished article by its identifier", async () => {
    expect(await fetchPostById("private-blog")).toBeNull();
  });
  it("A visitor cannot retrieve an optimised image through an unpublished article", async () => {
    expect(await fetchPostImage("083e0dba-ece1-4b8a-9e69-d0365c1a62a1")).toBeNull();
  });
  it("A visitor cannot retrieve the stored image of an unpublished article", async () => {
    expect(await fetchPostImage("private-blog")).toBeNull();
  });
});
