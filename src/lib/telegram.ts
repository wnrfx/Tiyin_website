import type { Lang } from "@/lib/i18n";
import type { PlanId } from "@/lib/page";

export const TELEGRAM_BOT_USERNAME = "tiyin_appbot";
export const TELEGRAM_BOT_HANDLE = `@${TELEGRAM_BOT_USERNAME}`;

export function telegramBotUrl(payload?: string): string {
  const base = `https://t.me/${TELEGRAM_BOT_USERNAME}`;
  return payload ? `${base}?start=${encodeURIComponent(payload)}` : base;
}

export const waitlistBotUrl = (plan: PlanId, lang: Lang): string =>
  telegramBotUrl(`waitlist_${plan}_${lang}`);

export const feedbackBotUrl = (lang: Lang): string =>
  telegramBotUrl(`feedback_${lang}`);

export const contactBotUrl = (lang: Lang): string =>
  telegramBotUrl(`contact_${lang}`);
