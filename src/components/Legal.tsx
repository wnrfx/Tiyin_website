import type { ReactNode } from "react";
import { ArrowLeft } from "@phosphor-icons/react/dist/csr/ArrowLeft";
import { CaretDown } from "@phosphor-icons/react/dist/csr/CaretDown";
import { Jump } from "@/components/ui/kit";
import { legalDoc } from "@/legal";
import { LAST_UPDATED, operator } from "@/legal/operator";
import type { Block, LegalId, LegalSection } from "@/legal/types";
import { CONTACT_EMAIL, CONTACT_URL, legalUrls } from "@/lib/contact";
import { useLanguage } from "@/lib/i18n";
import { Zone } from "@/lib/page";

const link = "font-semibold underline decoration-2 underline-offset-4";

/** A legal document in the site's own type and colours, with its contents alongside. */
export function Legal({ id }: { id: LegalId }) {
  const { lang, t } = useLanguage();
  const { legal, nav } = t;
  const { doc, docLang } = legalDoc(id, lang);
  const updated = new Date(`${LAST_UPDATED}T00:00:00Z`).toLocaleDateString("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  });

  return (
    <main>
      <Zone id="top" tone="sky" className="pb-12 pt-28 lg:pb-16 lg:pt-36">
        <div className="wrap">
          <a href="/" className="inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-transparent decoration-2 underline-offset-8 transition-[text-decoration-color] hover:decoration-current">
            <ArrowLeft weight="bold" aria-hidden className="size-5" />
            {legal.back}
          </a>
          <div lang={docLang}>
            <h1 className="headline mt-5 max-w-[12em] text-[clamp(2.75rem,5.4vw,5.75rem)]">{doc.title}</h1>
            <p className="mt-6 max-w-[38rem] text-xl lg:text-[1.375rem] lg:leading-normal">{doc.lead}</p>
          </div>
          <p className="mt-7 inline-flex rounded-full border-2 border-fg px-4 py-1.5 text-base font-semibold leading-snug">
            {legal.updated}:&nbsp;<time dateTime={LAST_UPDATED}>{updated}</time>
          </p>
          {docLang !== lang && <p className="mt-5 max-w-[38rem]">{legal.englishOnly}</p>}
        </div>
      </Zone>

      <Zone id="document" tone="white" className="pb-24 pt-10 lg:pb-32 lg:pt-20">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[17rem_minmax(0,50rem)] xl:gap-x-24">
          <details className="group rounded-[1.375rem] bg-mist px-5 lg:hidden">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
              {legal.contents}
              <CaretDown weight="bold" aria-hidden className="size-5 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <nav aria-label={legal.contents} lang={docLang} className="pb-4">
              <Contents sections={doc.sections} />
            </nav>
          </details>
          <nav
            aria-label={legal.contents}
            className="hidden lg:sticky lg:top-28 lg:block lg:max-h-[calc(100svh-9rem)] lg:self-start lg:overflow-y-auto"
            data-lenis-prevent
          >
            <p className="mb-2 font-semibold">{legal.contents}</p>
            <div lang={docLang}>
              <Contents sections={doc.sections} />
            </div>
          </nav>

          <article lang={docLang} className="min-w-0 break-words">
            {doc.sections.map((section, i) => (
              <section
                key={section.id}
                id={section.id}
                tabIndex={-1}
                className="mb-14 scroll-mt-28 outline-none lg:mb-16"
              >
                <h2 className="text-[1.75rem] font-bold leading-tight tracking-[-0.03em] lg:text-[2.25rem]">
                  {i + 1}. {section.title}
                </h2>
                {section.blocks.map((block, n) => (
                  <Piece key={n} block={block} />
                ))}
              </section>
            ))}
            <p className="border-t-2 border-ink/10 pt-6 text-base leading-snug text-ink/75">{legal.note}</p>
            <p className="mt-4 flex flex-wrap gap-x-7 gap-y-1">
              <a href="/" className={`${link} inline-flex min-h-11 items-center`}>
                {legal.back}
              </a>
              {(["privacy", "terms"] as const)
                .filter((other) => other !== id)
                .map((other) => (
                  <a key={other} href={legalUrls[other]} className={`${link} inline-flex min-h-11 items-center`}>
                    {nav[other]}
                  </a>
                ))}
            </p>
          </article>
        </div>
      </Zone>
    </main>
  );
}

function Contents({ sections }: { sections: LegalSection[] }) {
  return (
    <ol className="text-base leading-snug">
      {sections.map((s, i) => (
        <li key={s.id}>
          <Jump
            to={s.id}
            className="flex min-h-10 items-start gap-2.5 py-2 underline decoration-transparent decoration-2 underline-offset-4 transition-[text-decoration-color] hover:decoration-current"
          >
            <span className="tnum w-4 shrink-0">{i + 1}</span>
            {s.title}
          </Jump>
        </li>
      ))}
    </ol>
  );
}

function Piece({ block }: { block: Block }) {
  if (typeof block === "string") return <p className="mt-4">{rich(block)}</p>;
  if ("heading" in block) {
    return <h3 className="mt-8 text-[1.3125rem] font-bold leading-tight tracking-[-0.02em]">{block.heading}</h3>;
  }
  if ("callout" in block) {
    return <p className="mt-5 rounded-[1.375rem] bg-mist px-5 py-4 text-lg sm:px-6 sm:py-5 lg:text-xl">{rich(block.callout)}</p>;
  }
  return (
    <ul className="mt-4 list-disc space-y-3 pl-5 marker:text-ink/50">
      {block.list.map((item) => (
        <li key={item} className="pl-1">
          {rich(item)}
        </li>
      ))}
    </ul>
  );
}

/** Turns **bold** and the {tokens} listed in legal/types.ts into elements. */
function rich(text: string): ReactNode[] {
  return text.split(/(\*\*.+?\*\*|\{\w+\})/).map((part, i) => {
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part === "{email}") {
      return (
        <a key={i} href={CONTACT_URL} className={`${link} [overflow-wrap:anywhere]`}>
          {CONTACT_EMAIL}
        </a>
      );
    }
    if (part === "{privacy}") return <a key={i} href={legalUrls.privacy} className={link}>Privacy Policy</a>;
    if (part === "{terms}") return <a key={i} href={legalUrls.terms} className={link}>Terms of Use &amp; Public Offer</a>;
    if (part === "{operator}") return <Operator key={i} />;
    return part;
  });
}

function Operator() {
  const { legalName, taxId, address } = operator;
  if (legalName && taxId && address) return <>{`${legalName}, STIR/TIN ${taxId}, ${address}`}</>;
  return (
    <span className="rounded-md bg-[#ffe7a3] box-decoration-clone px-1.5 py-0.5">
      [LLC Legal Name, STIR/TIN, and Registered Address — to be updated upon commercial launch]
    </span>
  );
}
