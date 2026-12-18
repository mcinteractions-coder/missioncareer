export type GiftId = "snowflakes" | "memory" | "quiz" | "words";

export type GiftDefinition = {
  id: GiftId;
  giftNumber: number;
  gameTitle: string;
  percent: 5 | 10 | 15 | 100;
  code: string;
};

export const ELIGIBLE_DESTINATIONS = "USA, UK, Canada, Australia, Ireland and New Zealand";

export const CHRISTMAS_GIFTS: GiftDefinition[] = [
  { id: "snowflakes", giftNumber: 1, gameTitle: "Snowflake Sprint", percent: 5, code: "MC-XMAS5" },
  { id: "memory", giftNumber: 2, gameTitle: "Gift Match", percent: 10, code: "MC-XMAS10" },
  { id: "quiz", giftNumber: 3, gameTitle: "Santa's Study Quiz", percent: 15, code: "MC-XMAS15" },
  { id: "words", giftNumber: 4, gameTitle: "Golden Word Puzzle", percent: 100, code: "MC-XMAS100" },
];

const REWARDS_KEY = "mc_christmas_rewards";

export function loadWonRewards(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const value: unknown = JSON.parse(localStorage.getItem(REWARDS_KEY) ?? "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is 5 | 10 | 15 | 100 =>
      item === 5 || item === 10 || item === 15 || item === 100,
    );
  } catch {
    return [];
  }
}

export function saveWonReward(percent: number) {
  try {
    localStorage.setItem(REWARDS_KEY, JSON.stringify([...new Set([...loadWonRewards(), percent])]));
  } catch {
    // The current session still keeps the reward when storage is unavailable.
  }
}
