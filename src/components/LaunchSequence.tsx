import { useEffect } from "react";
import { motion } from "framer-motion";

export function LaunchSequence() {
  useEffect(() => {
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return;

    const context = new AudioContextClass();
    const delay = window.setTimeout(() => {
      const duration = 1.35;
      const frameCount = Math.floor(context.sampleRate * duration);
      const buffer = context.createBuffer(1, frameCount, context.sampleRate);
      const data = buffer.getChannelData(0);
      for (let index = 0; index < frameCount; index += 1) {
        const fade = 1 - index / frameCount;
        data[index] = (Math.random() * 2 - 1) * fade * fade;
      }

      const noise = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      noise.buffer = buffer;
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(900, context.currentTime);
      filter.frequency.exponentialRampToValueAtTime(90, context.currentTime + duration);
      gain.gain.setValueAtTime(0.35, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(context.destination);
      noise.start();
      noise.stop(context.currentTime + duration);

      const boom = context.createOscillator();
      const boomGain = context.createGain();
      boom.type = "sine";
      boom.frequency.setValueAtTime(110, context.currentTime);
      boom.frequency.exponentialRampToValueAtTime(28, context.currentTime + 0.8);
      boomGain.gain.setValueAtTime(0.32, context.currentTime);
      boomGain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.9);
      boom.connect(boomGain);
      boomGain.connect(context.destination);
      boom.start();
      boom.stop(context.currentTime + 0.9);
      window.setTimeout(() => void context.close(), 1500);
    }, 1850);

    return () => {
      window.clearTimeout(delay);
      void context.close();
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
      <motion.div
        initial={{ x: "-50%", y: "38vh", opacity: 1, rotate: 45 }}
        animate={{ x: "-50%", y: "-65vh", opacity: [1, 1, 0] }}
        transition={{ duration: 2.1, ease: [0.3, 0.1, 0.25, 1] }}
        className="absolute bottom-[-80px] left-1/2 h-28 w-24"
      >
        <svg viewBox="0 0 96 112" className="absolute inset-0 h-full w-full drop-shadow-[0_0_18px_rgba(125,211,252,.9)]">
          <path d="M48 8C29 20 24 40 24 64L48 78L72 64C72 40 67 20 48 8Z" fill="#f8fafc" stroke="#38bdf8" strokeWidth="4" />
          <path d="M48 8L48 78" stroke="#38bdf8" strokeWidth="3" />
          <circle cx="39" cy="43" r="4" fill="#082f49" />
          <circle cx="57" cy="43" r="4" fill="#082f49" />
          <path d="M39 57C44 61 52 61 57 57" stroke="#082f49" strokeWidth="3" strokeLinecap="round" />
          <path d="M24 64L10 83L29 78M72 64L86 83L67 78" fill="#38bdf8" stroke="#082f49" strokeWidth="3" />
          <path d="M38 78L48 94L58 78" fill="#0ea5e9" stroke="#082f49" strokeWidth="3" />
        </svg>
        <motion.div
          animate={{ scaleY: [0.7, 1.35, 0.7], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 0.16, repeat: 12 }}
          className="absolute top-[72%] left-1/2 h-24 w-5 -translate-x-1/2 rounded-b-full bg-gradient-to-b from-sky-300 via-sky-500 to-transparent blur-sm"
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.1 }}
        animate={{ opacity: [0, 0, 1, 0], scale: [0.1, 0.1, 3.6, 4.8] }}
        transition={{ duration: 2.7, times: [0, 0.72, 0.82, 1] }}
        className="absolute top-[18%] left-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-100/80 shadow-[0_0_100px_45px_rgba(125,211,252,.95)] blur-md"
      />

      {Array.from({ length: 12 }, (_, index) => (
        <motion.span
          key={`cartoon-star-${index}`}
          initial={{ left: "50%", top: "18%", opacity: 0, scale: 0, rotate: 0 }}
          animate={{
            left: "50%",
            top: "18%",
            opacity: [0, 0, 1, 0],
            scale: [0, 1.8, 0.7],
            rotate: 180,
            x: Math.cos((index / 12) * Math.PI * 2) * (240 + (index % 3) * 45),
            y: Math.sin((index / 12) * Math.PI * 2) * (180 + (index % 4) * 35),
          }}
          transition={{ duration: 2.7, times: [0, 0.72, 0.84, 1] }}
          className="absolute text-5xl text-sky-100 drop-shadow-[0_0_12px_rgba(56,189,248,.9)]"
        >
          ★
        </motion.span>
      ))}

      {Array.from({ length: 18 }, (_, index) => (
        <motion.span
          key={index}
          initial={{ left: "50%", top: "18%", opacity: 0, x: 0, y: 0 }}
          animate={{
            left: "50%",
            top: "18%",
            opacity: [0, 0, 1, 0],
            x: Math.cos((index / 18) * Math.PI * 2) * (220 + (index % 4) * 35),
            y: Math.sin((index / 18) * Math.PI * 2) * (160 + (index % 5) * 28),
            scale: [0, 1.4, 0.5],
          }}
          transition={{ duration: 2.7, times: [0, 0.72, 0.84, 1], delay: 0.02 * (index % 3) }}
          className="absolute h-2 w-2 rounded-full bg-sky-100 shadow-[0_0_12px_3px_rgba(56,189,248,.8)]"
        />
      ))}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1, 0] }}
        transition={{ duration: 3.2, times: [0, 0.75, 0.86, 1] }}
        className="absolute inset-0 bg-white/20"
      />
    </div>
  );
}
