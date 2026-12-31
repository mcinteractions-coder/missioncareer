import { afterEach, describe, expect, it, vi } from "vitest";
import { adminListPosts } from "@/lib/admin.functions";

const db = vi.hoisted(() => ({ photo: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    inputValidator: () => ({ handler: (handler: (input: unknown) => unknown) => handler }),
  }),
}));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from: () => {
      let id = "";
      const query = {
        select: () => query,
        eq: (column: string, value: string) => { if (column === "id") id = value; return query; },
        order: () => query,
        then: (resolve: (value: unknown) => unknown) => Promise.resolve({
          data: [
            { id: "draft-one", kind: "blog", title: "First draft", active: false },
            { id: "draft-two", kind: "blog", title: "Second draft", active: false },
          ], error: null,
        }).then(resolve),
        maybeSingle: () => db.photo(id),
      };
      return query;
    },
  },
}));

afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });

describe("Blog photos load without overwhelming the website", () => {
  it("A verified admin's stored blog photos load one at a time without hiding drafts", async () => {
    vi.stubEnv("ADMIN_PIN", "test-owner-pin");
    let releaseFirst: (value: { data: { image: string }; error: null }) => void = () => {};
    db.photo
      .mockImplementationOnce(() => new Promise((resolve) => { releaseFirst = resolve; }))
      .mockResolvedValueOnce({ data: { image: "/second.webp" }, error: null });
    const pending = adminListPosts({ data: { pin: "test-owner-pin", kind: "blog" } });
    await vi.waitFor(() => expect(db.photo).toHaveBeenCalledTimes(1));
    expect(db.photo).toHaveBeenCalledWith("draft-one");
    releaseFirst({ data: { image: "/first.webp" }, error: null });
    const posts = await pending;
    expect(db.photo).toHaveBeenCalledTimes(2);
    expect(posts.map((post) => ({ id: post.id, active: post.active, image: post.image }))).toEqual([
      { id: "draft-one", active: false, image: "/first.webp" },
      { id: "draft-two", active: false, image: "/second.webp" },
    ]);
  });
});