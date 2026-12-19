import { useEffect, useRef, useState } from "react";
import { Bell, Gift, Snowflake, Star } from "lucide-react";

type GameProps = { onWin: () => void };

function GameProgress({ value, total }: { value: number; total: number }) {
  return <div className="gift-game-progress" aria-hidden="true"><span style={{ width: `${value / total * 100}%` }} /></div>;
}

export function SnowflakeSprint({ onWin }: GameProps) {
  const [caught, setCaught] = useState<number[]>([]);

  const catchFlake = (flake: number) => {
    if (caught.includes(flake)) return;
    const next = [...caught, flake];
    setCaught(next);
    if (next.length === 6) onWin();
  };

  return (
    <div>
      <p className="text-sm text-muted-foreground">Catch all six snowflakes to open your 5% reward.</p>
      <GameProgress value={caught.length} total={6} />
      <div className="gift-snowfield mt-5 grid grid-cols-3 gap-3" aria-label="Snowflakes to catch">
        {[1, 2, 3, 4, 5, 6].map((flake) => {
          const isCaught = caught.includes(flake);
          return (
            <button
              key={flake}
              type="button"
              aria-label={`Catch snowflake ${flake}`}
              aria-pressed={isCaught}
              disabled={isCaught}
              onClick={() => catchFlake(flake)}
              className="gift-snowflake-target flex aspect-square items-center justify-center rounded-2xl border border-border bg-secondary text-primary transition-all hover:-translate-y-1 hover:border-primary disabled:opacity-25"
            >
              <Snowflake className="h-9 w-9" />
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm font-semibold text-foreground">{caught.length} / 6 caught</p>
    </div>
  );
}

const MEMORY_DECK = [0, 2, 1, 3, 2, 0, 3, 1];
const MEMORY_ICONS = [Gift, Snowflake, Star, Bell];

export function GiftMatch({ onWin }: GameProps) {
  const [opened, setOpened] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const closeTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const turnCard = (index: number) => {
    const symbol = MEMORY_DECK[index];
    if (symbol === undefined || opened.length === 2 || opened.includes(index) || matched.includes(symbol)) return;
    const next = [...opened, index];
    setOpened(next);
    if (next.length !== 2) return;

    const firstIndex = next[0];
    const firstSymbol = firstIndex === undefined ? undefined : MEMORY_DECK[firstIndex];
    if (firstSymbol === symbol) {
      const nextMatched = [...matched, symbol];
      setMatched(nextMatched);
      setOpened([]);
      if (nextMatched.length === MEMORY_ICONS.length) onWin();
    } else {
      closeTimer.current = window.setTimeout(() => setOpened([]), 650);
    }
  };

  return (
    <div>
      <p className="text-sm text-muted-foreground">Match all four pairs to open your 10% reward.</p>
      <GameProgress value={matched.length} total={4} />
      <div className="mt-5 grid grid-cols-4 gap-2.5" aria-label="Gift matching cards">
        {MEMORY_DECK.map((symbol, index) => {
          const visible = opened.includes(index) || matched.includes(symbol);
          const Icon = MEMORY_ICONS[symbol] ?? Gift;
          return (
            <button
              key={index}
              type="button"
              aria-label={`Memory card ${index + 1}`}
              aria-pressed={visible}
              onClick={() => turnCard(index)}
              className={`gift-memory-card ${visible ? "gift-memory-revealed" : ""} flex aspect-square items-center justify-center rounded-xl border border-border bg-secondary text-primary transition-transform hover:-translate-y-0.5`}
            >
              {visible ? <Icon className="h-7 w-7" /> : <span className="text-2xl font-extrabold">?</span>}
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-sm font-semibold text-foreground">{matched.length} / 4 pairs matched</p>
    </div>
  );
}

const QUIZ = [
  {
    question: "Which document tells a university about your study goals?",
    answers: ["SOP", "Boarding pass", "Bank statement"],
    correct: "SOP",
  },
  {
    question: "What usually proves your English-language ability?",
    answers: ["IELTS", "Visa photo", "Flight ticket"],
    correct: "IELTS",
  },
  {
    question: "What do universities issue when they accept you?",
    answers: ["Offer letter", "Shopping receipt", "Hotel voucher"],
    correct: "Offer letter",
  },
];

export function StudyQuiz({ onWin }: GameProps) {
  const [index, setIndex] = useState(0);
  const [message, setMessage] = useState("Choose an answer to continue.");
  const question = QUIZ[index] ?? QUIZ[0]!;

  const answer = (choice: string) => {
    if (choice !== question.correct) {
      setMessage("Not quite — try another answer.");
      return;
    }
    if (index === QUIZ.length - 1) {
      onWin();
      return;
    }
    setIndex(index + 1);
    setMessage("Correct! Keep going.");
  };

  return (
    <div>
      <p className="text-sm text-muted-foreground">Answer three study-abroad questions for your 15% reward.</p>
      <GameProgress value={index} total={QUIZ.length} />
      <p className="mt-4 text-xs font-bold uppercase tracking-wider text-primary">Question {index + 1} of {QUIZ.length}</p>
      <h3 className="mt-2 text-xl font-bold text-foreground">{question.question}</h3>
      <div className="mt-4 grid gap-2.5">
        {question.answers.map((choice) => (
          <button
            key={choice}
            type="button"
            onClick={() => answer(choice)}
            className="rounded-xl border border-border bg-secondary px-4 py-3 text-left font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {choice}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm font-medium text-muted-foreground" aria-live="polite">{message}</p>
    </div>
  );
}

const WORDS = [
  { scrambled: "RASHCOLIPSH", answer: "SCHOLARSHIP", hint: "A financial award for your studies" },
  { scrambled: "NOISIMDSA", answer: "ADMISSION", hint: "Acceptance into a university" },
  { scrambled: "SAVI", answer: "VISA", hint: "Permission to enter your study destination" },
];

export function GoldenWordPuzzle({ onWin }: GameProps) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const word = WORDS[index] ?? WORDS[0]!;

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (value.trim().toUpperCase() !== word.answer) {
      setError("That spelling does not match yet. Use the hint and try again.");
      return;
    }
    if (index === WORDS.length - 1) {
      onWin();
      return;
    }
    setIndex(index + 1);
    setValue("");
    setError("");
  };

  return (
    <div>
      <p className="text-sm text-muted-foreground">Unscramble all three words to open the golden 100% reward.</p>
      <GameProgress value={index} total={WORDS.length} />
      <p className="mt-4 text-xs font-bold uppercase tracking-wider text-primary">Golden word {index + 1} of {WORDS.length}</p>
      <p className="mt-3 rounded-2xl bg-secondary p-4 text-center text-2xl font-extrabold tracking-[0.18em] text-foreground">{word.scrambled}</p>
      <p className="mt-2 text-sm text-muted-foreground">Hint: {word.hint}</p>
      <form onSubmit={submit} className="mt-4">
        <label htmlFor="golden-word" className="text-sm font-semibold text-foreground">Your answer</label>
        <input
          id="golden-word"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          autoComplete="off"
          className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 uppercase text-foreground"
        />
        {error && <p className="mt-2 text-sm text-primary" role="alert">{error}</p>}
        <button type="submit" className="mt-3 w-full rounded-xl bg-gradient-primary px-4 py-3 font-bold text-primary-foreground">
          Unlock word
        </button>
      </form>
    </div>
  );
}
