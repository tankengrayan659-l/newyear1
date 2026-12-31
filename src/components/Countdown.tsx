import { useEffect, useState } from "react";

type CountdownProps = {
  target: Date;
  dark?: boolean;
  hero?: boolean;
};

type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

export function Countdown({ target, dark = false, hero = false }: CountdownProps) {
  const [remaining, setRemaining] = useState(() => getRemaining(target));

  useEffect(() => {
    const update = () => setRemaining(getRemaining(target));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, [target]);

  const units = [
    ["Days", remaining.days],
    ["Hours", remaining.hours],
    ["Minutes", remaining.minutes],
    ["Seconds", remaining.seconds],
  ] as const;

  if (hero) {
    return (
      <div aria-label="Countdown to New Year" className="text-center">
        <p className="mb-4 text-[9px] font-black tracking-[0.32em] text-sky-500 uppercase sm:text-[10px]">
          Countdown to New Year
        </p>
        {remaining.days === 0 && remaining.hours === 0 && remaining.minutes === 0 && remaining.seconds === 0 ? (
          <p className="font-display text-4xl font-black leading-tight sm:text-5xl">The countdown is complete!</p>
        ) : (
          <div className="flex justify-center gap-2 sm:gap-3">
            {units.map(([label, value]) => (
              <div
                key={label}
                className={`flex h-20 min-w-16 flex-col items-center justify-center rounded-[1.1rem] border px-2 sm:h-24 sm:min-w-20 ${
                  dark ? "border-white/20 bg-white/10" : "border-sky-300/70 bg-white/75 shadow-[0_10px_30px_rgba(14,165,233,.08)]"
                }`}
              >
                <span className={`font-display block text-3xl font-black leading-none sm:text-4xl ${dark ? "text-white" : "text-slate-900"}`}>
                  {String(value).padStart(2, "0")}
                </span>
                <span className={`mt-2 block text-[8px] font-black tracking-wider uppercase sm:text-[9px] ${dark ? "text-slate-300" : "text-slate-500"}`}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div aria-label="Countdown to New Year" className="text-center">
      <p className={`mb-3 text-[10px] font-bold tracking-[0.22em] uppercase ${dark ? "text-sky-100" : "text-sky-600"}`}>
        Countdown to New Year
      </p>
      {remaining.days === 0 && remaining.hours === 0 && remaining.minutes === 0 && remaining.seconds === 0 ? (
        <p className="font-display text-4xl font-black leading-tight sm:text-6xl">The countdown is complete!</p>
      ) : (
        <div className="flex justify-center gap-2 sm:gap-3">
          {units.map(([label, value]) => (
            <div
              key={label}
              className={`min-w-16 rounded-2xl border px-2 py-3 backdrop-blur-sm sm:min-w-20 sm:py-4 ${
                dark ? "border-white/20 bg-white/10" : "border-sky-200 bg-white/80"
              }`}
            >
              <span className="font-display block text-3xl font-black sm:text-4xl">{String(value).padStart(2, "0")}</span>
              <span className={`mt-1 block text-[9px] font-black tracking-wider uppercase ${dark ? "text-sky-100/70" : "text-slate-500"}`}>
                {label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function getRemaining(target: Date): CountdownParts {
  const milliseconds = Math.max(0, target.getTime() - Date.now());
  const totalSeconds = Math.floor(milliseconds / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}
