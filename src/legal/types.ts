/**
 * One piece of a section. Text may use **bold**, and these tokens:
 * {email}, {privacy}, {terms} and {operator}, which become links or the operator's details.
 */
export type Block = string | { heading: string } | { list: string[] } | { callout: string };

/** The id is the address of the section. Do not reuse a home page section id, such as "pricing". */
export type LegalSection = { id: string; title: string; blocks: Block[] };

export type LegalDoc = { title: string; lead: string; sections: LegalSection[] };

export type LegalId = "privacy" | "terms";
