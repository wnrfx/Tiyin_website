import { Rise } from "@/components/ui/kit";
import { useCopy } from "@/lib/i18n";
import { Zone } from "@/lib/page";

export function Questions() {
  const { questions } = useCopy();

  return (
    <Zone id="questions" tone="white" className="pb-24 pt-10 lg:pb-36 lg:pt-16">
      <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <Rise>
          <h2 className="headline text-[clamp(2.75rem,4.4vw,4.75rem)]">{questions.title}</h2>
        </Rise>
        <dl className="grid gap-x-16 gap-y-11 sm:grid-cols-2 lg:gap-y-16">
          {questions.list.map((q) => (
            <Rise key={q.ask}>
              <dt className="text-[1.5rem] font-bold leading-tight tracking-[-0.025em]">{q.ask}</dt>
              <dd className="mt-3 max-w-[27rem] text-lg">{q.answer}</dd>
            </Rise>
          ))}
        </dl>
      </div>
    </Zone>
  );
}
