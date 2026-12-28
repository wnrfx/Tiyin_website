import type { LegalDoc } from "@/legal/types";

export const privacy: LegalDoc = {
  title: "Privacy Policy",
  lead: "What Tiyin AI processes, where it stays, who else is involved, and how you stay in control.",
  sections: [
    {
      id: "introduction",
      title: "Introduction and operator contact",
      blocks: [
        "This policy applies to the website tiyin.app and to the Tiyin AI mobile and web applications (together, “Tiyin AI”, “we”, “us”).",
        "It is based on Article 31 of the Constitution of the Republic of Uzbekistan, which protects private life, the secrecy of electronic communications and personal data, and on the Law of the Republic of Uzbekistan “On Personal Data” No. ZRU-547 of 2 July 2019, as amended.",
        "Operator: {operator}",
        "For any privacy question or data request, write to {email}.",
      ],
    },
    {
      id: "architecture",
      title: "Privacy-first hybrid architecture",
      blocks: [
        "Tiyin AI combines a core that runs on your phone with optional cloud features.",
        { heading: "On your device" },
        "Expense calculations, card display details, P2P limit tracking and anomaly detection are designed to run on your device using fixed rules. The ledger is stored on the device in an encrypted database (SQLCipher). We cannot see data that exists only on your phone.",
        { heading: "Cloud features and storage in Uzbekistan" },
        "We are preparing cloud features such as sync between devices, the Family and Business plans, fiscal receipt lookup, and more advanced AI and speech processing. When they launch, personal data of citizens of the Republic of Uzbekistan that we store for these features will be kept on encrypted servers physically located in Uzbekistan.",
        "Article 27¹ of Law No. ZRU-547 makes storage in Uzbekistan mandatory for certain categories, including biometric data. We intend to apply the same approach to the financial data we store.",
        { heading: "Masking before cloud AI" },
        "Cloud AI is optional and off by default. If you turn it on, the app automatically removes card numbers, phone numbers, email addresses, account numbers and balances from your message before it is sent. Automatic masking is not perfect, and names you type yourself may not be detected, so please leave out personal details you do not want to share.",
        "During Early Access, cloud AI requests go to a third-party AI provider that may process the masked text outside Uzbekistan. They are sent only after you give consent in the settings, and you can withdraw it there at any time.",
        { callout: "We **never** sell your financial data, and we **never** use your personal banking history to train third-party public AI models." },
      ],
    },
    {
      id: "data",
      title: "What we process, and what we never collect",
      blocks: [
        { heading: "Data you choose to provide" },
        {
          list: [
            "**Early Access contact details.** If you join through our Telegram bot, we receive the details Telegram shares with bots, such as your Telegram ID, name and username, along with the plan and language you chose and the messages you send. If you email us, we receive your address and message.",
            "**Profile.** An optional first name and your settings.",
            "**Card display details.** A masked card number (the first and last four digits), the bank or network name and, where you add it, the expiry date. The app also keeps a one-way fingerprint of the number on your device, to avoid adding the same card twice.",
            "**Notes you add.** Cash and bazaar spending, debts and savings goals.",
          ],
        },
        { heading: "Optional device permissions" },
        "Each permission is optional. You can refuse it, or withdraw it at any time in your phone’s settings.",
        {
          list: [
            "**Notifications (Android, read-only).** Used to recognise bank push messages, and bank messages shown by your SMS or messenger app, so that Tiyin AI can categorise spending, support duplicate-charge alerts and P2P limit tracking, and match transfers you started with Smart Bank Handoff. By default, other notifications are ignored. You can separately choose to include more apps. We do not pass notification content to unauthorised third parties.",
            "**Camera and text recognition.** Used only when you start a scan: a fiscal QR code (ofd.soliq.uz), a paper receipt for splitting a bill, or a card number. **Raw card photos and CVV codes are never saved or uploaded to our servers.**",
            "**Microphone and voice.** Used only when you start voice input. You can use speech recognition on the device, or your phone’s own speech service, whose provider may process the audio under its own terms.",
            "**Owner voice recognition (biometric data).** This optional feature creates a voice template to recognise you. We process it only with your explicit consent, as Article 26 of Law No. ZRU-547 requires, and you can delete it at any time. Voice never carries out a transfer on its own.",
          ],
        },
        { heading: "What Tiyin AI never collects or does" },
        "Article 41 of the Constitution guarantees the secrecy of bank operations, deposits and accounts. For that reason:",
        {
          list: [
            "We **never** ask for or store your banking app passwords, SMS one-time codes or full payment credentials.",
            "We **never** use Android’s AccessibilityService, keylogging or screen scraping to read or control banking apps.",
          ],
        },
        { heading: "This website" },
        "tiyin.app remembers your language choice in your browser’s local storage. It does not set advertising or analytics cookies. Like any website, our hosting provider processes technical data, such as your IP address and browser type, to deliver and protect the site.",
      ],
    },
    {
      id: "use",
      title: "How we use data",
      blocks: [
        "We process data only for these purposes:",
        {
          list: [
            "to show your spending, categories and other personal finance analytics;",
            "to alert you to unusual or duplicate charges and remind you about subscriptions;",
            "to prepare the details for a Smart Bank Handoff transfer;",
            "to read and itemise fiscal receipts you scan;",
            "to send Early Access updates and answer your messages;",
            "to protect Tiyin AI and its users from fraud and security threats;",
            "to meet our legal obligations.",
          ],
        },
        "We rely on your consent, on what is needed to provide the features you ask for, and on requirements of the law. If a purpose changes, we will ask for your consent again where the law requires it.",
      ],
    },
    {
      id: "third-parties",
      title: "Third-party services and fiscal lookups",
      blocks: [
        {
          list: [
            "**Fiscal receipts.** The total can be read from the QR code itself. To itemise a receipt, Tiyin AI may request its public data from ofd.soliq.uz. That service then receives the receipt’s identifiers and technical data such as your IP address.",
            "**Telegram.** Our waitlist and feedback run through a Telegram bot, so Telegram processes those messages under its own privacy policy.",
            "**AI and speech.** Optional cloud AI and your phone’s speech service work as described in sections 2 and 3. If you download an on-device AI or speech model, the site that hosts the file receives technical data such as your IP address.",
            "**Your bank’s app.** After a Smart Bank Handoff, your bank or payment app processes your data under its own terms.",
            "**Future payments.** Paid plans and Banking-as-a-Service features will use licensed Uzbekistan payment providers, such as Click, Payme, or other licensed gateways and banks. We name them as examples: no such integration is live today. Payment details will be tokenised, so raw card numbers and CVV codes will not reach Tiyin AI servers.",
          ],
        },
        "We may also disclose data when the laws of the Republic of Uzbekistan require it.",
      ],
    },
    {
      id: "rights",
      title: "Data retention and your rights",
      blocks: [
        "Data on your device stays there until you delete it. We keep waitlist details and messages for as long as we need them to run Early Access and answer you, or until you ask us to delete them, unless the law requires us to keep them longer.",
        "Under Article 31 of the Constitution and Law No. ZRU-547, you can:",
        {
          list: [
            "**Access:** ask whether we hold data about you, what it is and how we process it.",
            "**Correct:** have inaccurate or incomplete data corrected.",
            "**Withdraw permissions:** turn off notifications, camera or microphone access at any time in your phone’s settings, and withdraw any other consent.",
            "**Export:** ask for a copy of the data we hold about you.",
            "**Delete:** permanently delete local data and your voice profile in the app, and ask us to delete everything we hold about you, including any cloud-synced data.",
          ],
        },
        "Use the controls in the app where they are available, or write to {email}. We respond within the periods set by law, and we may need to confirm that the request comes from you. For data that exists only on your phone, we can explain what to do, but we cannot reach it ourselves.",
        "You can also complain to the authorised state body for personal data, or go to court.",
      ],
    },
    {
      id: "children",
      title: "Children and the future Family plan",
      blocks: [
        "Standalone accounts are intended for people aged 18 or over, or from 16 where the law recognises their legal capacity.",
        "The Family plan is not available yet. When it launches, features involving minors will work only with the verifiable consent, and under the control, of a parent or legal guardian. If you believe a child has given us data without that consent, write to {email} and we will delete it.",
      ],
    },
    {
      id: "security",
      title: "Security and changes to this policy",
      blocks: [
        {
          list: [
            "The local database is encrypted with SQLCipher, and its key is protected by the phone’s secure key storage.",
            "You can lock the app with a PIN. Biometric confirmation uses the phone’s own security features.",
            "Data in transit is protected with TLS.",
            "Access to data we hold is limited to the people who need it for their work.",
          ],
        },
        "No system is completely secure. Early Access software is still being tested, so please report any concern to {email}.",
        "We may update this policy as Tiyin AI develops. We will change the date at the top and give clear notice of material changes on this website or in the app before they take effect. See also our {terms}.",
      ],
    },
  ],
};
