import { Rise } from "@/components/ui/kit";
import { Zone } from "@/lib/page";

const questions = [
  {
    ask: "Does AI do the maths?",
    answer:
      "No. Totals, limits and alerts come from fixed rules, so the same numbers always give the same answer. AI handles voice, chat and advice on top of them.",
  },
  {
    ask: "Where is my data kept?",
    answer:
      "On Free and Pro, on your own phone. Family and Business sync through the cloud, because several people need to see the same numbers.",
  },
  {
    ask: "Can it move my money?",
    answer:
      "Not by itself. For a P2P transfer, Tiyin suggests the card and hands you over to your bank app, where you confirm it.",
  },
  {
    ask: "How do I add my cards?",
    answer:
      "Point the camera at a card or choose a photo, and Tiyin fills in the details. Free covers up to three cards.",
  },
  {
    ask: "Can I just talk to it?",
    answer:
      "Yes, on Pro and above. Say what you spent at the bazaar and it’s noted. Voice recognition helps it know that it’s you.",
  },
  {
    ask: "Will it pay my business taxes?",
    answer:
      "At first it works out the tax, sets up a tax money box and prepares the payment details. Automatic payment comes later, with bank and e-signature connections.",
  },
];

export function Questions() {
  return (
    <Zone id="questions" tone="white" className="pb-24 pt-10 lg:pb-36 lg:pt-16">
      <div className="wrap grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <Rise>
          <h2 className="headline text-[clamp(2.75rem,4.4vw,4.75rem)]">Fair questions</h2>
        </Rise>
        <dl className="grid gap-x-16 gap-y-11 sm:grid-cols-2 lg:gap-y-16">
          {questions.map((q) => (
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
