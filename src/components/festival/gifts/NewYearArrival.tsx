import { ArrowRight, Gift } from "lucide-react";

function NewYearFireworks() {
  return (
    <svg
      viewBox="0 0 760 330"
      className="new-year-arrival-art mx-auto h-auto w-full max-w-2xl"
      role="img"
      aria-label="New Year fireworks above four gift boxes"
    >
      <defs>
        <linearGradient id="new-year-gift-gradient" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--new-year-gold)" />
          <stop offset="1" stopColor="var(--new-year-purple)" />
        </linearGradient>
      </defs>
      <g className="new-year-arrival-spark" fill="none" strokeLinecap="round">
        <g stroke="var(--new-year-gold)" strokeWidth="5">
          <path d="M145 72V25 M145 72L102 38 M145 72L188 38 M145 72L98 82 M145 72L192 82 M145 72L119 111 M145 72L171 111" />
          <path d="M600 68V20 M600 68L558 34 M600 68L642 34 M600 68L554 79 M600 68L646 79 M600 68L575 106 M600 68L625 106" />
        </g>
        <g stroke="var(--new-year-lilac)" strokeWidth="4">
          <path d="M365 62V22 M365 62L333 35 M365 62L397 35 M365 62L329 73 M365 62L401 73" />
        </g>
        <circle cx="145" cy="72" r="9" fill="var(--new-year-gold)" stroke="none" />
        <circle cx="600" cy="68" r="9" fill="var(--new-year-gold)" stroke="none" />
        <circle cx="365" cy="62" r="7" fill="var(--new-year-lilac)" stroke="none" />
      </g>
      <g className="new-year-gift-group">
        <g transform="translate(118 166)">
          <rect width="102" height="88" rx="12" fill="url(#new-year-gift-gradient)" />
          <path d="M51 0V88 M0 30H102" stroke="var(--new-year-ivory)" strokeWidth="10" />
          <path d="M51 4C24-20 4 8 51 22C98 8 78-20 51 4Z" fill="var(--new-year-gold)" />
        </g>
        <g transform="translate(250 146)">
          <rect width="102" height="108" rx="12" fill="var(--new-year-purple)" />
          <path d="M51 0V108 M0 35H102" stroke="var(--new-year-gold)" strokeWidth="10" />
          <path d="M51 4C24-20 4 8 51 22C98 8 78-20 51 4Z" fill="var(--new-year-lilac)" />
        </g>
        <g transform="translate(382 166)">
          <rect width="102" height="88" rx="12" fill="url(#new-year-gift-gradient)" />
          <path d="M51 0V88 M0 30H102" stroke="var(--new-year-ivory)" strokeWidth="10" />
          <path d="M51 4C24-20 4 8 51 22C98 8 78-20 51 4Z" fill="var(--new-year-gold)" />
        </g>
        <g transform="translate(514 146)">
          <rect width="102" height="108" rx="12" fill="var(--new-year-purple)" />
          <path d="M51 0V108 M0 35H102" stroke="var(--new-year-gold)" strokeWidth="10" />
          <path d="M51 4C24-20 4 8 51 22C98 8 78-20 51 4Z" fill="var(--new-year-lilac)" />
        </g>
      </g>
      <g fill="var(--new-year-gold)">
        <path d="M72 142l6 13 14 2-10 9 3 14-13-7-13 7 3-14-10-9 14-2Z" />
        <path d="M684 142l6 13 14 2-10 9 3 14-13-7-13 7 3-14-10-9 14-2Z" />
      </g>
    </svg>
  );
}

export function NewYearArrival({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="new-year-arrival-content relative flex min-h-full flex-col items-center justify-center px-5 py-16 text-center">
      <p className="new-year-arrival-kicker text-sm font-bold uppercase tracking-[0.28em] text-primary-foreground/75">
        A new year of possibilities
      </p>
      <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl">
        Happy New Year! Your gifts are here
      </h1>
      <p className="mt-4 max-w-xl text-base text-primary-foreground/85 md:text-lg">
        Four gift boxes are waiting. Unwrap them, play the games and win study-abroad discounts.
      </p>
      <div className="new-year-arrival-scene mt-4 w-full max-w-3xl">
        <NewYearFireworks />
      </div>
      <button
        type="button"
        onClick={onContinue}
        className="inline-flex items-center gap-2 rounded-full bg-card px-7 py-3.5 text-base font-bold text-primary shadow-card transition-transform hover:scale-105"
      >
        <Gift className="h-5 w-5" /> See my gifts <ArrowRight className="h-5 w-5" />
      </button>
    </div>
  );
}
