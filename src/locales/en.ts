/** Formats thousands of so’m: 96 is "96k", 1152 is "1.15m". */
const money = (k: number) => (k < 1000 ? `${k}k` : `${Number((k / 1000).toFixed(2))}m`);
const words = ["none", "one", "two", "three", "four", "five", "six"];

export const en = {
  meta: {
    title: "Tiyin AI | The finance assistant for all your cards",
    description:
      "Tiyin AI is an independent finance assistant for Uzbekistan that works across UZCARD, HUMO, Visa and Mastercard cards. It tracks spending, subscriptions and P2P limits. It is not a bank and never holds your money.",
  },
  legal: {
    pages: {
      privacy: { title: "Privacy Policy | Tiyin AI", description: "How Tiyin AI handles personal data: what is processed, where it stays, and your rights." },
      terms: { title: "Terms of Use & Public Offer | Tiyin AI", description: "The terms for using Tiyin AI during Early Access. Tiyin AI is not a bank and never holds user funds." },
    },
    back: "Back to Home",
    updated: "Last updated",
    contents: "Contents",
    englishOnly: "This document is currently available in English.",
    note: "This document applies to the Early Access version of Tiyin AI. It will be updated with full LLC details upon commercial launch.",
  },
  money,
  millions: (m: number) => `${m}m`,
  units: { k: "k", m: "m" },
  sums: "so’m",
  status: { early: "Early access", soon: "Coming soon" },
  nav: {
    main: "Main",
    menu: "Menu",
    footer: "Footer",
    open: "Open menu",
    close: "Close menu",
    top: "Tiyin AI, back to the top",
    language: "Language",
    short: "Short version",
    hint: "Not in the mood to read? The short version keeps the key lines and the demos.",
    cta: "Join",
    shorter: (was: number, now: number) => `${was} screens down to ${now}`,
    longer: (now: number) => `Back to all ${now} screens`,
    links: {
      assistant: "Assistant",
      subscriptions: "Subscriptions",
      families: "Families",
      business: "Business",
      features: "Features",
      pricing: "Pricing",
      questions: "Questions",
    },
    legal:
      "Tiyin AI is an independent financial technology assistant and is not a bank, payment organization, or financial institution. Tiyin AI does not hold, custody, or directly settle user funds. All domestic pricing is in Uzbek soums (UZS). Bank and payment network names/logos are trademarks of their respective owners.",
    privacy: "Privacy Policy",
    terms: "Terms / Public Offer",
  },
  alt: {
    everyone: "A felted red squirrel holding up a single brass coin",
    teen: "A felted teenage squirrel in headphones and a green hoodie, holding a bubble tea and looking at something else",
    subs: "A worried felted squirrel hugging a wobbling tower of app icons",
    parent: "A felted parent squirrel in round glasses holding a coin out of reach of two small squirrels",
    asleep: "A felted squirrel fast asleep on its tail with three coins tucked under one paw",
    offer: "A felted red squirrel leaning in and offering you one brass coin",
  },
  hero: {
    label: "Introduction",
    cta: "Join early access",
    how: "See how it works",
    who: "Who’s asking?",
    full: "Show me the full version",
    hurry: "In a hurry? Get the short version",
    people: {
      me: {
        label: "Just me",
        before: "You can spend",
        after: "so’m today.",
        long: "Tiyin AI is an independent finance assistant for all your bank cards. It sorts spending from your bank notifications, counts the bills ahead, and tells you what’s left. It never holds your money.",
        brief: "An independent finance assistant that sorts your spending and tells you what’s left.",
      },
      parent: {
        label: "My family",
        before: "Madina has",
        after: "so’m this week.",
        long: "Coming soon with cloud sync: daily and weekly limits, a view of what children spend, and a shared family chat. Up to five people.",
        brief: "Coming soon: limits, spending and shared goals for up to five people.",
      },
      subs: {
        label: "Too many subscriptions",
        before: "You’re losing",
        after: "so’m a month.",
        long: "Trials that ended, prices that crept up, charges that came twice. Tiyin AI finds them, shows what they cost in a year, and reminds you before the next charge.",
        brief: "Tiyin AI finds the subscriptions you forgot and reminds you before they renew.",
      },
      business: {
        label: "My café or shop",
        before: "Your café made",
        after: "so’m this week.",
        long: "Coming soon: profit after purchases, rent and estimated tax, with a tax calendar and an export for your accountant.",
        brief: "Coming soon: profit after purchases, rent and estimated tax.",
      },
    },
  },
  how: {
    title: "How it works",
    steps: [
      {
        title: "Add your cards. No bank passwords.",
        body: "Add UZCARD, HUMO, Visa or Mastercard cards to your 3D wallet, by hand or with the camera. Tiyin AI never asks for your banking login.",
      },
      {
        title: "Choose your voice and permissions.",
        body: "Voice is optional. So is read-only access to notifications, which lets expenses log themselves. Voice can start a command, but you always confirm a transfer yourself, with a PIN or biometrics.",
      },
      {
        title: "Track, optimise and act.",
        body: "See where money goes, which card has free P2P left, and what looks unusual. When you’re ready to pay, Smart Bank Handoff opens your own bank’s app.",
      },
    ],
  },
  day: {
    label: "A day with Tiyin AI",
    title: ["Your bank sends the alerts.", "Tiyin AI makes sense of them."],
    moments: [
      { when: "in the morning", says: "You can spend 85k so’m today. Rent and your phone bill are already counted." },
      { when: "at lunch", says: "Lunch was 35k. I saw your bank’s notification and filed it under cafés. You’re at 50k." },
      {
        when: "at the market",
        says: "The terminal charged you 18k twice, two minutes apart. Want the details ready for your bank?",
      },
      {
        when: "at night",
        says: "You kept to today’s number. Put 10k towards Samarkand? I’ll open your bank app, and you confirm.",
      },
    ],
    yes: "Yes, please",
    no: "It’s fine",
    saidYes: "Ready. The terminal, both times and both amounts are in one message.",
    saidNo: "Okay. I’ll count it as two purchases.",
  },
  assistant: {
    title: ["Say what you spent.", "It does the sorting."],
    body: [
      "With your permission, Tiyin AI reads your banks’ notifications and sorts card payments: transport, taxis and scooters, cafés, games, subscriptions. For cash at the bazaar, tell it by voice or text.",
      "It also remembers who owes you, and turns the things you want into savings goals.",
    ],
    today: "Yours today",
    chat: "Chat with Tiyin AI",
    prompt: "Tell it something",
    reset: "Start over",
    empty: "Debts and goals wait here",
    opening: [
      "Morning. Rent and phone are counted.",
      "so how much have i got?",
      "85k so’m today. Tell me what you spend in cash.",
    ],
    items: {
      bazaar: { name: "Bazaar", done: "Noted" },
      taxi: { name: "Taxi", done: "Auto-sorted" },
      loan: { name: "Lent to Aziz", done: "Tracked" },
      goal: { name: "Headphones", done: "A goal" },
    },
    goalAsk: "i want headphones, 640k",
    goalReply: "Make it a goal? At 80k a week you’d have them in eight weeks.",
    goalYes: "Make it a goal",
    goalNo: "Not now",
    goalYesAsk: "yes, make it a goal",
    goalYesReply: "Done. I’ll track your progress and remind you every week.",
    goalNoAsk: "not now",
    goalNoReply: "Okay. Nothing changes.",
    goalDropAsk: "drop the headphones",
    goalDropReply: "Dropped. No more reminders about them.",
    taxiAsk: "taxi was 14k",
    taxiReply: (left: string) => `Got it already, from your bank’s notification. It’s under transport, so you’re still at ${left}.`,
    bazaarAsk: "bazaar, tomatoes and bread, 30k",
    bazaarReply: (left: string) => `Noted under groceries. That leaves ${left}.`,
    loanAsk: "lent aziz 20k",
    loanReply: (left: string) => `I’ll keep track of it. That leaves ${left}.`,
    paidAsk: "aziz paid me back",
    paidReply: (left: string) => `Closed. You’re at ${left}.`,
    aziz: "Aziz",
    owes: "owes you 20k",
    weekly: "80k a week",
    paid: "Paid back",
    drop: "Drop it",
  },
  subs: {
    title: "You’re paying for apps you forgot about.",
    body: "Tiyin AI spots recurring charges in your bank notifications, shows what they cost in a year, and reminds you before they renew. Try it: tap the ones you’d drop. In real life, you cancel with the service itself.",
    every: "Every month, in this example",
    surprise: "Half of these have a surprise in them.",
    keep: (month: number) => `You’d keep ${money(month)} so’m a month. That’s ${money(month * 12)} a year.`,
    sweep: (n: number) => `Sweep the ${words[n]} it flagged`,
    restore: "Put them back",
    cancel: "Cancel",
    cancelLabel: (name: string, price: number, status: string) =>
      `Cancel ${name}, ${money(price)} so’m a month, ${status}`,
    apps: {
      tv: "Extra TV",
      storage: "Storage",
      workouts: "Workouts",
      languages: "Languages",
      filters: "Filters",
      calm: "Calm sounds",
      vpn: "VPN",
      meals: "Meal plans",
    },
    due: (day: number) => `due on the ${day}${day === 21 ? "st" : day === 3 ? "rd" : "th"}`,
    price: "price went up",
    trial: "trial ended",
    twice: "charged twice",
  },
  parents: {
    title: ["You set the limits.", "They ask in the chat."],
    body: [
      "Give each child a daily or weekly spending limit and get an alert when they go over it. When they need more, they ask in the family chat. If you say yes, you send it from your own bank app.",
      "One plan will cover up to five people, with cloud sync and shared goals.",
    ],
    yours: "Your phone",
    ask: "Jasur wants skate wheels for 60k so’m. That’s over his daily limit.",
    yes: "Yes, he can",
    later: "Not this week",
    talk: "Let’s talk first",
    undo: "Change your mind",
    outcomes: {
      yes: { you: "Done. Jasur knows, and he has 35k left.", kid: "Dad said yes. Go get them." },
      later: {
        you: "Okay. I told him his limit stays as it is this week.",
        kid: "Not this week. I’ll remind you when your new limit starts.",
      },
      talk: {
        you: "Okay. I’ll remind you both after dinner.",
        kid: "Dad wants to talk first. I’ll bring it up after dinner.",
      },
    },
    waiting: "I asked Dad about the wheels. Hang on.",
    family: [
      { name: "Madina, 9", note: "40k left this week" },
      { name: "Jasur, 13", note: "Limit: 20k a day" },
    ],
    his: "Jasur’s phone",
    saved: "so’m, saved for skating",
  },
  business: {
    title: ["Busy isn’t profit.", "See what’s left."],
    body: [
      "For cafés, shops and sole traders. Tiyin AI will track sales, suppliers and rent, then write the owner a short summary.",
      "It will estimate your tax, track what to set aside, and keep the dates. Automatic tax payment depends on future licensed partners and E-IMZO.",
    ],
    yours: "Your café, this week",
    leftLabel: (left: string) => `${left} so’m left`,
    from: (sales: string) => `so’m left from ${sales} in sales`,
    tap: "Tap a cost to leave it out",
    costs: { purchases: "Purchases", rent: "Rent", tax: "Tax jar" },
  },
  features: {
    title: "Small jobs you can stop doing",
    note: "Tiyin AI is in early access. Features are switched on in stages, so some may not be in your build yet.",
    cards: [
      {
        title: "Every card, sorted by itself.",
        body: "Tiyin AI reads bank push and SMS notifications, only with your consent, and files each payment: transport, taxis and scooters, cafés, subscriptions like Spotify, Yandex, Uzum and PS Plus, and games on Steam, Epic and Riot.",
        plans: "Free and Pro",
      },
      {
        title: "Send from the card that’s still free.",
        body: "Track how much of each card’s monthly fee-free P2P limit you’ve used. Before a transfer, Tiyin AI suggests the card that costs least or earns most. Your bank sets the limits and fees.",
        plans: "Pro",
      },
      {
        title: "Charged twice? You’ll hear about it.",
        body: "Get an alert when a terminal seems to charge you twice, a subscription gets more expensive, or your spending jumps past its usual level.",
        plans: "Pro",
      },
      {
        title: "Subscription Killer.",
        body: "See every recurring charge, what it costs you in a year, and when it renews. The reminder comes before the bill does.",
        plans: "Pro",
      },
      {
        title: "Scan the receipt. Split the table.",
        body: "Scan the fiscal QR code (ofd.soliq.uz) or photograph a paper receipt. Tiyin AI lists what you bought and works out what each friend owes.",
        plans: "Pro",
      },
      {
        title: "All your cashback, counted in one place.",
        body: "The Cashback Money Box adds up cashback from your cards and counts it towards a savings goal. It’s a tracker: the money stays in your bank accounts. Automatic routing may come later through licensed partners.",
        plans: "Goals on Free, cashback on Pro",
      },
      {
        title: "Cash, bazaar and who owes whom.",
        body: "Say or type what you spent in cash and it’s logged in seconds. Tiyin AI also keeps track of money you’ve lent and borrowed.",
        plans: "Text on Free, voice on Pro",
      },
    ],
  },
  pricing: {
    title: "Start free. Add what you need.",
    start: "Join free",
    join: "Join the waitlist",
    price: {
      free: "0 UZS",
      pro: "UZS pricing announced at launch",
      student: "Discounted UZS price, announced at launch",
      family: "UZS pricing announced at launch",
      business: "UZS pricing announced at launch",
    },
    unlimited: "Unlimited",
    note: "All domestic pricing is in Uzbek soums (UZS). US dollars are supported only for tracking multi-currency cards.",
    principle: "Fixed rules do the maths. AI does the talking. So your totals never come from a language model.",
    plans: {
      free: {
        fits: "Getting into the habit",
        caption: "cards",
        gets: ["Automatic categories", "Smart Bank Handoff", "One savings goal"],
      },
      pro: {
        fits: "Full control of your money",
        caption: "cards, tracked in UZS and USD",
        gets: [
          "AI chat and voice",
          "Smart P2P limits",
          "Bill splitting",
          "Anomaly detector",
          "Subscription Killer",
          "Cashback Money Box",
        ],
      },
      student: {
        fits: "Pro on a student budget",
        caption: "for university students",
        gets: ["Everything in Pro", "A lower price for university students"],
      },
      family: {
        fits: "A whole household",
        caption: "people",
        gets: [
          "Cloud sync between phones",
          "See what children spend",
          "Daily and weekly limits",
          "Shared goals",
          "Family AI chat",
        ],
      },
      business: {
        fits: "A café, shop or sole trader",
        caption: "profit, costs and tax",
        gets: [
          "Profit and loss",
          "Supplier and rent tracking",
          "Tax calendar and tax jar",
          "Later: tax auto-pay with licensed partners and E-IMZO",
        ],
      },
    },
  },
  questions: {
    title: "Fair questions",
    list: [
      {
        ask: "Is Tiyin AI a bank?",
        answer:
          "No. It’s an independent personal finance layer that works across UZCARD, HUMO, Visa and Mastercard cards. It doesn’t hold, custody or settle your money.",
      },
      {
        ask: "Can it move my money?",
        answer:
          "Not by itself. With Smart Bank Handoff, Tiyin AI prepares the recipient’s details and opens your own banking app, where you approve with your PIN or biometrics. It never stores bank passwords and never uses Android’s AccessibilityService to control other apps.",
      },
      {
        ask: "Is it connected to my bank?",
        answer:
          "Not today: we have no live bank API connections. Tiyin AI is built on a modular PaymentRail architecture, designed to connect to licensed BaaS partners, payment gateways and Uzbekistan’s planned Open Banking and unified P2P infrastructure as partnerships go live.",
      },
      {
        ask: "Where is my data kept?",
        answer:
          "Tiyin AI has a privacy-first hybrid design. Core tracking runs on your phone. Cloud AI is optional, needs your consent, and gets text with personal details masked. Sync and other cloud features are being designed for encrypted storage in Uzbekistan, in line with Article 31 of the Constitution and Law No. ZRU-547 on Personal Data, with your right to export or permanently delete your data.",
      },
      {
        ask: "Does AI do the maths?",
        answer:
          "No. Totals, categories, limits and alerts come from fixed rules written in Rust and SQL, so the same numbers always give the same answer. AI handles voice, chat and guidance on top. It isn’t financial advice.",
      },
      {
        ask: "How do I add my cards?",
        answer:
          "Type the card in or point the camera at it. You don’t sign in to your bank or verify your identity. Free covers up to three cards.",
      },
      {
        ask: "Can I just talk to it?",
        answer:
          "Voice is optional and part of Pro. Say what you spent at the bazaar and it’s noted. Voice can also prepare a transfer, but it never approves one: you always confirm by hand, with a PIN or biometrics.",
      },
      {
        ask: "What is still coming?",
        answer:
          "Student, Family and Business plans, cloud sync, and automatic cashback routing. Business will start with tax estimates and a tax calendar. Paying tax automatically depends on licensed BaaS partners and E-IMZO.",
      },
    ],
  },
  start: {
    title: ["A tiyin is the smallest coin there is.", "Start with one."],
    body: "In Uzbekistan it’s a hundredth of a som. The word first meant squirrel, from the days when squirrel pelts were money. Small amounts, put away by a squirrel: that’s the idea behind Tiyin AI and its 1 Tiyin coin.",
    swept: (k: number) =>
      `You cancelled ${money(k)} so’m a month of pretend subscriptions up there. Want to find your real ones?`,
    telegramLabel: "Join on Telegram",
    submitFree: "Join free",
    submit: (plan: string) => `Join the ${plan} waitlist`,
    plan: "Interested in",
    telegramHint: "Opens our Telegram bot for the waitlist and feedback.",
    feedback: "Leave feedback",
    contact: "Email us",
  },
};

export type Copy = typeof en;
