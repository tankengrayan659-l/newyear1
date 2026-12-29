import { useEffect, useState } from "react";
import { CelebrationPage } from "./components/CelebrationPage";
import { LandingPage } from "./components/LandingPage";
import { WishBuilder } from "./components/WishBuilder";
import { defaultWish } from "./constants";
import type { Wish } from "./types";
import { getCelebrationYear, getWishIdFromHash, readWish } from "./wish-utils";

function App() {
  const [wish, setWish] = useState<Wish>(defaultWish);
  const [dark, setDark] = useState(() => localStorage.getItem("grandwish-theme") === "dark");
  const [sharedWish, setSharedWish] = useState<Wish | null>(() => readWish());
  const [showBuilder, setShowBuilder] = useState(false);
  const [linkError, setLinkError] = useState("");

  useEffect(() => {
    localStorage.setItem("grandwish-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const handleHash = async () => {
      const wishId = getWishIdFromHash();
      if (wishId) {
        try {
          const response = await fetch(`/api/wishes/${wishId}`);
          if (response.ok) setSharedWish((await response.json()) as Wish);
        } catch {
          setSharedWish(null);
        }
        return;
      }
      setSharedWish(readWish());
    };
    void handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const createLink = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!wish.recipient.trim()) return;
    setLinkError("");
    const recentWish = {
      recipient: wish.recipient.trim(),
      message: wish.message.trim() || "May this new year bring you joy and beautiful surprises.",
    };
    try {
      const saved = JSON.parse(localStorage.getItem("grandwish-recent") || "[]") as typeof recentWish[];
      const updated = [recentWish, ...saved].filter(
        (item, index, items) =>
          typeof item.recipient === "string" &&
          typeof item.message === "string" &&
          items.findIndex((candidate) => candidate.recipient === item.recipient) === index,
      );
      localStorage.setItem("grandwish-recent", JSON.stringify(updated.slice(0, 12)));
    } catch {
      localStorage.setItem("grandwish-recent", JSON.stringify([recentWish]));
    }
    try {
      const response = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(wish),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(result?.error || "Unable to save wish");
      }
      const saved = (await response.json()) as Wish;
      const url = new URL(window.location.href);
      url.hash = `wish=${saved.id}`;
      window.history.pushState(null, "", url);
      setSharedWish(saved);
    } catch (error) {
      setLinkError(error instanceof Error ? error.message : "We couldn't create your share link. Please try again.");
    }
  };

  const backToBuilder = () => {
    window.history.pushState(null, "", window.location.pathname);
    setSharedWish(null);
    setShowBuilder(true);
  };

  const celebrationYear = getCelebrationYear();

  if (sharedWish) {
    return (
      <CelebrationPage
        wish={sharedWish}
        dark={dark}
        setDark={setDark}
        celebrationYear={celebrationYear}
        onBack={backToBuilder}
      />
    );
  }

  if (!showBuilder) {
    return (
      <LandingPage
        dark={dark}
        setDark={setDark}
        celebrationYear={celebrationYear}
        onCreate={() => setShowBuilder(true)}
      />
    );
  }

  return (
    <WishBuilder
      dark={dark}
      setDark={setDark}
      wish={wish}
      setWish={setWish}
      onSubmit={createLink}
      linkError={linkError}
    />
  );
}

export default App;
