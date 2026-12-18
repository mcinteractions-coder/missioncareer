import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ChristmasDecor } from "./ChristmasDecor";
import { ChristmasGiftExperience } from "./gifts/ChristmasGiftExperience";

export function isChristmasRoute(pathname: string) {
  return !pathname.startsWith("/admin");
}

export function ChristmasTheme({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const active = isChristmasRoute(pathname);

  // Menus and dialogs can render outside the wrapper, so mirror the tokens on body.
  useEffect(() => {
    document.body.classList.toggle("theme-christmas", active);
    return () => document.body.classList.remove("theme-christmas");
  }, [active]);

  return (
    <div className={active ? "theme-christmas min-h-screen" : "min-h-screen"}>
      {children}
      {active && <ChristmasDecor />}
      {active && <ChristmasGiftExperience />}
    </div>
  );
}
