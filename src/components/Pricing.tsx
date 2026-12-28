import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { GraduationCap } from "@phosphor-icons/react/dist/csr/GraduationCap";
import { Infinity as Unlimited } from "@phosphor-icons/react/dist/csr/Infinity";
import { Storefront } from "@phosphor-icons/react/dist/csr/Storefront";
import { Rolling } from "@/components/ui/Rolling";
import { Badge, Jump, Panel, Rise, button } from "@/components/ui/kit";
import { useCopy } from "@/lib/i18n";
import { Zone, usePage } from "@/lib/page";
import { plans, type Plan } from "@/lib/plans";

export function Pricing() {
  const { pricing } = useCopy();

  return (
    <Zone id="pricing" tone="white" className="py-20 lg:py-28">
      <div className="wrap">
        <Rise>
          <h2 className="headline max-w-[10em] text-[clamp(2.75rem,5.4vw,5.75rem)]">
            {pricing.title}
          </h2>
        </Rise>

        <ul className="mt-12 overflow-hidden rounded-[2rem] lg:mt-16 lg:rounded-[2.5rem]">
          {plans.map((plan) => (
            <Row key={plan.id} plan={plan} />
          ))}
        </ul>
        <p className="mt-6 max-w-[44rem] text-lg">{pricing.note}</p>

        <Rise className="mt-14 lg:mt-20">
          <p className="max-w-[23em] text-[clamp(1.75rem,3.3vw,3.25rem)] font-bold leading-[1.12] tracking-[-0.035em]">
            {pricing.principle}
          </p>
        </Rise>
      </div>
    </Zone>
  );
}

/** A plan is a ledge, and its main limit stands on it. */
function Row({ plan }: { plan: Plan }) {
  const { setPlan } = usePage();
  const { pricing } = useCopy();
  const words = pricing.plans[plan.id];
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end 85%"] });
  const eased = useSpring(scrollYProgress, { stiffness: 130, damping: 20, mass: 0.5 });
  const y = useTransform(eased, [0.25, 1], [reduce ? "0%" : "24%", "0%"]);

  return (
    <li ref={ref}>
      <Panel
        tone={plan.tone}
        className="relative grid gap-x-12 overflow-hidden px-6 pt-9 sm:px-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_15rem] lg:px-12 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_19rem] xl:px-14 lg:pt-12"
      >
        <div className="flex flex-col items-start lg:pb-12">
          <h3 className="text-[clamp(1.875rem,3vw,2.875rem)] font-bold leading-[1.05] tracking-[-0.035em]">
            {words.fits}
          </h3>
          <p className="mt-3 text-xl font-semibold">Tiyin AI {plan.name}</p>
          <p className="mt-1 text-lg">{pricing.price[plan.id]}</p>
          <Badge status={plan.status} className="mt-4" />
          <Jump
            to="start"
            focus="telegram-cta"
            onJump={() => setPlan(plan.id)}
            className={button("md", "mt-9 hidden lg:inline-flex")}
          >
            {plan.id === "free" ? pricing.start : pricing.join}
          </Jump>
        </div>

        <ul className="mt-6 space-y-2 text-lg leading-snug md:mt-1 lg:pb-12 lg:text-[1.0625rem] xl:text-[1.1875rem]">
          {words.gets.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <div className="mt-9 flex items-end justify-between gap-3 sm:gap-6 md:col-span-2 lg:col-span-1 lg:mt-0 lg:justify-start">
          <Jump
            to="start"
            focus="telegram-cta"
            onJump={() => setPlan(plan.id)}
            className={button("md", "mb-7 px-5 max-[359px]:px-4 max-[359px]:text-base min-[360px]:px-6 sm:mb-8 sm:px-7 lg:hidden")}
          >
            {plan.id === "free" ? pricing.start : pricing.join}
          </Jump>
          <motion.p style={{ y }} className="pr-1.5 text-right lg:pr-0 lg:text-left">
            <span className="mb-4 block text-lg font-medium lg:mb-5">
              {typeof plan.stands === "number" && <span className="sr-only">{plan.stands} </span>}
              {plan.stands === "unlimited" && <span className="sr-only">{pricing.unlimited} </span>}
              {words.caption}
            </span>
            <span className="-mb-px flex justify-end text-[34vw] sm:text-[10rem] lg:justify-start lg:text-[12.5rem] xl:text-[15.5rem]">
              {typeof plan.stands === "number" && <Rolling value={plan.stands} places={1} />}
              {plan.stands === "unlimited" && <Unlimited weight="bold" aria-hidden className="-mb-[0.12em] size-[0.95em]" />}
              {plan.stands === "student" && <GraduationCap weight="fill" aria-hidden className="-mb-[0.1em] size-[0.85em]" />}
              {plan.stands === "shop" && <Storefront weight="fill" aria-hidden className="-mb-[0.1em] size-[0.85em]" />}
            </span>
          </motion.p>
        </div>
      </Panel>
    </li>
  );
}
