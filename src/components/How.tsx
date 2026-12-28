import { Rise } from "@/components/ui/kit";
import { useCopy } from "@/lib/i18n";
import { Zone } from "@/lib/page";

/** The three steps from an empty wallet to a payment. */
export function How() {
  const { how } = useCopy();

  return (
    <Zone id="how" tone="white" className="pb-24 pt-20 lg:pb-32 lg:pt-28">
      <div className="wrap">
        <Rise>
          <h2 className="headline text-[clamp(2.75rem,5.4vw,5.75rem)]">{how.title}</h2>
        </Rise>
        <ol className="mt-12 grid gap-x-14 gap-y-12 lg:mt-16 lg:grid-cols-3">
          {how.steps.map((step, i) => (
            <li key={i}>
              <Rise delay={i * 0.08}>
                <p aria-hidden className="headline text-[5rem] lg:text-[7rem]">
                  {i + 1}
                </p>
                <h3 className="mt-5 text-[1.625rem] font-bold leading-tight tracking-[-0.025em] lg:text-[1.875rem]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[32rem] text-lg">{step.body}</p>
              </Rise>
            </li>
          ))}
        </ol>
      </div>
    </Zone>
  );
}
