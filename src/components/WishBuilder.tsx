import { motion } from "framer-motion";
import { styleOptions } from "../constants";
import type { Wish } from "../types";
import { ThemeToggle } from "./ThemeToggle";
import { Footer } from "./Footer";

type WishBuilderProps = {
  dark: boolean;
  setDark: (value: boolean) => void;
  wish: Wish;
  setWish: (wish: Wish) => void;
  onSubmit: (event: React.FormEvent) => void;
  linkError: string;
};

export function WishBuilder({ dark, setDark, wish, setWish, onSubmit, linkError }: WishBuilderProps) {
  return (
    <main className={`min-h-screen transition-colors duration-500 ${dark ? "bg-black text-white" : "bg-white text-slate-900"}`}>
      <div className={`min-h-screen ${dark
        ? "bg-[radial-gradient(circle_at_80%_15%,rgba(255,255,255,.045),transparent_28%),radial-gradient(circle_at_10%_90%,rgba(56,189,248,.06),transparent_30%)]"
        : "bg-white"
      }`}>
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8">
          <a href="./" className="font-bold tracking-tight">GrandWish</a>
          <ThemeToggle dark={dark} setDark={setDark} />
        </nav>

        <section className="mx-auto grid max-w-7xl gap-14 px-5 pt-10 pb-20 sm:px-8 lg:grid-cols-[1fr_.82fr] lg:items-center lg:gap-24 lg:pt-20">
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }}>
            <div className="mb-6 text-xs font-bold tracking-[0.22em] text-sky-600 uppercase">
              A little magic, made personal
            </div>
            <h1 className="font-display text-5xl leading-[1.02] font-bold tracking-tight sm:text-7xl xl:text-8xl">
              Send a New Year wish they’ll <em className="text-sky-500">never forget.</em>
            </h1>
            <p className={`mt-7 max-w-xl text-base leading-7 sm:text-lg ${dark ? "text-slate-300" : "text-slate-600"}`}>
              Pick a mood, add a name, and create a grand animated celebration that opens wherever your link is shared.
            </p>
            <div className="mt-12 grid grid-cols-3 gap-4">
              {["Choose a style", "Make it personal", "Share the magic"].map((step, index) => (
                <div key={step}>
                  <span className="text-[10px] font-bold tracking-widest text-sky-500">0{index + 1}</span>
                  <p className={`mt-1 text-xs font-semibold sm:text-sm ${dark ? "text-slate-300" : "text-slate-700"}`}>{step}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            onSubmit={onSubmit}
            className={`relative overflow-hidden rounded-[2rem] border p-6 shadow-2xl backdrop-blur-xl sm:p-9 ${
              dark ? "border-white/10 bg-[#111111]/90 shadow-black/50" : "border-white/80 bg-white/75 shadow-sky-900/10"
            }`}
          >
            <div className="mb-8">
              <p className="text-[10px] font-bold tracking-[0.22em] text-sky-500 uppercase">Create your wish</p>
              <h2 className="font-display mt-2 text-3xl font-bold">Make it grand</h2>
            </div>

            <label htmlFor="recipient" className="mb-2 block text-xs font-bold">Who is it for?</label>
            <input
              id="recipient"
              value={wish.recipient}
              onChange={(event) => setWish({ ...wish, recipient: event.target.value })}
              maxLength={40}
              required
              placeholder="Enter their name"
              className={`mb-6 w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-400/10 ${
                dark ? "border-white/10 bg-black/70" : "border-sky-100 bg-sky-50/70"
              }`}
            />

            <div className="mb-2 flex justify-between text-xs">
              <label htmlFor="message" className="font-bold">Your message <span className={dark ? "text-slate-500" : "text-slate-400"}>optional</span></label>
              <span className={dark ? "text-slate-500" : "text-slate-400"}>{wish.message.length}/140</span>
            </div>
            <textarea
              id="message"
              value={wish.message}
              onChange={(event) => setWish({ ...wish, message: event.target.value })}
              maxLength={140}
              rows={3}
              placeholder="May this year bring you everything you dream of..."
              className={`mb-7 w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-400/10 ${
                dark ? "border-white/10 bg-black/70" : "border-sky-100 bg-sky-50/70"
              }`}
            />

            <label htmlFor="wish-image" className="mb-2 block text-xs font-bold">Add a photo <span className={dark ? "text-slate-500" : "text-slate-400"}>optional</span></label>
            {wish.imageUrl ? (
              <div className="mb-6 overflow-hidden rounded-xl border border-sky-100">
                <img src={wish.imageUrl} alt="Sender-selected wish photo" className="h-36 w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setWish({ ...wish, imageUrl: undefined })}
                  className="w-full py-2 text-xs font-bold text-sky-600"
                >
                  Remove photo
                </button>
              </div>
            ) : (
              <input
                id="wish-image"
                type="file"
                accept="image/*"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (!file) return;
                  resizeImage(file).then((imageUrl) => setWish({ ...wish, imageUrl }));
                }}
                className={`mb-6 block w-full text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-sky-500 file:px-3 file:py-2 file:font-bold file:text-white ${
                  dark ? "text-slate-400" : "text-slate-500"
                }`}
              />
            )}

            <fieldset>
              <legend className="mb-3 text-xs font-bold">Choose the celebration</legend>
              <div className="grid grid-cols-3 gap-2.5">
                {styleOptions.map((option) => (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-xl border p-2 transition ${
                      wish.style === option.value
                        ? "border-sky-500 ring-1 ring-sky-500"
                        : dark
                          ? "border-white/10 hover:border-white/25"
                          : "border-sky-100 hover:border-sky-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="style"
                      value={option.value}
                      checked={wish.style === option.value}
                      onChange={() => setWish({ ...wish, style: option.value })}
                      className="sr-only"
                    />
                    <span className={`block h-14 rounded-lg bg-linear-to-br ${option.swatch}`} />
                    <span className="mt-2 block text-[10px] font-bold">{option.title}</span>
                    <span className={`mt-0.5 hidden text-[8px] sm:block ${dark ? "text-slate-500" : "text-slate-400"}`}>{option.description}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <button type="submit" className="mt-7 flex w-full items-center justify-between rounded-xl bg-sky-500 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-sky-500/25 transition hover:-translate-y-0.5 hover:bg-sky-400">
              Create my wish
              <span aria-hidden="true">→</span>
            </button>
            {linkError && (
              <p role="alert" className="mt-3 text-center text-xs font-semibold text-red-500">
                {linkError}
              </p>
            )}
            <p className={`mt-3 text-center text-[10px] ${dark ? "text-slate-500" : "text-slate-400"}`}>No sign-up. Just celebration.</p>
          </motion.form>
        </section>
        <Footer dark={dark} />
      </div>
    </main>
  );
}

function resizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Unable to read image"));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("Unable to load image"));
      image.onload = () => {
        const maxSize = 1200;
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        const context = canvas.getContext("2d");
        if (!context) return reject(new Error("Unable to process image"));
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
