import type { LegalDoc } from "@/legal/types";

export const terms: LegalDoc = {
  title: "Terms of Use & Public Offer",
  lead: "The rules for using Tiyin AI during Early Access, and what will apply when paid plans launch.",
  sections: [
    {
      id: "general",
      title: "General provisions and Early Access status",
      blocks: [
        "These terms govern your use of the website tiyin.app and the Tiyin AI software (together, “Tiyin AI”, “we”, “us”). By using them, you agree to these terms. If you do not agree, please do not use Tiyin AI. Our {privacy} explains how we handle personal data.",
        "Tiyin AI is currently provided in **Early Access (beta)** for testing and for informational personal finance management. Features may change, be incomplete or be unavailable.",
        "Paid subscriptions (Pro, Student, Family and Business) are not on sale. The parts of this document that concern them will take effect as a public offer only after the official commercial launch and the publication of the operator’s full company details and prices.",
        "Operator: {operator}",
      ],
    },
    {
      id: "not-a-bank",
      title: "Not a bank and no custody of funds",
      blocks: [
        { callout: "**Tiyin AI is an independent financial technology software assistant and is NOT a commercial bank, microfinance institution, or licensed payment organization.**" },
        "Tiyin AI does **not** open bank accounts, issue cards, hold or take custody of user funds, or directly settle P2P transfers.",
        "Under Article 151 of the Constitution, the banking system consists of the Central Bank and banks, and the Central Bank oversees the stable operation of the banking and payment systems. Payment services are governed by the Law “On Payments and Payment Systems” No. ZRU-578 of 1 November 2019. Banking and payment services are provided to you by your own licensed bank or payment organization, not by Tiyin AI.",
        "UZCARD, HUMO, Visa, Mastercard and the names of banks and other services are trademarks of their respective owners. Mentioning compatibility does not imply endorsement or an official partnership unless we expressly announce one.",
      ],
    },
    {
      id: "transfers",
      title: "Smart Bank Handoff and your responsibility",
      blocks: [
        "Transfers currently work only through Smart Bank Handoff. Tiyin AI helps prepare the recipient and amount, then opens the banking app installed on your phone.",
        { callout: "**Every financial transaction is authorized by you and executed inside your licensed bank or payment app**, using that app’s own PIN, biometrics or 3-D Secure check." },
        "Before you confirm a transfer, you are solely responsible for checking the recipient, card number, amount and bank commission. Opening a banking app from Tiyin AI does not mean that a transfer has been made. Only your bank can confirm that.",
        "In-app payments or automatic payments may be added later. They will be offered only through licensed banks or payment gateways, or under the Central Bank of Uzbekistan’s Open Banking framework, and only with your separate consent.",
      ],
    },
    {
      id: "no-advice",
      title: "AI and analytics are not professional advice",
      blocks: [
        "Automatic categories, P2P limit estimates, anomaly alerts, subscription tracking, future business profit-and-loss reports and tax calendars, and AI chat replies are provided strictly for **information and convenience**.",
        "They are **not** licensed financial, investment, accounting, tax or legal advice. AI replies can be wrong or incomplete.",
        "Banks may change their tariffs, limits or notification formats without notice. Always check important amounts, fees and tax deadlines against your official bank statements and the state portals soliq.uz and my.gov.uz.",
      ],
    },
    {
      id: "plans-and-payment",
      title: "Pricing, subscriptions and currency",
      blocks: [
        "Under Article 150 of the Constitution of the Republic of Uzbekistan, the soum is the national currency and the only unlimited legal tender in the country. Once launched, all domestic paid plans (Pro, Student, Family and Business) will be priced and settled strictly in **Uzbek soums (UZS)** through licensed Uzbekistan acquiring partners. Amounts in US dollars are shown only for your personal analytics.",
        "When paid plans launch, in line with the Law “On Protection of Consumer Rights”:",
        {
          list: [
            "the price, billing period and renewal date will be shown clearly before you pay;",
            "you will be able to cancel renewal at any time before the next billing period starts;",
            "you will be able to request a refund by writing to {email}, and we will handle it as the law and the published offer require.",
          ],
        },
        "We will not charge you during Early Access, and joining the waitlist does not oblige you to buy anything.",
      ],
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      blocks: [
        "You agree not to:",
        {
          list: [
            "reverse engineer the software, except where the law expressly allows it;",
            "scrape or extract data from Tiyin AI without our permission;",
            "use Tiyin AI for fraud, money laundering or any other illegal transaction;",
            "submit another person’s bank notifications or personal data without lawful authority;",
            "interfere with the security or operation of Tiyin AI.",
          ],
        },
        "Keep your phone, PIN and app lock secure. We may restrict access if these rules are broken.",
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual property",
      blocks: [
        "Article 53 of the Constitution provides that intellectual property is protected by law. All rights to the Tiyin AI name, the 1 Tiyin brand identity, the software code, the 3D wallet visuals, the interface design and the website content belong to the Tiyin AI team and operator, except for third-party materials and open-source components, which belong to their owners.",
        "During Early Access, we give you a personal, non-exclusive, non-transferable and revocable right to use Tiyin AI for its intended purpose. Your own data remains yours.",
      ],
    },
    {
      id: "liability",
      title: "“As is” beta and limitation of liability",
      blocks: [
        "To the maximum extent permitted by the laws of the Republic of Uzbekistan, Tiyin AI is provided “as is” during Early Access, and we are not liable for:",
        {
          list: [
            "outages or errors in banking apps;",
            "changes to the format of bank SMS or push messages;",
            "incorrect transfers that you confirmed;",
            "fees or delays of third-party payment networks.",
          ],
        },
        "Nothing in these terms limits rights or liability that cannot be limited by law, including your rights as a consumer.",
      ],
    },
    {
      id: "disputes",
      title: "Governing law, disputes and contact",
      blocks: [
        "These terms are governed by the laws of the Republic of Uzbekistan.",
        "If you have a complaint, first send a written notice to {email}. We aim to reply within 15 calendar days. Disputes that we cannot settle this way are decided by the competent courts of the Republic of Uzbekistan.",
        "We may update these terms. We will change the date at the top and give clear notice of material changes on this website or in the app before they take effect.",
      ],
    },
  ],
};
