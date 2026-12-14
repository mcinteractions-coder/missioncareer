// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { Route } from "@/routes/admin";

const api = vi.hoisted(() => ({ verify: vi.fn(), list: vi.fn(), unavailable: vi.fn() }));
vi.mock("@tanstack/react-start", () => ({ useServerFn: (fn: unknown) => fn }));
vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options }),
  Link: ({ children }: { children: ReactNode }) => <a>{children}</a>,
}));
vi.mock("@/components/sections/Booking", () => ({ Booking: () => null }));
vi.mock("@/components/sections/SeminarDeck", () => ({ SeminarDeck: () => null }));
vi.mock("@/components/CallerRewards", () => ({ CallerRewards: () => null }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {
  channel: () => { const channel = { on: () => channel, subscribe: () => channel }; return channel; },
  removeChannel: vi.fn(),
} }));
vi.mock("@/lib/admin.functions", () => ({
  adminVerifyAccess: api.verify, adminListPosts: api.list,
  adminAddPost: api.unavailable, adminDeletePost: api.unavailable, adminUpdatePost: api.unavailable,
  adminListLeads: api.unavailable, adminDeleteLead: api.unavailable, adminSwapOrder: api.unavailable,
  adminListBookings: api.unavailable, adminDeleteBooking: api.unavailable, adminAnalytics: api.unavailable,
  adminListSessions: api.unavailable, adminSessionDetail: api.unavailable, adminAiInsights: api.unavailable,
  adminWhatsAppPopupStats: api.unavailable, adminListDreamCards: api.unavailable, adminDeleteDreamCard: api.unavailable,
}));
const Admin = Route.options.component as () => ReactNode;
beforeEach(() => {
  sessionStorage.clear();
  vi.clearAllMocks();
  api.unavailable.mockRejectedValue(new Error("External service unavailable"));
});
afterEach(cleanup);

describe("Only verified admins can read unpublished posts and stories", () => {
  it("An invalid saved sign-in cannot unlock the admin content screen", async () => {
    sessionStorage.setItem("mc_admin", "1");
    sessionStorage.setItem("mc_admin_pin", "invalid-test-pin");
    api.verify.mockRejectedValue(new Error("Unauthorized"));
    render(<Admin />);
    await waitFor(() => expect(sessionStorage.getItem("mc_admin")).toBeNull());
    expect(screen.getByRole("heading", { name: "Admin Access" })).toBeTruthy();
    expect(api.list).not.toHaveBeenCalled();
  });
  it("A visitor with an invalid PIN cannot enter the admin content screen", async () => {
    api.verify.mockRejectedValue(new Error("Unauthorized"));
    render(<Admin />);
    fireEvent.change(screen.getByLabelText("Admin PIN"), { target: { value: "invalid-test-pin" } });
    fireEvent.click(screen.getByRole("button", { name: "Unlock" }));
    expect(await screen.findByText("Invalid PIN")).toBeTruthy();
    expect(api.list).not.toHaveBeenCalled();
  });
  it("A verified admin can read unpublished blog articles in the admin list", async () => {
    api.verify.mockResolvedValue({ ok: true });
    api.list.mockResolvedValue([{ id: "draft", kind: "blog", title: "Unpublished article", text: "Private text", active: false }]);
    render(<Admin />);
    fireEvent.change(screen.getByLabelText("Admin PIN"), { target: { value: "test-admin-pin" } });
    fireEvent.click(screen.getByRole("button", { name: "Unlock" }));
    fireEvent.click(await screen.findByRole("button", { name: "Blog Posts" }));
    expect(await screen.findByText("Unpublished article")).toBeTruthy();
    expect(api.list).toHaveBeenCalledWith({ data: { pin: "test-admin-pin", kind: "blog" } });
  });
  it("A verified admin can read unpublished stories in the admin list", async () => {
    api.verify.mockResolvedValue({ ok: true });
    api.list.mockResolvedValue([{ id: "draft", kind: "success", title: "Unpublished story", text: "Private text", active: false }]);
    render(<Admin />);
    fireEvent.change(screen.getByLabelText("Admin PIN"), { target: { value: "test-admin-pin" } });
    fireEvent.click(screen.getByRole("button", { name: "Unlock" }));
    fireEvent.click(await screen.findByRole("button", { name: "Success Stories" }));
    expect(await screen.findByText("Unpublished story")).toBeTruthy();
    expect(api.list).toHaveBeenCalledWith({ data: { pin: "test-admin-pin", kind: "success" } });
  });
});
