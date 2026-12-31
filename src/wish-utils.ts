import type { Wish } from "./types";

export function readWish(): Wish | null {
  const match = window.location.hash.match(/^#wish=(.+)$/);
  if (!match) return null;

  try {
    const wish = JSON.parse(decodeURIComponent(match[1])) as Partial<Wish>;
    if (
      typeof wish.recipient !== "string" ||
      typeof wish.message !== "string"
    ) {
      return null;
    }

    return {
      recipient: wish.recipient.slice(0, 40),
      message: wish.message.slice(0, 140),
    };
  } catch {
    return null;
  }

}

export function getCelebrationTarget(now = new Date()) {
  const isNewYearsDay = now.getMonth() === 0 && now.getDate() === 1;
  const year = isNewYearsDay ? now.getFullYear() : now.getFullYear() + 1;
  return new Date(year, 0, 1, 0, 0, 0, 0);
}

export function getCelebrationYear(now = new Date()) {
  return getCelebrationTarget(now).getFullYear();
}
