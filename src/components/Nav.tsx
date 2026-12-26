import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { Jump, Mark, Switch, button } from "@/components/ui/kit";
import { coin } from "@/lib/cast";
import { useNavTone, usePage } from "@/lib/page";
import { holdScroll } from "@/lib/scroll";

const links = [
  { to: "assistant", label: "Assistant" },
  { to: "features", label: "Features", long: true },
  { to: "pricing", label: "Pricing" },
  { to: "questions", label: "Questions", long: true },
];

export function Nav() {
  const { short, setShort, note } = usePage();
  const tone = useNavTone();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const shown = links.filter((l) => !(short && l.long));
  const colours = { "--bg": tone.bg, "--fg": tone.fg } as React.CSSProperties;

  /* Phone browser bars and overscroll take the colour of the current section too. */
  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", tone.bg);
    document.documentElement.style.backgroundColor = tone.bg;
  }, [tone.bg]);

  useEffect(() => {
    if (!open) return;
    // Nothing behind the menu should scroll or take focus while it is open.
    const behind = document.querySelectorAll("main, footer");
    behind.forEach((el) => el.setAttribute("inert", ""));
    document.documentElement.style.overflow = "hidden";
    holdScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      document.documentElement.style.overflow = "";
      holdScroll(false);
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header
      style={colours}
      className="fixed inset-x-0 top-0 z-50 bg-bg text-fg transition-colors duration-500 before:absolute before:inset-x-0 before:-top-3 before:h-3.5 before:bg-inherit"
    >
      <div className="wrap flex h-16 items-center gap-6 lg:h-[4.5rem]">
        <Jump to="top" className="flex items-center gap-2.5" aria-label="Tiyin, back to the top">
          <Mark />
          <span className="headline -mt-1 text-[1.75rem]">tiyin</span>
        </Jump>

        <nav aria-label="Main" className="ml-6 hidden gap-8 text-[1.0625rem] font-medium lg:flex">
          {shown.map((l) => (
            <Jump
              key={l.to}
              to={l.to}
              className="underline decoration-transparent decoration-2 underline-offset-8 transition-[text-decoration-color] hover:decoration-current"
            >
              {l.label}
            </Jump>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 lg:gap-7">
          <Switch
            label="Short version"
            checked={short}
            onChange={setShort}
            className="hidden text-[1.0625rem] lg:flex"
          />
          <Jump to="start" focus="email" className={button("sm")}>
            Get Tiyin
          </Jump>
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="-mr-2 grid size-11 place-items-center rounded-full -outline-offset-1 lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <span aria-hidden className="relative block h-3.5 w-6">
              <span
                className={`absolute left-0 top-0 h-[3px] w-6 rounded-full bg-fg transition-transform duration-300 ease-settle ${open ? "translate-y-[5.5px] rotate-45" : ""}`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[3px] w-6 rounded-full bg-fg transition-transform duration-300 ease-settle ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <Progress />

      <div role="status" className="wrap pointer-events-none absolute inset-x-0 top-full flex justify-end pt-5">
        <AnimatePresence>
          {note && (
            <motion.p
              key={note}
              initial={{ y: -20, scale: 0.85, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: -12, scale: 0.9, opacity: 0, transition: { duration: 0.15 } }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="origin-top rounded-full bg-fg px-5 py-2.5 text-[1.0625rem] font-semibold text-bg lg:mr-[9.5rem]"
            >
              {note}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
            className="absolute inset-x-0 top-full z-10 h-[calc(100dvh-4rem)] overflow-y-auto bg-bg lg:hidden"
          >
            <nav aria-label="Menu" className="wrap flex min-h-full flex-col pb-10 pt-8">
              {shown.map((l) => (
                <Jump
                  key={l.to}
                  to={l.to}
                  onJump={() => setOpen(false)}
                  className="headline py-3 text-[2.75rem]"
                >
                  {l.label}
                </Jump>
              ))}
              <div className="mt-auto pt-10">
                <p className="max-w-[22rem]">
                  Not in the mood to read? The short version keeps the key lines and the demos.
                </p>
                <Switch
                  label="Short version"
                  checked={short}
                  onChange={(next) => {
                    setOpen(false);
                    setShort(next);
                  }}
                  className="mt-3 text-xl"
                />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

const COIN = 24;

/** Reading progress: a brass coin that rolls along the bottom of the bar. */
function Progress() {
  const { scrollYProgress } = useScroll();
  const [width, setWidth] = useState(() => window.innerWidth);
  const p = useSpring(scrollYProgress, { stiffness: 220, damping: 34, mass: 0.4 });
  const x = useTransform(p, (v) => v * (width - COIN));
  const rotate = useTransform(x, (v) => (v / (COIN / 2)) * (180 / Math.PI));
  const visible = useTransform(p, [0.002, 0.012], [0, 1]);
  const line = useTransform(x, (v) => v + COIN / 2);

  useEffect(() => {
    const measure = () => setWidth(document.documentElement.clientWidth);
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <motion.div aria-hidden style={{ opacity: visible }} className="pointer-events-none absolute inset-x-0 top-full">
      <motion.span style={{ width: line }} className="absolute left-0 top-0 h-[3px] bg-fg" />
      <motion.img
        src={coin}
        alt=""
        width={COIN}
        height={COIN}
        style={{ x, rotate }}
        className="absolute left-0 top-0 -mt-[10.5px]"
      />
    </motion.div>
  );
}
