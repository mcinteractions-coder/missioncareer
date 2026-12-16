import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { adminAnalytics, adminListSessions, adminSessionDetail, adminAiInsights } from "@/lib/admin.functions";

const db = vi.hoisted(() => ({ events: [] as Record<string, unknown>[] }));
vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    inputValidator: () => ({
      handler: (handler: (input: unknown) => unknown) => handler,
    }),
  }),
}));
vi.mock("@/integrations/supabase/client.server", () => ({
  supabaseAdmin: {
    from: (table: string) => {
      const result = { data: table === "visitor_events" ? db.events : [], error: null };
      const query = {
        select: () => query, gte: () => query, order: () => query, eq: () => query,
        not: () => query, limit: () => Promise.resolve(result), maybeSingle: () => Promise.resolve({ data: null, error: null }),
      };
      return query;
    },
  },
}));

beforeEach(() => {
  vi.stubEnv("ADMIN_PIN", "test-owner-pin");
  vi.stubEnv("LOVABLE_API_KEY", "");
  db.events = ["pageview", "heartbeat", "engagement_batch", "click", "section_view", "page_exit", "whatsapp_button_click"].map((event_type, index) => ({
    id: `event-${index}`, session_id: "visitor-visit", path: event_type === "pageview" ? "/" : "/interaction-only",
    event_type, country: "India", city: "Mumbai", device: "mobile", referrer: null,
    created_at: `2026-12-16T08:00:0${index}Z`,
  }));
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
const input = { data: { pin: "test-owner-pin", hours: 24 } };

describe("Analytics count page views separately from clicks and live activity", () => {
  it("The owner sees one pageview after a page visit followed by heartbeats and interactions", async () => {
    const result = await adminAnalytics(input);
    expect(result.totals.pageviews).toBe(1);
    expect(result.byPath).toEqual([{ k: "/", v: 1 }]);
    expect(result.byDevice).toEqual([{ k: "mobile", v: 1 }]);
    expect(result.byCountry).toEqual([{ k: "India", v: 1 }]);
    expect(result.totals.liveVisitors).toBe(1);
    expect(result.liveSessions[0]?.pages).toBe(1);
    expect(result.recentEvents).toHaveLength(7);
  });
  it("The owner sees only actual page visits in the visitor session list", async () => {
    const result = await adminListSessions(input);
    expect(result.sessions[0]?.pageviews).toBe(1);
    expect(result.sessions[0]?.unique_pages).toBe(1);
  });
  it("The owner sees one page in the visit journey while interactions remain available", async () => {
    const result = await adminSessionDetail({ data: { pin: "test-owner-pin", session_id: "visitor-visit" } });
    expect(result.summary.pageviews).toBe(1);
    expect(result.summary.unique_pages).toBe(1);
    expect(result.events).toHaveLength(7);
  });
  it("The owner's AI insights receive page totals without counting clicks as visits", async () => {
    vi.stubEnv("LOVABLE_API_KEY", "test-network-key");
    const network = vi.fn().mockResolvedValue(new Response(JSON.stringify({ choices: [{ message: { content: "One visit." } }] }), { status: 200 }));
    vi.stubGlobal("fetch", network);
    await adminAiInsights(input);
    const options = network.mock.calls[0]?.[1] as { body: string };
    const body = JSON.parse(options.body) as { messages: { content: string }[] };
    expect(body.messages[0]?.content).toContain("Top pages: / (1)");
    expect(body.messages[0]?.content).not.toContain("/interaction-only");
  });
});
