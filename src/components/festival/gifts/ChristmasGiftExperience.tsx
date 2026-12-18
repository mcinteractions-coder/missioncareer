import { useEffect, useState } from "react";
import { ArrowLeft, Check, Gift, PartyPopper, X } from "lucide-react";
import { SantaArrival } from "./SantaArrival";
import { GiftMatch, GoldenWordPuzzle, SnowflakeSprint, StudyQuiz } from "./GiftGames";
import {
  CHRISTMAS_GIFTS,
  ELIGIBLE_DESTINATIONS,
  loadWonRewards,
  saveWonReward,
  type GiftDefinition,
} from "./rewards";

const INTRO_KEY = "mc_christmas_gifts_seen";
type Stage = "arrival" | "gifts" | "unwrap" | "game" | "reward";

function GiftBox({ number, opened = false }: { number: number; opened?: boolean }) {
  return (
    <span className={`christmas-gift-box ${opened ? "christmas-gift-box-open" : ""}`} aria-hidden="true">
      <span className="christmas-gift-lid" />
      <span className="christmas-gift-ribbon" />
      <span className="christmas-gift-base" />
      <span className="christmas-gift-number">{number}</span>
    </span>
  );
}

function Game({ gift, onWin }: { gift: GiftDefinition; onWin: () => void }) {
  switch (gift.id) {
    case "snowflakes": return <SnowflakeSprint onWin={onWin} />;
    case "memory": return <GiftMatch onWin={onWin} />;
    case "quiz": return <StudyQuiz onWin={onWin} />;
    case "words": return <GoldenWordPuzzle onWin={onWin} />;
  }
}

