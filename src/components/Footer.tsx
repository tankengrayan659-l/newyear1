type FooterProps = {
  dark: boolean;
};

export function Footer({ dark }: FooterProps) {
  return (
    <footer
      className={`border-t px-5 py-6 text-xs sm:px-8 ${
        dark ? "border-white/10 text-slate-400" : "border-sky-100 text-slate-500"
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p>Built with care for unforgettable New Year wishes.</p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <a className="transition hover:text-sky-500" href="mailto:tankengrayan659@gmail.com">
            Contact me
          </a>
          <a className="transition hover:text-sky-500" href="tel:+237653972868">
            Built by Rayan · +237 653 972 868
          </a>
        </div>
      </div>
    </footer>
  );
}
