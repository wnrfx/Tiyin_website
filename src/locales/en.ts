/** Formats thousands of so’m: 96 is "96k", 1152 is "1.15m". */
const money = (k: number) => (k < 1000 ? `${k}k` : `${Number((k / 1000).toFixed(2))}m`);
const words = ["none", "one", "two", "three", "four", "five", "six"];

export const en = {
  meta: {
    title: "Tiyin | The AI finance assistant for every card you have",
    description:
      "Tiyin is an AI finance assistant for Uzbekistan. It sorts your spending from bank messages, watches subscriptions and P2P limits, splits bills and collects cashback. For you, your family and your business.",
  },
  money,
  millions: (m: number) => `${m}m`,
  units: { k: "k", m: "m" },
  sums: "so’m",
  nav: {
    main: "Main",
    menu: "Menu",
    footer: "Footer",
    open: "Open menu",
    close: "Close menu",
    top: "Tiyin, back to the top",
    language: "Language",
    short: "Short version",
    hint: "Not in the mood to read? The short version keeps the key lines and the demos.",
    cta: "Get Tiyin",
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
    legal: "Tiyin is a finance assistant, not a bank or a financial adviser.",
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
    cta: "Get Tiyin free",
    how: "See how it works",
    who: "Who’s asking?",
    full: "Show me the full version",
    hurry: "In a hurry? Get the short version",
    people: {
      me: {
        label: "Just me",
        before: "You can spend",
        after: "so’m today.",
        long: "Tiyin is an AI finance assistant. It sorts your spending from bank messages, counts the bills ahead, and tells you what’s left.",
        brief: "An AI finance assistant that sorts your spending and tells you what’s left.",
      },
      parent: {
        label: "My family",
        before: "Madina has",
        after: "so’m this week.",
        long: "Set daily or weekly limits, see where your children’s money goes, and send them more from the family chat. Up to five people.",
        brief: "Limits, spending and pocket money for up to five people.",
      },
      subs: {
        label: "Too many subscriptions",
        before: "You’re losing",
        after: "so’m a month.",
        long: "Trials that ended, prices that crept up, charges that came twice. Tiyin finds them and helps you cancel the ones you pick.",
        brief: "Tiyin finds the subscriptions you forgot and helps you cancel them.",
      },
      business: {
        label: "My café or shop",
        before: "Your café made",
        after: "so’m this week.",
        long: "That’s after purchases, rent and tax. Tiyin keeps your profit and loss, your tax calendar and a report for your accountant.",
        brief: "Profit after purchases, rent and tax, kept up to date.",
      },
    },
  },
  day: {
    label: "A day with Tiyin",
    title: ["Your bank sends the texts.", "Tiyin makes sense of them."],
    moments: [
      { when: "in the morning", says: "You can spend 85k so’m today. Rent and your phone bill are already counted." },
      { when: "at lunch", says: "Lunch was 35k. I read it in your bank’s SMS and filed it under cafés. You’re at 50k." },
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
      "Card payments sort themselves from your bank’s SMS and push messages: metro and taxi, cafés, games, subscriptions. For cash at the bazaar, tell Tiyin by voice or text.",
      "It also remembers who owes you, and turns the things you want into savings goals.",
    ],
    today: "Yours today",
    chat: "Chat with Tiyin",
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
      taxi: { name: "Taxi", done: "From SMS" },
      loan: { name: "Lent to Aziz", done: "Tracked" },
      goal: { name: "Headphones", done: "A goal" },
    },
    goalAsk: "i want headphones, 640k",
    goalReply: "Make it a goal? At 80k a week you’d have them in eight weeks.",
    goalYes: "Make it a goal",
    goalNo: "Not now",
    goalYesAsk: "yes, make it a goal",
    goalYesReply: "Done. I’ll remind you every week, and you can round up your change to get there sooner.",
    goalNoAsk: "not now",
    goalNoReply: "Okay. Nothing changes.",
    goalDropAsk: "drop the headphones",
    goalDropReply: "Dropped. No more reminders about them.",
    taxiAsk: "taxi was 14k",
    taxiReply: (left: string) => `Got it already, from your bank’s SMS. It’s under transport, so you’re still at ${left}.`,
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
    body: "Tiyin finds subscriptions in your bank messages, reminds you before each monthly or yearly charge, and flags the odd ones. Tap one to cancel it, or sweep them all.",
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
      "Give each child a daily or weekly limit and see what the money goes on. When they need more, they ask in the family chat, and you can send it from there.",
      "One plan covers up to five people, with shared goals you save for together.",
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
      "For cafés, shops and sole traders. Tiyin tracks sales, purchases and regular bills, then writes the owner a short summary.",
      "It works out your tax, keeps the dates, and has the payment details ready. Your accountant gets an export.",
    ],
    yours: "Your café, this week",
    leftLabel: (left: string) => `${left} so’m left`,
    from: (sales: string) => `so’m left from ${sales} in sales`,
    tap: "Tap a cost to leave it out",
    costs: { purchases: "Purchases", rent: "Rent", tax: "Tax money box" },
  },
  features: {
    title: "Small jobs you can stop doing",
    cards: [
      {
        title: "Scan the receipt. Split the table.",
        body: "Scan the Soliq QR code or photograph a paper bill. Tiyin divides the dishes and the service charge, and shows what each person owes.",
        plans: "Pro and Family",
      },
      {
        title: "Charged twice? You’ll hear about it.",
        body: "Get a push when a terminal takes the same amount twice, a subscription gets more expensive, or a category jumps past your usual.",
        plans: "Pro, Family and Business",
      },
      {
        title: "Send from the card that’s still free.",
        body: "Tiyin counts your monthly fee-free P2P limits across Uzum, TBC, AVO, Humo and Uzcard. It also tells you which card earns more cashback.",
        plans: "Pro and Family",
      },
      {
        title: "All your cashback in one money box.",
        body: "Cashback from every bank card is added up in one place and counted towards your goal, with no upper limit.",
        plans: "Pro and Family",
      },
      {
        title: "Round up the change. Reach the goal.",
        body: "Pick a goal and Tiyin works out the weekly amount, shows your progress and reminds you to move the money in your bank app.",
        plans: "Free, Pro and Family",
      },
      {
        title: "Know what you bought at the shop.",
        body: "Scan the QR code on a receipt from Korzinka, Havas and other shops to see your spending product by product.",
        plans: "Pro and Family",
      },
    ],
  },
  pricing: {
    title: "Start free. Add what you need.",
    start: "Start free",
    get: (plan: string) => `Get ${plan}`,
    free: "Costs nothing",
    later: "Price announced at launch",
    unlimited: "Unlimited",
    principle: "Fixed rules do the maths. AI does the talking. So your numbers are never a guess.",
    plans: {
      free: {
        fits: "Getting into the habit",
        caption: "cards",
        gets: [
          "Spending sorted from SMS and push",
          "P2P handoff to your bank app",
          "One savings goal",
          "Basic payment reminders",
        ],
      },
      pro: {
        fits: "Full control of your money",
        caption: "cards, in so’m and dollars",
        gets: [
          "Voice and AI advice",
          "Best card and P2P limits",
          "Bill splitting",
          "Double charge alerts",
          "Subscription killer",
          "Cashback money box",
        ],
      },
      family: {
        fits: "A whole household",
        caption: "people",
        gets: [
          "Everything in Pro",
          "See what children spend",
          "Daily and weekly limits",
          "Transfers and messages in the AI chat",
          "Shared goals",
        ],
      },
      business: {
        fits: "A café, shop or sole trader",
        caption: "profit, costs and tax",
        gets: [
          "Profit and loss",
          "Rent and purchases under control",
          "Tax money box and calendar",
          "AI reports for the owner",
          "Export for your accountant",
        ],
      },
    },
  },
  questions: {
    title: "Fair questions",
    list: [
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
    ],
  },
  start: {
    title: ["A tiyin is the smallest coin there is.", "Start with one."],
    body: "In Uzbekistan it’s a hundredth of a som. The word first meant squirrel, from the days when squirrel pelts were money. Small amounts, put away by a squirrel: that’s the whole idea.",
    swept: (k: number) =>
      `You cancelled ${money(k)} so’m a month of pretend subscriptions up there. Want to try it on your real ones?`,
    email: "Your email",
    submitFree: "Get Tiyin free",
    submit: (plan: string) => `Get Tiyin ${plan}`,
    plan: "Starting on",
    missing: "Type your email first.",
    invalid: "That email looks unfinished. Check the part after the @.",
    doneTitle: "That’s your first one.",
    done: (email: string) => `We’ll write to ${email} when your Tiyin is ready. One email, and it’s short.`,
  },
};

export type Copy = typeof en;