export function ChristmasGiftExperience() {
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState<Stage>("arrival");
  const [selected, setSelected] = useState<GiftDefinition | null>(null);
  const [wonRewards, setWonRewards] = useState<number[]>([]);

  useEffect(() => {
    setWonRewards(loadWonRewards());
    try {
      if (sessionStorage.getItem(INTRO_KEY) !== "1") setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);

  const close = () => {
    try { sessionStorage.setItem(INTRO_KEY, "1"); } catch { /* storage is optional */ }
    setOpen(false);
    setStage("gifts");
  };

  const reopen = () => {
    setStage("gifts");
    setOpen(true);
  };

  const win = (gift: GiftDefinition) => {
    saveWonReward(gift.percent);
    setWonRewards(loadWonRewards());
    setStage("reward");
  };

  if (!open) {
    const bestReward = Math.max(0, ...wonRewards);
    return (
      <button
        type="button"
        onClick={reopen}
        className="fixed bottom-24 left-5 z-40 inline-flex items-center gap-2 rounded-full border border-primary-glow/60 bg-gradient-primary px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-glow transition-transform hover:scale-105 md:bottom-24 md:left-6"
      >
        <Gift className="h-4 w-4" /> Christmas Gifts{bestReward > 0 ? ` · ${bestReward}% won` : ""}
      </button>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[10000] overflow-y-auto bg-gradient-primary"
      role="dialog"
      aria-modal="true"
      aria-label="Santa's Christmas gift games"
    >
      <div className="christmas-gift-stars" aria-hidden="true" />
      <button
        type="button"
        onClick={close}
        aria-label="Close Christmas gifts"
        className="fixed right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-card/90 text-primary shadow-card md:right-7 md:top-7"
      >
        <X className="h-5 w-5" />
      </button>

      {stage === "arrival" && <SantaArrival onContinue={() => setStage("gifts")} />}

      {stage !== "arrival" && (
        <div className="relative z-10 mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center px-4 py-16 md:px-8">
          {stage === "gifts" && (
            <div className="w-full text-center">
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-primary-foreground/70">Santa's gift station</p>
              <h1 className="mt-3 text-4xl font-extrabold text-primary-foreground md:text-5xl">Choose a gift to unwrap</h1>
              <p className="mx-auto mt-3 max-w-xl text-primary-foreground/85">Each box hides a different game. Finish the game to win its discount.</p>
              <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-4">
                {CHRISTMAS_GIFTS.map((gift) => {
                  const won = wonRewards.includes(gift.percent);
                  return (
                    <button
                      key={gift.id}
                      type="button"
                      onClick={() => { setSelected(gift); setStage("unwrap"); }}
                      className="group flex min-h-48 flex-col items-center justify-center rounded-3xl border border-primary-foreground/20 bg-card/12 p-4 text-primary-foreground backdrop-blur transition-transform hover:-translate-y-2"
                      aria-label={`Unwrap gift ${gift.giftNumber}`}
                    >
                      <GiftBox number={gift.giftNumber} />
                      <span className="mt-4 font-bold">Gift {gift.giftNumber}</span>
                      <span className="mt-1 inline-flex items-center gap-1 text-xs text-primary-foreground/75">
                        {won ? <><Check className="h-3.5 w-3.5" /> {gift.percent}% won</> : "Tap to unwrap"}
                      </span>
                    </button>
                  );
                })}
              </div>
              <button type="button" onClick={close} className="mt-8 text-sm font-semibold text-primary-foreground/80 underline underline-offset-4">
                Continue to website
              </button>
            </div>
          )}

          {stage === "unwrap" && selected && (
            <div className="w-full max-w-lg rounded-3xl bg-card p-6 text-center shadow-2xl md:p-9">
              <p className="text-sm font-bold uppercase tracking-wider text-primary">Gift {selected.giftNumber} is unwrapped!</p>
              <div className="my-6 flex justify-center"><GiftBox number={selected.giftNumber} opened /></div>
              <h1 className="text-3xl font-extrabold text-foreground">{selected.gameTitle}</h1>
              <p className="mt-3 text-muted-foreground">Play this game to reveal your Christmas discount.</p>
              <button
                type="button"
                onClick={() => setStage("game")}
                className="mt-6 w-full rounded-full bg-gradient-primary px-6 py-3 font-bold text-primary-foreground shadow-soft"
              >
                Play {selected.gameTitle}
              </button>
              <button type="button" onClick={() => setStage("gifts")} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                <ArrowLeft className="h-4 w-4" /> Choose another gift
              </button>
            </div>
          )}

          {stage === "game" && selected && (
            <div className="w-full max-w-xl rounded-3xl bg-card p-6 shadow-2xl md:p-8">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Gift {selected.giftNumber} · {selected.gameTitle}</p>
              <h1 className="mt-2 text-3xl font-extrabold text-foreground">Play to win {selected.percent}% OFF</h1>
              <div className="mt-5"><Game gift={selected} onWin={() => win(selected)} /></div>
              <button type="button" onClick={() => setStage("gifts")} className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground">
                <ArrowLeft className="h-4 w-4" /> Back to gifts
              </button>
            </div>
          )}

          {stage === "reward" && selected && (
            <div className="w-full max-w-lg rounded-3xl bg-card p-7 text-center shadow-2xl md:p-10">
              <PartyPopper className="mx-auto h-14 w-14 text-primary-glow" />
              <p className="mt-4 text-sm font-bold uppercase tracking-[0.2em] text-primary">Congratulations!</p>
              <h1 className="mt-2 text-5xl font-extrabold text-gradient">You won {selected.percent}% OFF</h1>
              <p className="mt-4 text-muted-foreground">Your reward applies to eligible counselling services for {ELIGIBLE_DESTINATIONS}.</p>
              <div className="mt-5 rounded-2xl border-2 border-dashed border-primary bg-primary-soft p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Your Christmas code</p>
                <p className="mt-1 text-3xl font-extrabold tracking-wider text-primary">{selected.code}</p>
              </div>
              <a
                href={`https://wa.me/919870003748?text=${encodeURIComponent(`Hi Mission Career! I won ${selected.percent}% OFF in your Christmas gift game. My code is ${selected.code}. Please tell me how to claim it for counselling.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-primary px-6 py-3.5 font-bold text-primary-foreground shadow-soft"
                aria-label={`Claim ${selected.percent}% on WhatsApp`}
              >
                Claim {selected.percent}% on WhatsApp
              </a>
              <button type="button" onClick={() => setStage("gifts")} className="mt-5 inline-flex items-center gap-2 font-semibold text-primary">
                <Gift className="h-4 w-4" /> Open another gift
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
