import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { TelegramLogo } from "@phosphor-icons/react/dist/csr/TelegramLogo";
import { Jump, Mark, Rise, button } from "@/components/ui/kit";
import { cast } from "@/lib/cast";
import { CONTACT_EMAIL, CONTACT_URL, legalUrls } from "@/lib/contact";
import { useCopy, useLanguage } from "@/lib/i18n";
import { Zone, usePage, type PlanId } from "@/lib/page";
import { plans } from "@/lib/plans";
import {
  TELEGRAM_BOT_HANDLE,
  feedbackBotUrl,
  waitlistBotUrl,
} from "@/lib/telegram";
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
  const { lang } = useLanguage();
  const { nav, start } = useCopy();
  const chosen = plans.find((p) => p.id === plan)!;

  return (
    <div className="mt-9 max-w-[36rem]">
      <p className="mb-2.5 text-lg font-semibold">{start.telegramLabel}</p>
      <a
        id="telegram-cta"
        href={waitlistBotUrl(plan, lang)}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex flex-col gap-3 rounded-[2rem] border-2 border-ink bg-white p-2 pl-5 outline-offset-4 transition-colors hover:bg-mist sm:h-[4.5rem] sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:py-2 sm:pl-6 sm:pr-2"
      >
        <span className="flex min-h-11 items-center gap-3 text-xl font-semibold text-ink sm:min-h-0">
          <TelegramLogo weight="fill" aria-hidden className="size-7 shrink-0" />
          <span className="truncate">{TELEGRAM_BOT_HANDLE}</span>
        </span>
        <span className={button("md", "h-14 w-full sm:w-auto")}>
          {chosen.id === "free" ? start.submitFree : start.submit(chosen.name)}
          <ArrowUpRight
            weight="bold"
            aria-hidden
            className="size-5 transition-transform duration-300 ease-pop group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </a>
      <div className="mt-3 min-h-7 text-lg">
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
      </div>
      <p className="mt-2 max-w-[32rem] text-base leading-snug text-ink/80">
        {start.telegramHint}
      </p>
      <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-base font-semibold">
        <a
          href={feedbackBotUrl(lang)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4"
        >
          {start.feedback}
        </a>
        <a
          href={CONTACT_URL}
          className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4"
        >
          {start.contact}
        </a>
        {(["privacy", "terms"] as const).map((id) => (
          <a
            key={id}
            href={legalUrls[id]}
            className="inline-flex min-h-11 items-center underline decoration-2 underline-offset-4"
          >
            {nav[id]}
          </a>
        ))}
      </div>
    </div>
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

const legalLink = "inline-flex min-h-11 items-center underline decoration-2 underline-offset-4";

export function Footer() {
  const { short } = usePage();
  const { lang } = useLanguage();
  const { nav, start } = useCopy();

  return (
    <Zone id="footer" tone="ink" tag="footer" className="z-10 py-12 lg:py-14">
      <div className="wrap flex flex-col gap-x-16 gap-y-9 lg:flex-row lg:items-center lg:justify-between">
        <Jump to="top" className="flex items-center gap-2.5 self-start" aria-label={nav.top}>
          <Mark />
          <span className="headline -mt-1 text-[1.75rem]">tiyin ai</span>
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
          <a
            href={feedbackBotUrl(lang)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center underline decoration-transparent decoration-2 underline-offset-8 transition-[text-decoration-color] hover:decoration-current"
          >
            {start.feedback}
          </a>
          <a
            href={CONTACT_URL}
            className="inline-flex min-h-11 items-center underline decoration-transparent decoration-2 underline-offset-8 transition-[text-decoration-color] hover:decoration-current"
          >
            {start.contact}
          </a>
        </nav>
      </div>
      <div className="wrap mt-9 text-base leading-snug text-white/80">
        <div className="flex flex-wrap gap-x-7 gap-y-1">
          <a href={CONTACT_URL} className={cn(legalLink, "max-w-full break-all")}>
            {CONTACT_EMAIL}
          </a>
          {(["privacy", "terms"] as const).map((id) => (
            <a key={id} href={legalUrls[id]} className={legalLink}>
              {nav[id]}
            </a>
          ))}
        </div>
        <p className="mt-4 max-w-[60rem]">{nav.legal}</p>
        <p className="mt-4">© {new Date().getFullYear()} Tiyin AI</p>
      </div>
    </Zone>
  );
}
