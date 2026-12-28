export const NEW_YEAR_LOGO_URL = "/mission-logo-transparent.png";

export function NewYearLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src={NEW_YEAR_LOGO_URL}
      alt="Mission Career — Happy New Year"
      className={className}
      draggable={false}
      data-new-year-logo
    />
  );
}
