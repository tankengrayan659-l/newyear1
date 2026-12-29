type ThemeToggleProps = {
  dark: boolean;
  setDark: (value: boolean) => void;
};

export function ThemeToggle({ dark, setDark }: ThemeToggleProps) {
  return (
    <button
      onClick={() => setDark(!dark)}
      aria-label={`Switch to ${dark ? "light" : "dark"} mode`}
      title={`Switch to ${dark ? "light" : "dark"} mode`}
      className={`rounded-full border px-4 py-2 text-xs font-bold transition ${
        dark
          ? "border-white/15 bg-[#111111] text-sky-200 hover:bg-[#222222]"
          : "border-sky-200 bg-white/70 text-sky-700 hover:bg-white"
      }`}
    >
      {dark ? "Light mode" : "Dark mode"}
    </button>
  );
}
