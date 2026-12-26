import { useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Jump, Mark, Rise, button } from "@/components/ui/kit";
import { cast, coin } from "@/lib/cast";
import { useCopy } from "@/lib/i18n";
import { Zone, usePage, type PlanId } from "@/lib/page";
import { plans } from "@/lib/plans";
import { cn } from "@/utils/cn";

export function Start() {
  const { short, swept } = usePage();
  const { start, alt } = useCopy();
  const stage = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end end"] });
  const eased = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.5 });
  const lean = useTransform(eased, [0, 1], [reduce ? 1 : 0.8, 1]);

  return (
    <Zone id="start" tone="sky" className="overflow-x-clip pt-24 lg:pt-28">
      <div ref={stage} className="wrap grid gap-x-10 lg:min-h-[46rem] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div className="lg:self-center lg:pb-28">
          <Rise>
            <h2 className="headline text-[clamp(2.75rem,5.4vw,5.75rem)]">
              <span className="block">{start.title[0]}</span>
              <span className="block">{start.title[1]}</span>
            </h2>
            {!short && (
              <p className="mt-7 max-w-[34rem] text-xl lg:text-[1.375rem] lg:leading-normal">
                {start.body}
              </p>
            )}
          </Rise>
          {swept > 0 && (
            <p className="mt-7 max-w-[34rem] text-xl font-semibold lg:text-[1.375rem] lg:leading-normal">
              {start.swept(swept)}
            </p>
          )}
          <SignUp />
        </div>

        <div className="relative -mx-2 mt-10 self-end lg:mx-0 lg:mt-0">
          <motion.img
            src={cast.offer.src}
            width={cast.offer.width}
            height={cast.offer.height}
            alt={alt.offer}
            draggable={false}
            style={{ scale: lean, transformOrigin: "40% 100%" }}
            className="pointer-events-none h-auto w-full max-w-[44rem] select-none"
          />
        </div>
      </div>
    </Zone>
  );
}

function SignUp() {
  const { plan, setPlan } = usePage();
  const { start } = useCopy();
  const [email, setEmail] = useState("");
  const [problem, setProblem] = useState<"missing" | "invalid" | null>(null);
  const [sent, setSent] = useState(false);
  const chosen = plans.find((p) => p.id === plan)!;

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = email.trim();
    if (!value) return setProblem("missing");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      return setProblem("invalid");
    }
    setProblem(null);
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="mt-9 flex max-w-[34rem] items-center gap-5 rounded-[2rem] bg-white p-5 pr-7">
        <motion.img
          src={coin}
          alt=""
          className="size-16 shrink-0"
          initial={{ y: -260, rotate: -540 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ type: "spring", stiffness: 130, damping: 13 }}
        />
        <p className="text-lg leading-snug">
          <strong className="block text-xl font-bold">{start.doneTitle}</strong>
          {start.done(email.trim())}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="mt-9 max-w-[36rem]">
      <label htmlFor="email" className="mb-2.5 block text-lg font-semibold">
        {start.email}
      </label>
      <div className="flex flex-col gap-3 sm:relative sm:block">
        <input
          id="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          aria-invalid={problem !== null}
          aria-describedby={problem ? "email-problem" : undefined}
          onChange={(e) => {
            setEmail(e.target.value);
            if (problem) setProblem(null);
          }}
          className={cn(
            "h-16 w-full rounded-full border-2 bg-white px-6 text-xl outline-offset-4 placeholder:text-ink/70 sm:h-[4.5rem] sm:pr-60",
            problem ? "border-ember" : "border-ink",
          )}
        />
        <button type="submit" className={button("md", "h-16 sm:absolute sm:right-2 sm:top-2 sm:h-14")}>
          {chosen.id === "free" ? start.submitFree : start.submit(chosen.name)}
        </button>
      </div>
      <div className="mt-3 min-h-7 text-lg">
        {problem ? (
          <p id="email-problem" role="alert" className="font-semibold text-[#8a2408]">
            {start[problem]}
          </p>
        ) : (
          <label>
            {start.plan}{" "}
            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value as PlanId)}
              className="rounded-md bg-transparent font-semibold underline decoration-2 underline-offset-4"
            >
              {plans.map((p) => (
                <option key={p.id} value={p.id} className="text-ink">
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
    </form>
  );
}

const links = [
  { to: "assistant" },
  { to: "subscriptions" },
  { to: "families" },
  { to: "business" },
  { to: "features", long: true },
  { to: "pricing" },
  { to: "questions", long: true },
] as const;

export function Footer() {
  const { short } = usePage();
  const { nav } = useCopy();

  return (
    <Zone id="footer" tone="ink" tag="footer" className="z-10 py-12 lg:py-14">
      <div className="wrap flex flex-col gap-x-16 gap-y-9 lg:flex-row lg:items-center lg:justify-between">
        <Jump to="top" className="flex items-center gap-2.5 self-start" aria-label={nav.top}>
          <Mark />
          <span className="headline -mt-1 text-[1.75rem]">tiyin</span>
        </Jump>
        <nav aria-label={nav.footer} className="flex flex-wrap gap-x-7 gap-y-1">
          {links
            .filter((l) => !(short && "long" in l))
            .map((l) => (
              <Jump
                key={l.to}
                to={l.to}
                className="inline-flex min-h-11 items-center underline decoration-transparent decoration-2 underline-offset-8 transition-[text-decoration-color] hover:decoration-current"
              >
                {nav.links[l.to]}
              </Jump>
            ))}
        </nav>
        <p className="max-w-[24rem] text-base leading-snug text-white/80">
          {nav.legal} © {new Date().getFullYear()} Tiyin
        </p>
      </div>
    </Zone>
  );
}
