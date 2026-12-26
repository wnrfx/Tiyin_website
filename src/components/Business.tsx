import { useState } from "react";
import { Perch } from "@/components/ui/Perch";
import { Rolling } from "@/components/ui/Rolling";
import { Mark, Panel, Rise } from "@/components/ui/kit";
import { cast } from "@/lib/cast";
import { Zone, usePage } from "@/lib/page";
import { cn } from "@/utils/cn";

/* An example week, in millions of so’m. What's left is the number in the hero. */
const SALES = 38;
const costs = [
  { name: "Purchases", amount: 17 },
  { name: "Rent", amount: 5 },
  { name: "Tax money box", amount: 2 },
];

export function Business() {
  const { short } = usePage();
  const [skipped, setSkipped] = useState<string[]>([]);
  const left = costs.reduce((sum, c) => (skipped.includes(c.name) ? sum : sum - c.amount), SALES);

  const toggle = (name: string) =>
    setSkipped((s) => (s.includes(name) ? s.filter((n) => n !== name) : [...s, name]));

  return (
    <Zone id="business" tone="dusk" className="overflow-x-clip py-24 lg:py-32">
      <div className="wrap grid gap-x-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <Rise className="lg:order-2">
          <h2 className="headline text-[clamp(2.75rem,5.4vw,5.75rem)]">
            <span className="block">Busy isn’t profit.</span>
            <span className="block">See what’s left.</span>
          </h2>
          {!short && (
            <div className="mt-7 max-w-[34rem] space-y-4 text-xl lg:text-[1.375rem] lg:leading-normal">
              <p>
                For cafés, shops and sole traders. Tiyin tracks sales, purchases and regular bills,
                then writes the owner a short summary.
              </p>
              <p>
                It works out your tax, keeps the dates, and has the payment details ready. Your
                accountant gets an export.
              </p>
            </div>
          )}
        </Rise>

        <div className="relative mt-[17.5rem] sm:mt-[20rem] lg:order-1 lg:mt-[21rem]">
          <Perch
            who={cast.offer}
            still
            className="absolute bottom-full left-[6%] h-[16rem] w-max sm:h-[19rem] lg:h-[23rem]"
          />
          <Panel className="rounded-[2rem] p-6 sm:p-8">
            <p className="flex items-center gap-2.5 font-semibold">
              <Mark className="size-7" />
              Your café, this week
            </p>
            <p className="mt-6 flex text-[7rem] sm:text-[9rem]">
              <span className="sr-only" aria-live="polite">
                {left}m so’m left
              </span>
              <Rolling value={left} unit="m" />
            </p>
            <p className="mt-4 font-medium">so’m left from {SALES}m in sales</p>

            <p className="mt-7 font-semibold">Tap a cost to leave it out</p>
            <ul className="mt-2.5 grid gap-2.5">
              {costs.map((c) => {
                const on = !skipped.includes(c.name);
                return (
                  <li key={c.name}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(c.name)}
                      className={cn(
                        "flex min-h-14 w-full items-center justify-between gap-4 rounded-2xl border-2 px-5 text-left text-lg transition-colors duration-200",
                        on ? "border-ink bg-mist" : "border-ink/25 text-ink/70 line-through",
                      )}
                    >
                      <span className="font-semibold">{c.name}</span>
                      <span className="tnum">{c.amount}m</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </div>
    </Zone>
  );
}
