import { ArrowRight, Gift } from "lucide-react";

function SantaAndReindeer() {
  return (
    <svg
      viewBox="0 0 760 330"
      className="h-auto w-full max-w-2xl"
      role="img"
      aria-label="Santa carrying gifts with his reindeer"
    >
      <defs>
        <linearGradient id="sleigh-red" x1="0" x2="1">
          <stop offset="0" stopColor="#f05a62" />
          <stop offset="1" stopColor="#a9102b" />
        </linearGradient>
      </defs>
      <g className="santa-reindeer">
        <path d="M483 209 C517 166 567 151 616 166 C643 175 652 199 637 216 C616 239 549 239 500 230 Z" fill="#a96b42" />
        <path d="M606 174 C618 135 640 108 667 110 C692 113 696 143 677 159 L649 190 Z" fill="#b97b50" />
        <path d="M665 116 C687 101 716 112 718 131 C719 148 698 158 678 151 Z" fill="#c98b5b" />
        <ellipse cx="714" cy="137" rx="13" ry="10" fill="#ef3348" />
        <circle cx="695" cy="124" r="4" fill="#231b1a" />
        <path d="M670 111 L655 74 M657 84 L641 71 M660 91 L677 75 M684 110 L696 74 M694 84 L710 69 M691 94 L677 79" fill="none" stroke="#6d432e" strokeWidth="8" strokeLinecap="round" />
        <path d="M523 225 L510 295 M559 232 L566 295 M609 226 L622 291" fill="none" stroke="#78462f" strokeWidth="13" strokeLinecap="round" />
        <path d="M495 296 H519 M554 296 H577 M611 292 H635" stroke="#2f2523" strokeWidth="12" strokeLinecap="round" />
        <path d="M490 193 C454 181 448 154 462 136 C479 115 506 132 508 158" fill="#a96b42" />
        <path d="M466 137 L447 125" stroke="#78462f" strokeWidth="9" strokeLinecap="round" />
        <path d="M646 179 C563 192 477 209 385 226" fill="none" stroke="#d9af54" strokeWidth="5" />
        <circle cx="535" cy="190" r="7" fill="#f5d778" />
        <circle cx="578" cy="181" r="7" fill="#f5d778" />
      </g>
      <g className="santa-sleigh">
        <path d="M96 229 C155 253 273 258 390 225 L364 278 H143 C117 270 101 253 96 229 Z" fill="url(#sleigh-red)" />
        <path d="M74 285 C154 310 322 312 411 275 M390 275 L425 258" fill="none" stroke="#e4bc62" strokeWidth="11" strokeLinecap="round" />
        <path d="M128 226 C132 177 159 148 207 151 L264 222 Z" fill="#7d1528" />
        <path d="M151 188 C126 158 132 103 173 87 C209 73 249 98 253 137 L242 194 Z" fill="#c72c43" />
        <circle cx="197" cy="96" r="40" fill="#f2bd96" />
        <path d="M157 90 C156 50 181 25 214 30 C240 33 254 48 260 70 C237 58 211 65 196 84 Z" fill="#d92540" />
        <path d="M154 83 C180 69 216 66 241 77" fill="none" stroke="#fff9eb" strokeWidth="19" strokeLinecap="round" />
        <circle cx="260" cy="68" r="17" fill="#fff9eb" />
        <path d="M165 105 C164 146 186 164 208 157 C236 149 241 119 229 99 C219 114 204 116 195 103 C187 116 175 115 165 105 Z" fill="#fff9eb" />
        <circle cx="183" cy="91" r="4" fill="#2f2523" />
        <circle cx="215" cy="88" r="4" fill="#2f2523" />
        <path d="M191 104 Q202 113 214 102" fill="none" stroke="#9d5147" strokeWidth="4" strokeLinecap="round" />
        <path d="M155 149 C127 149 108 168 95 191" fill="none" stroke="#c72c43" strokeWidth="25" strokeLinecap="round" />
        <circle cx="92" cy="195" r="15" fill="#fff9eb" />
        <path d="M244 148 C277 148 301 173 316 198" fill="none" stroke="#c72c43" strokeWidth="25" strokeLinecap="round" />
        <circle cx="319" cy="200" r="15" fill="#fff9eb" />
        <rect x="275" y="116" width="73" height="76" rx="8" fill="#e3aa3c" />
        <path d="M311 116 V192 M275 143 H348" stroke="#fff1b8" strokeWidth="10" />
        <path d="M311 116 C285 101 292 84 311 104 C330 83 340 102 311 116 Z" fill="#d92540" />
        <rect x="335" y="143" width="60" height="63" rx="7" fill="#f6e3b0" />
        <path d="M365 143 V206 M335 168 H395" stroke="#c72c43" strokeWidth="9" />
      </g>
      <g className="santa-stars" fill="#f7d778">
        <path d="M52 90 l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z" />
        <path d="M412 79 l5 11 12 2-9 8 2 12-10-6-11 6 3-12-9-8 12-2Z" />
        <circle cx="402" cy="139" r="7" />
        <circle cx="71" cy="175" r="6" />
      </g>
    </svg>
  );
}

export function SantaArrival({ onContinue }: { onContinue: () => void }) {
  return (
    <div className="flex min-h-full flex-col items-center justify-center px-5 py-16 text-center">
      <p className="christmas-arrival-kicker text-sm font-bold uppercase tracking-[0.28em] text-primary-foreground/75">
        A special delivery for you
      </p>
      <h1 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight text-primary-foreground md:text-6xl">
        Santa has brought your gifts!
      </h1>
      <p className="mt-4 max-w-xl text-base text-primary-foreground/85 md:text-lg">
        His reindeer is carrying four gift boxes. Unwrap them, play the games and win study-abroad discounts.
      </p>
      <div className="santa-arrival-scene mt-4 w-full max-w-3xl">
        <SantaAndReindeer />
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
