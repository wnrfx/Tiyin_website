import type { LegalId } from "@/legal/types";

/** The legal documents are the only other pages, so the address alone decides what to show. */
const path = window.location.pathname.replace(/\/+$/, "");

export const legalPage: LegalId | null = path === "/privacy" ? "privacy" : path === "/terms" ? "terms" : null;
