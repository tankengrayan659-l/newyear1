import { useMemo } from "react";
import { motion } from "framer-motion";
import type { TapBurst } from "../types";

type FireworksProps = {
  dark: boolean;
  tapBursts: TapBurst[];
  compact?: boolean;
};

export function Fireworks({ dark, tapBursts, compact = false }: FireworksProps) {
  const burstCount = compact ? 3 : 4;
  const particleCount = compact ? 22 : 96;
  const particles = useMemo(
    () =>
      Array.from({ length: particleCount }, (_, index) => ({
        id: index,
        angle: (index / particleCount) * Math.PI * 2,
        distance: (compact ? 48 : 90) + ((index * 37) % (compact ? 65 : 120)),
        delay: (index % 6) * 0.06,
        color: ["#ffffff", "#7dd3fc", "#38bdf8", "#bae6fd"][index % 4],
      })),
    [compact, particleCount],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: burstCount }, (_, burst) => (
        <div
          key={burst}
          className="absolute"
          style={{
            left: `${compact ? 22 + burst * 26 : 18 + burst * 21}%`,
            top: `${compact ? 24 + (burst % 2) * 28 : 18 + (burst % 2) * 22}%`,
          }}
        >
          {particles.map((particle) => (
            <motion.span
              key={`${burst}-${particle.id}`}
              className="absolute h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: particle.color }}
              animate={{
                x: [0, Math.cos(particle.angle) * particle.distance],
                y: [0, Math.sin(particle.angle) * particle.distance],
                opacity: [0, 1, 0],
                scale: [0.2, 1, 0.35],
              }}
              transition={{
                duration: compact ? 2.2 : 2.7,
                delay: burst * 0.55 + particle.delay,
                repeat: Infinity,
                repeatDelay: compact ? 1.6 : 1.1,
                ease: [0.16, 0.8, 0.3, 1],
              }}
            />
          ))}
          <motion.span
            className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full"
            animate={{ scale: [0, 1.6, 0], opacity: [0, 1, 0] }}
            transition={{
              duration: compact ? 2.2 : 2.7,
              delay: burst * 0.55,
              repeat: Infinity,
              repeatDelay: compact ? 1.6 : 1.1,
            }}
            style={{ boxShadow: `0 0 28px ${dark ? "#7dd3fc" : "#38bdf8"}` }}
          />
        </div>
      ))}

      {tapBursts.map((burst) => (
        <div key={burst.id} className="absolute" style={{ left: burst.x, top: burst.y }}>
          {particles.map((particle) => (
            <motion.span
              key={particle.id}
              className="absolute h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: particle.color }}
              initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
              animate={{
                x: Math.cos(particle.angle) * particle.distance,
                y: Math.sin(particle.angle) * particle.distance,
                opacity: [1, 1, 0],
                scale: [0, 1.2, 0.35],
              }}
              transition={{ duration: 1.8, ease: "easeOut" }}
            />
          ))}
          <motion.span
            className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            initial={{ opacity: 1, scale: 0 }}
            animate={{ opacity: 0, scale: 2.5 }}
            transition={{ duration: 1.2 }}
            style={{ boxShadow: `0 0 32px ${dark ? "#7dd3fc" : "#38bdf8"}` }}
          />
        </div>
      ))}
    </div>
  );
}
