import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import type { TapBurst, Wish } from "../types";
import { Fireworks } from "./Fireworks";
import { ThemeToggle } from "./ThemeToggle";
import { CartoonSky } from "./CartoonSky";
import { LaunchSequence } from "./LaunchSequence";

type CelebrationPageProps = {
  wish: Wish;
  dark: boolean;
  setDark: (value: boolean) => void;
  celebrationYear: number;
  onBack: () => void;
};

export function CelebrationPage({ wish, dark, setDark, celebrationYear, onBack }: CelebrationPageProps) {
  const [copied, setCopied] = useState(false);
  const [tapBursts, setTapBursts] = useState<TapBurst[]>([]);
  const [launched, setLaunched] = useState(false);
  const lastTap = useRef(0);
  const audioContext = useRef<AudioContext | null>(null);
  const fireworksAudio = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (!launched) return;
    const audio = new Audio("/audio/fireworks.mp3");
    audio.loop = false;
    audio.volume = 1;
    fireworksAudio.current = audio;
    void audio.play().catch(() => undefined);

    return () => {
      audio.pause();
      audio.currentTime = 0;
      fireworksAudio.current = null;
    };
  }, [launched]);

  useEffect(() => {
    if (!launched) return;
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return;

    const context = new AudioContextClass();
    audioContext.current = context;
    const master = context.createGain();
    master.gain.value = 0.03;
    master.connect(context.destination);

    const interval = window.setInterval(() => {
      const duration = 0.8 + Math.random() * 0.8;
      const frameCount = Math.floor(context.sampleRate * duration);
      const buffer = context.createBuffer(1, frameCount, context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let index = 0; index < frameCount; index += 1) {
        const fade = 1 - index / frameCount;
        data[index] = (Math.random() * 2 - 1) * fade * fade;
      }

      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      source.buffer = buffer;
      filter.type = "lowpass";
      filter.frequency.value = 520 + Math.random() * 500;
      gain.gain.value = 0.55 + Math.random() * 0.15;
      source.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      source.start();
    }, 1350);

    return () => {
      window.clearInterval(interval);
      void context.close();
      audioContext.current = null;
    };
  }, [launched]);

  const handleDoubleTap = () => {
    if (!launched) {
      void new AudioContext().resume();
      setLaunched(true);
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType === "mouse") return;
    const now = Date.now();
    if (now - lastTap.current < 320) handleDoubleTap();
    lastTap.current = now;
  };

  const copyLink = async () => {
    const url = window.location.href;
    const shareData = {
      title: `Happy New Year, ${wish.recipient}!`,
      text: "A grand New Year wish for you!",
      url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }

    try {
      if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(url);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.append(textarea);
      textarea.select();
      const copiedSuccessfully = document.execCommand("copy");
      textarea.remove();
      if (!copiedSuccessfully) {
        window.prompt("Copy this wish link:", url);
        return;
      }
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <main
      onDoubleClick={handleDoubleTap}
      onPointerUp={handlePointerUp}
      onPointerDown={(event) => {
        if (!launched) return;
        const id = Date.now();
        setTapBursts((current) => [...current, { id, x: event.clientX, y: event.clientY }]);
        window.setTimeout(() => {
          setTapBursts((current) => current.filter((burst) => burst.id !== id));
        }, 1900);
      }}
      className={`relative h-[100dvh] min-h-0 overflow-hidden ${
        dark ? "bg-black text-white" : "bg-white text-slate-900"
      }`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,.12),transparent_36%)]" />
      <CartoonSky dark={dark} />
      <Fireworks dark={dark} tapBursts={tapBursts} />
      {!launched && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/55 px-6 text-center text-white backdrop-blur-sm">
          <motion.div
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="mb-6 grid h-24 w-24 place-items-center rounded-full border border-white/30 bg-white/10 text-5xl"
          >
            ✦
          </motion.div>
          <p className="font-display text-4xl font-bold sm:text-6xl">A surprise is waiting</p>
          <p className="mt-4 text-sm text-sky-100 sm:text-base">Double tap anywhere to light the fireworks</p>
        </div>
      )}
      {launched && <LaunchSequence />}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-end p-5 sm:p-8">
        <ThemeToggle dark={dark} setDark={setDark} />
      </div>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={launched ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 1.1, delay: 2.7 }}
        className={`relative z-10 flex h-full min-h-0 flex-col items-center justify-center overflow-hidden px-3 py-14 text-center sm:px-6 sm:py-16 ${
          launched ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {wish.imageUrl && (
          <motion.img
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            src={wish.imageUrl}
            alt={`Photo sent with ${wish.recipient}'s New Year wish`}
            className="mb-2 h-16 w-16 shrink-0 rounded-2xl border-2 border-white/70 object-cover shadow-xl sm:mb-3 sm:h-20 sm:w-20"
          />
        )}
        <p className={`mb-1 text-[9px] font-bold tracking-[0.28em] uppercase sm:mb-2 sm:text-xs ${dark ? "text-sky-100" : "text-sky-600"}`}>A special wish for</p>
        <h1 className={`font-display max-w-full text-[clamp(2.5rem,8vw,7rem)] leading-[0.88] font-bold tracking-tight break-words ${dark ? "text-white" : "text-slate-900"}`}>
          {wish.recipient}
        </h1>
        <motion.div
          animate={{ scale: [1, 1.025, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
          className={`my-2 font-display text-[clamp(3.25rem,9vw,7.5rem)] leading-none font-bold tracking-widest sm:my-3 ${dark ? "text-white drop-shadow-[0_0_28px_rgba(125,211,252,.8)]" : "text-sky-500"}`}
        >
          {celebrationYear}
        </motion.div>
        <p className={`font-display mb-2 text-lg font-bold tracking-wide sm:mb-3 sm:text-2xl ${dark ? "text-sky-100" : "text-sky-600"}`}>Happy New Year</p>
        <p className={`font-display max-w-xl text-sm leading-snug italic sm:text-lg ${dark ? "text-sky-50" : "text-slate-600"}`}>
          {wish.message || "May every new beginning bring you joy, hope, and beautiful surprises."}
        </p>
        <p className={`mt-2 hidden text-xs sm:block ${dark ? "text-sky-100/80" : "text-slate-500"}`}>May every moment shine brighter than the last.</p>
        <div className="mt-3 flex flex-col items-center gap-2 sm:mt-4 sm:flex-row">
          <button
            onClick={copyLink}
            className="flex items-center gap-2 rounded-full bg-sky-500 px-5 py-2 text-xs font-bold text-white shadow-xl transition hover:-translate-y-0.5 sm:px-6 sm:py-2.5 sm:text-sm"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Link copied" : "Share this wish"}
          </button>
          <button
            onClick={onBack}
            className={`rounded-full border px-5 py-2 text-xs font-bold transition sm:px-6 sm:py-2.5 sm:text-sm ${
              dark
                ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
                : "border-sky-200 bg-white/80 text-sky-950 hover:bg-sky-50"
            }`}
          >
            Send wishes to someone else
          </button>
        </div>
      </motion.section>
    </main>
  );
}
