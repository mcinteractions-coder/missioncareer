import { useEffect, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { NewYearDecor } from "./NewYearDecor";
import { NewYearGiftExperience } from "./gifts/NewYearGiftExperience";

export function isNewYearRoute(pathname: string) {
  return !pathname.startsWith("/admin");
}

export function NewYearTheme({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const active = isNewYearRoute(pathname);

  // Menus and dialogs can render outside the wrapper, so mirror the tokens on body.
  useEffect(() => {
    document.body.classList.toggle("theme-new-year", active);
    return () => document.body.classList.remove("theme-new-year");
  }, [active]);

  return (
    <div className={active ? "theme-new-year min-h-screen" : "min-h-screen"}>
      {children}
      {active && <NewYearDecor />}
      {active && <NewYearGiftExperience />}
    </div>
  );
}
