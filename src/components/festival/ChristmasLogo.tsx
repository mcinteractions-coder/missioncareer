export const CHRISTMAS_LOGO_URL = "/mission-logo-christmas.svg";

export function ChristmasLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src={CHRISTMAS_LOGO_URL}
      alt="Mission Career — Merry Christmas"
      className={className}
      draggable={false}
      data-christmas-logo
    />
  );
}
