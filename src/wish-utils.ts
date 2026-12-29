import { styleOptions } from "./constants";
import type { Wish } from "./types";

export function readWish(): Wish | null {
  const match = window.location.hash.match(/^#wish=(.+)$/);
  if (!match) return null;

  try {
    const wish = JSON.parse(decodeURIComponent(match[1])) as Partial<Wish>;
    if (
      typeof wish.recipient !== "string" ||
      typeof wish.message !== "string" ||
      !styleOptions.some((option) => option.value === wish.style)
    ) {
      return null;
    }

    return {
      recipient: wish.recipient.slice(0, 40),
      message: wish.message.slice(0, 140),
      style: wish.style!,
      imageUrl: typeof wish.imageUrl === "string" ? wish.imageUrl : undefined,
    };
  } catch {
    return null;
  }

}

export function getWishIdFromHash(): string | null {
  const match = window.location.hash.match(/^#wish=([^&]+)$/);
  if (!match) return null;
  try {
    const value = decodeURIComponent(match[1]);
    if (value.startsWith("{")) return null;
    return /^[a-zA-Z0-9-]{36}$/.test(value) ? value : null;
  } catch {
    return null;
  }
}

export function getCelebrationYear() {
  const now = new Date();
  return now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
}
