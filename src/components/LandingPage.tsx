import { useState } from "react";
import { motion } from "framer-motion";
import { Fireworks } from "./Fireworks";
import { ThemeToggle } from "./ThemeToggle";
import { Footer } from "./Footer";
import { Countdown } from "./Countdown";

type LandingPageProps = {
  dark: boolean;
  setDark: (value: boolean) => void;
  celebrationYear: number;
  celebrationTarget: Date;
  onCreate: () => void;
};

type RecentWish = {
  recipient: string;
  message: string;
};

export function LandingPage({ dark, setDark, celebrationYear, celebrationTarget, onCreate }: LandingPageProps) {
  const [recentWishes] = useState<RecentWish[]>(() => loadRecentWishes());

  return (
    <main className={`min-h-screen overflow-hidden ${dark ? "bg-black text-white" : "bg-white text-slate-900"}`}>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
        <a href="./" className="font-bold tracking-tight">GrandWish</a>
        <ThemeToggle dark={dark} setDark={setDark} />
      </nav>

      <section className="mx-auto grid min-h-[calc(100vh-88px)] max-w-7xl items-center gap-14 px-5 pb-16 sm:px-8 lg:grid-cols-[1fr_.75fr] lg:gap-24">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-6 text-xs font-bold tracking-[0.22em] text-sky-600 uppercase">
            Make their midnight magical
          </div>
          <h1 className="font-display text-5xl leading-[1.02] font-bold tracking-tight sm:text-7xl xl:text-8xl">
            A grand New Year wish,
            <em className="block text-sky-500">made for one.</em>
          </h1>
          <p className={`mt-7 max-w-xl text-base leading-7 sm:text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>
            Turn a name and a few words into a breathtaking animated celebration, ready to share with anyone you love.
          </p>
          <button
            onClick={onCreate}
            className="mt-9 flex items-center gap-5 rounded-full bg-sky-500 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-sky-500/25 transition hover:-translate-y-1 hover:bg-sky-400"
          >
            Send wishes
            <span aria-hidden="true">→</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18 }}
          className={`relative mx-auto flex min-h-[560px] w-full items-center justify-center overflow-hidden rounded-[2.5rem] border p-8 shadow-2xl lg:min-h-[620px] ${
            dark ? "border-white/10 bg-[#111111]" : "border-white bg-white/75"
          }`}
        >
          <Fireworks dark={dark} tapBursts={[]} compact />
          <span className="absolute top-10 left-10 h-2.5 w-2.5 rounded-full bg-sky-400/70" />
          <span className="absolute top-24 right-14 h-2 w-2 rounded-full bg-sky-300/80" />
          <span className="absolute bottom-28 left-16 h-1.5 w-1.5 rounded-full bg-sky-400/70" />
          <span className="absolute right-20 bottom-44 h-2.5 w-2.5 rounded-full bg-sky-300/80" />
          <span className="absolute top-16 right-28 h-1.5 w-1.5 rotate-45 bg-sky-400/60" />
          <span className="absolute bottom-20 left-28 h-1.5 w-1.5 rotate-45 bg-sky-300/80" />
          <div className="relative z-10 w-full">
            <p className="font-display text-center text-[7.5rem] leading-none font-black tracking-[0.02em] text-sky-500 sm:text-[9.5rem]">
              {celebrationYear}
            </p>
            <p className="font-display -mt-1 text-center text-4xl font-black tracking-wide text-sky-600 sm:text-5xl">
              Happy New Year
            </p>
            <div className="mt-7">
              <Countdown target={celebrationTarget} dark={dark} hero />
            </div>
            <p className={`font-display mt-8 text-center text-xl leading-tight font-semibold italic ${dark ? "text-slate-300" : "text-slate-600"}`}>
              May every moment shine brighter than the last.
            </p>
          </div>
        </motion.div>
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold tracking-[0.22em] text-sky-600 uppercase">Shared with love</p>
            <h2 className="font-display mt-2 text-3xl font-bold sm:text-4xl">Recent wishes</h2>
          </div>
          <p className={`text-xs ${dark ? "text-slate-400" : "text-slate-500"}`}>Made moments magical</p>
        </div>
        {recentWishes.length === 0 ? (
          <p className={`rounded-2xl border p-5 text-sm ${dark ? "border-white/10 bg-[#111111] text-slate-400" : "border-sky-100 bg-white text-slate-500"}`}>
            No wishes yet. Create the first one.
          </p>
        ) : (
          <div className="overflow-hidden">
            <div className="recent-wishes-track flex w-max gap-3 py-1">
              {[...recentWishes, ...recentWishes].map((wish, index) => (
                <article
                  key={`${wish.recipient}-${index}`}
                  className={`w-72 shrink-0 rounded-2xl border p-5 ${dark ? "border-white/10 bg-[#111111]" : "border-sky-100 bg-white"}`}
                >
                  <p className="text-sm font-bold">Someone sent wishes to <span className="text-sky-500">{wish.recipient}</span></p>
                  <p className={`mt-3 text-xs leading-6 ${dark ? "text-slate-400" : "text-slate-500"}`}>“{wish.message}”</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>
      <Footer dark={dark} />
    </main>
  );
}

function loadRecentWishes(): RecentWish[] {
  try {
    const saved = JSON.parse(localStorage.getItem("grandwish-recent") || "[]") as RecentWish[];
    return saved.filter(
      (wish) => typeof wish.recipient === "string" && typeof wish.message === "string",
    );
  } catch {
    return [];
  }
}
