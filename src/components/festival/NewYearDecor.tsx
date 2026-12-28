import { Sparkles, Star } from "lucide-react";

const FIREWORKS = [
  { left: "7%", top: "17%", delay: "-1.4s" },
  { left: "22%", top: "38%", delay: "-3.1s" },
  { left: "39%", top: "12%", delay: "-2.2s" },
  { left: "58%", top: "28%", delay: "-4s" },
  { left: "76%", top: "14%", delay: "-2.8s" },
  { left: "91%", top: "42%", delay: "-0.8s" },
  { left: "14%", top: "72%", delay: "-3.6s" },
  { left: "84%", top: "76%", delay: "-2s" },
];

const CONFETTI = [
  { left: "4%", top: "8%", delay: "-2s", duration: "13s", color: "gold" },
  { left: "13%", top: "28%", delay: "-8s", duration: "17s", color: "lilac" },
  { left: "27%", top: "6%", delay: "-5s", duration: "15s", color: "white" },
  { left: "36%", top: "48%", delay: "-11s", duration: "18s", color: "gold" },
  { left: "48%", top: "18%", delay: "-4s", duration: "14s", color: "lilac" },
  { left: "62%", top: "8%", delay: "-9s", duration: "16s", color: "white" },
  { left: "71%", top: "52%", delay: "-1s", duration: "19s", color: "gold" },
  { left: "82%", top: "22%", delay: "-7s", duration: "15s", color: "lilac" },
  { left: "95%", top: "10%", delay: "-12s", duration: "18s", color: "white" },
  { left: "55%", top: "70%", delay: "-6s", duration: "17s", color: "gold" },
];

export function NewYearDecor() {
  return (
    <div className="new-year-sky" aria-hidden="true">
      <div className="new-year-fireworks">
        {FIREWORKS.map((firework, index) => (
          <span
            key={firework.left}
            className={`new-year-firework new-year-firework-${(index % 3) + 1}`}
            style={{ left: firework.left, top: firework.top, animationDelay: firework.delay }}
          >
            <Sparkles strokeWidth={1.35} />
          </span>
        ))}
      </div>
      <div className="new-year-confetti">
        {CONFETTI.map((piece, index) => (
          <span
            key={`${piece.left}-${piece.top}`}
            className={`new-year-confetti-bit new-year-confetti-${piece.color}`}
            style={{
              left: piece.left,
              top: piece.top,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              transform: `rotate(${index * 31}deg)`,
            }}
          />
        ))}
      </div>
      <Star className="new-year-star new-year-star-one" />
      <Star className="new-year-star new-year-star-two" />
    </div>
  );
}
