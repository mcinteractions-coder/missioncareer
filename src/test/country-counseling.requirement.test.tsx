// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { Route } from "@/routes/study-abroad.$country";
import { Contact } from "@/components/sections/Contact";
import { IntroSplash } from "@/components/IntroSplash";
import { COUNTRY_GUIDES } from "@/data/country-guides";

const state = vi.hoisted(() => ({ guide: {} as unknown }));
vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options, useLoaderData: () => state.guide }),
  notFound: () => new Error("Not found"),
  Link: ({ to, hash, children, ...props }: { to: string; hash?: string; children: ReactNode }) =>
    <a {...props} href={`${to}${hash ? `#${hash}` : ""}`}>{children}</a>,
}));
vi.mock("@/components/CountryLeadForm", () => ({ CountryLeadForm: () => null }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
afterEach(() => { cleanup(); vi.useRealTimers(); sessionStorage.clear(); vi.restoreAllMocks(); vi.unstubAllGlobals(); window.history.replaceState({}, "", "/"); });

describe("Public counseling buttons open the contact form", () => {
  it("A visitor in every country guide can follow the session link to Contact", () => {
    const Page = (Route as unknown as { options: { component: () => ReactNode } }).options.component;
    for (const guide of COUNTRY_GUIDES) {
      state.guide = guide;
      render(<Page />);
      expect(screen.getByRole("link", { name: /Book a Free Session/ }).getAttribute("href")).toBe("/#contact");
      cleanup();
    }
  });
  it("A visitor pressing Book Your Slot in the intro is scrolled to Contact", () => {
    vi.useFakeTimers();
    sessionStorage.clear();
    const scroll = vi.fn();
    const { container } = render(<><section id="contact">Contact</section><IntroSplash /></>);
    const contact = container.querySelector("#contact");
    expect(contact).not.toBeNull();
    Object.defineProperty(contact, "scrollIntoView", { value: scroll });
    fireEvent.click(screen.getByRole("button", { name: "Book Your Slot→" }));
    vi.advanceTimersByTime(700);
    expect(scroll).toHaveBeenCalledWith({ behavior: "smooth" });
  });
  it("A visitor arriving at Contact stays at the form when other homepage cards change height", () => {
    window.history.replaceState({}, "", "/#contact");
    let resize = () => {};
    vi.stubGlobal("ResizeObserver", class {
      constructor(callback: () => void) { resize = callback; }
      observe() {}
      disconnect() {}
    });
    vi.stubGlobal("requestAnimationFrame", (callback: () => void) => { callback(); return 1; });
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    const scroll = vi.fn();
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", { configurable: true, value: scroll });
    render(<Contact />);
    expect(scroll).toHaveBeenCalledWith({ behavior: "instant", block: "start" });
    scroll.mockClear();
    resize();
    expect(scroll).toHaveBeenCalledTimes(1);
  });
  it("A visitor who starts scrolling is no longer held at the Contact form", () => {
    window.history.replaceState({}, "", "/#contact");
    const disconnect = vi.fn();
    vi.stubGlobal("ResizeObserver", class {
      observe() {}
      disconnect = disconnect;
    });
    vi.stubGlobal("requestAnimationFrame", (callback: () => void) => { callback(); return 1; });
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    Object.defineProperty(HTMLElement.prototype, "scrollIntoView", { configurable: true, value: vi.fn() });
    render(<Contact />);
    expect(disconnect).not.toHaveBeenCalled();
    fireEvent.wheel(window);
    expect(disconnect).toHaveBeenCalledTimes(1);
  });

});

describe("Country guides list each scholarship once", () => {
  it("A visitor to the UAE guide sees University merit scholarships only once", () => {
    const guide = COUNTRY_GUIDES.find((item) => item.slug === "uae");
    expect(guide).toBeDefined();
    state.guide = guide;
    const Page = (Route as unknown as { options: { component: () => ReactNode } }).options.component;
    render(<Page />);
    expect(screen.getAllByText("University merit scholarships", { exact: true })).toHaveLength(1);
  });
});
