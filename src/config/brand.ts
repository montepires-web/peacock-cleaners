/**
 * Public identity, prices, and colors for the site.
 * Components read this file instead of hard-coding the brand.
 *
 * `teal`, `peacock`, and `gold` are accents. Gold on white is about 2.3:1,
 * so it is used for lines and marks, not for small text. Navy carries body
 * copy and buttons. Peacock green on white is about 4.25:1, under the 4.5:1
 * bar for small text.
 *
 * The mark is public/peacock-mark.png. Favicon files under src/app are
 * resized from that image. The hero shows that mark in a soft teal circle.
 *
 * Quote mail uses `quoteFrom` and `quoteTo`. The Resend API key stays in
 * RESEND_API_KEY on the host, not in this file.
 *
 * Savings live here too: community discount percent and audience, recurring
 * percents, and referral dollar amounts. Display lines are built from those
 * numbers so a later tweak stays consistent across the site.
 */
export const brand = {
  name: "Peacock Cleaners",
  legalName: "Filter Run LLC",
  legalLine: "Peacock Cleaners is a trade name of Filter Run LLC.",
  tagline: "A Cleaner Home. A Happier You.",
  badge: "Military Owned & Operated",
  heroLead:
    "House cleaning for homes in Lynchburg, Virginia, and the towns nearby.",
  homeBase: "Lynchburg, Virginia",
  areaLine: "Lynchburg, Forest, Bedford, Amherst, and Madison Heights.",
  phoneDisplay: "(434) 280-3888",
  phoneTel: "+14342803888",
  email: "hello@peacockcleaners.com",
  siteHost: "peacockcleaners.com",
  siteUrl: "https://peacockcleaners.com",
  quoteFrom: "Peacock Cleaners <quotes@filterrun.com>",
  quoteTo: "help@filterrun.com",
  footerLine: "Military owned and operated",
  priceNote:
    "Starting prices are a guide. The final price is confirmed after a quick walkthrough and quote.",
  ctaLabel: "Request a Free Estimate",
  ctaHref: "/?request=estimate#quote",
  estimate: {
    title: "Not sure which clean you need?",
    lead: "We'll come take a look, free.",
    body: "We visit, walk through the home, and give an exact price before the first clean. There is no obligation.",
  },
  request: {
    id: "estimate",
    title: "Free in-home estimate",
    subject: "Free estimate request",
  } as const,
  form: {
    successKicker: "Free estimate",
    successMessage: "Your free estimate request is in. We will reach out to set the walkthrough.",
    sendAnother: "Send another request",
    invalidRequest: "This form is for a free in-home estimate.",
    packageHint: "Optional for a free estimate.",
    packagePlaceholder: "No preference yet",
  },
  faq: {
    teaserLead: "Service area, packages, add-ons, and how to request an estimate.",
    pageLead: "Estimates, pricing, visits, and where we clean.",
  },
  processSteps: [
    {
      title: "Let's Talk",
      body: "It starts with a quick call, text or quote request. We'll ask about your home, what you need and how often, so we understand exactly what you're looking for.",
    },
    {
      title: "Free In-Home Estimate",
      body: "We come out and walk through your home with you at no cost. It lets us see the space, answer your questions and agree on what each clean should cover.",
    },
    {
      title: "Your Custom Quote",
      body: "Usually within one business day, you'll get a clear written quote with the recommended service, price and next steps. No surprises.",
    },
    {
      title: "Your First Date",
      body: "Once you say yes, we lock in your first date and send you everything you need to know before we arrive.",
    },
    {
      title: "Your Home Profile",
      body: "We keep notes on your home: your preferences, how we get in, your pets, surfaces that need special care and anything else that matters. That way every visit is consistent.",
    },
    {
      title: "Your First Clean",
      body: "Our team arrives with all the supplies and equipment, and you never have to provide cleaning supplies. The first visit sets the standard for every clean after it.",
    },
    {
      title: "Your Regular Schedule",
      body: "After the first clean, we check in to hear what you thought and fine-tune anything you'd like. Then we set your regular day and time: weekly, every two weeks or monthly.",
    },
    {
      title: "Always Improving",
      body: "We keep checking in, so your home stays the way you like it. If something isn't right, tell us and we'll make it right.",
    },
  ] as const,
  communityDiscount: {
    title: "Community & Hero Discount",
    percent: 10,
    audience: "military, veterans, first responders, nurses, teachers, and seniors",
  },
  recurringDiscounts: {
    title: "Recurring visit savings",
    lead: "Keep a regular schedule and save on every recurring clean.",
    items: [
      { id: "monthly", label: "Monthly", percent: 10 },
      { id: "biweekly", label: "Biweekly", percent: 12 },
      { id: "weekly", label: "Weekly", percent: 15 },
    ],
  },
  referralProgram: {
    title: "Client Referral Program",
    giveAmount: 25,
    getAmount: 25,
  },
  colors: {
    navy: "#042A5D",
    navyHover: "#06367A",
    teal: "#05A3AD",
    peacock: "#0F8B6F",
    gold: "#C9A646",
    goldWash: "#F8F1DE",
    ivory: "#FBF8F2",
    sky: "#E5F6F4",
    paper: "#F4FBFA",
    white: "#FFFFFF",
    muted: "#3A5274",
    line: "#D3E4E2",
    danger: "#8C1D1D",
  },
  towns: ["Lynchburg", "Forest", "Bedford", "Amherst", "Madison Heights"] as const,
  features: [
    "Trusted local service",
    "Flexible scheduling",
    "Residential and rental",
    "Airbnb and short-term turnovers",
    "Attention to detail",
  ] as const,
  packages: [
    {
      id: "essential",
      title: "Essential Clean",
      startingAt: 129,
      summary: "Regular maintenance for a home you want kept up.",
      includesLead: "Includes",
      includes: [
        "Dusting all surfaces",
        "Vacuuming",
        "Sweeping and mopping",
        "Kitchen surfaces",
        "Bathrooms",
        "Mirrors",
        "Empty trash",
        "Make beds",
        "Light tidying",
      ],
    },
    {
      id: "premium",
      title: "Premium Clean",
      startingAt: 199,
      summary: "More detail, and a deeper clean.",
      includesLead: "Everything in Essential, plus",
      includes: [
        "Baseboards",
        "Doors and door frames",
        "Light switches",
        "Window sills",
        "Ceiling fans (dust)",
        "Inside the microwave",
        "Kitchen cabinet fronts",
        "Detailed bathroom clean",
      ],
    },
    {
      id: "signature",
      title: "Signature Deep Clean",
      startingAt: 279,
      summary: "Our most thorough clean, for deep, seasonal, or first-time visits.",
      includesLead: "Everything in Premium, plus",
      includes: [
        "Inside the oven",
        "Inside the refrigerator",
        "Interior windows",
        "Blinds (dust)",
        "Detailed grout cleaning",
        "Inside cabinets (emptied)",
        "Inside closets",
        "Extra attention to buildup and problem areas",
      ],
    },
  ] as const,
  packageFallback: {
    id: "unsure",
    title: "Not sure yet",
  } as const,
  addons: [
    { id: "fridge", title: "Inside refrigerator", price: "$35" },
    { id: "oven", title: "Inside oven", price: "$35" },
    { id: "windows", title: "Interior windows", price: "$6–$10 each" },
    { id: "laundry", title: "Laundry (wash and fold)", price: "$25/load" },
    { id: "cabinets", title: "Inside cabinets", price: "$50+" },
    { id: "closet", title: "Closet organization", price: "Starting at $35" },
    {
      id: "pantry",
      title: "Pantry and home organization",
      price: "$45/hour or a custom quote",
    },
  ] as const,
  frequencies: [
    { id: "weekly", title: "Weekly" },
    { id: "biweekly", title: "Biweekly" },
    { id: "monthly", title: "Monthly" },
    { id: "once", title: "One-time" },
  ] as const,
  specialties: [
    {
      title: "Move-in and move-out cleaning",
      summary: "A full clean for the home you are leaving or the one you are about to unlock.",
    },
    {
      title: "Airbnb and vacation rental turnovers",
      summary: "Same-day resets between guests, subject to availability.",
    },
    {
      title: "Weekly, biweekly, and monthly cleaning",
      summary: "A steady visit so the house does not start over every time.",
    },
    {
      title: "Home organization and decluttering",
      summary: "Closets, pantries, and the rooms that need a calmer order.",
    },
    {
      title: "Rental property cleaning",
      summary: "Cleans for homes between residents, as well as occupied rentals.",
    },
  ] as const,
  partnership: {
    title: "Cleaner Home. Cleaner Air.",
    body: "In partnership with Filter Run LLC, we can put home air filter replacement on a 3- or 6-month schedule. One less household task to remember.",
    href: "https://filterrun.com",
    linkLabel: "filterrun.com",
  },
  reviews: {
    kicker: "Reviews",
    title: "Notes from the homes we clean",
    lead: "A short look at the kind of visit we aim for. These cards are samples until real client notes are ready.",
    placeholderNote:
      "Sample reviews — replace with real client testimonials before launch.",
    items: [
      {
        id: "sample-lynchburg",
        quote:
          "Sample review: a regular clean that left the kitchen and baths ready for the week, on the day we asked for.",
        attribution: "Sample Client — Lynchburg, VA",
      },
      {
        id: "sample-forest",
        quote:
          "Sample review: a rental turnover that was easy to arrange, with the rooms reset between guests.",
        attribution: "Sample Client — Forest, VA",
      },
      {
        id: "sample-bedford",
        quote:
          "Sample review: a deeper first visit, then a steady schedule so the house did not start over each time.",
        attribution: "Sample Client — Bedford, VA",
      },
    ],
  },
  meetUs: {
    kicker: "Meet Us",
    title: "Meet Us",
    intro:
      "Peacock Cleaners is a military-owned and operated local residential and rental cleaning business serving Lynchburg, Forest, Bedford, Amherst, and Madison Heights, Virginia. Peacock Cleaners is a trade name of Filter Run LLC. We partner with Filter Run for optional scheduled air filter replacements.",
    photo: {
      src: "",
      alt: "Erica and Paulo of Peacock Cleaners",
      placeholderLabel: "Photo placeholder",
      placeholderCaption: "Erica & Paulo / the team — drop in a real photo here.",
    },
    storyHeading: "A local team you can welcome in",
    storyNote: "Placeholder founder story — replace with Erica and Paulo's own words before launch.",
    story: [
      "Erica and Paulo run Peacock Cleaners as a local, military-owned and operated cleaning business. The work is residential and rental homes in Lynchburg and the towns nearby, with the same care they would want in their own house.",
      "This founder story is placeholder copy. Replace it with the real introduction from Erica and Paulo before launch.",
    ],
    experienceTitle: "10+ Years of Rental & Airbnb Experience",
    experienceBody:
      "As longtime rental and Airbnb owners for over 10 years, we know firsthand how much a clean, welcoming home matters — whether we're cleaning it ourselves or trusting someone else to.",
    highlights: [
      {
        title: "Trusted local service",
        detail: "A neighborhood cleaning team for homes and rentals in the Lynchburg area.",
      },
      {
        title: "Attention to detail",
        detail: "Packages are built around the rooms and surfaces that make a home feel finished.",
      },
      {
        title: "Flexible scheduling",
        detail: "Weekly, biweekly, monthly, or a one-time visit, arranged around the home.",
      },
    ],
    ctaTitle: "Ready to request a free estimate?",
    ctaLead: "Tell us about the home. We walk through first, then confirm the price before the first clean.",
  },
} as const;

export const formTowns = [...brand.towns, "Other"] as const;

export const formPackages = [
  ...brand.packages.map((item) => ({ id: item.id, title: item.title, startingAt: item.startingAt })),
  { id: brand.packageFallback.id, title: brand.packageFallback.title, startingAt: null },
] as const;

export type PackageId = (typeof formPackages)[number]["id"];
export type AddonId = (typeof brand.addons)[number]["id"];
export type FrequencyId = (typeof brand.frequencies)[number]["id"];
export type TownOption = (typeof formTowns)[number];
export type RequestType = typeof brand.request.id;

export function communityDiscountDetail() {
  const { percent, audience } = brand.communityDiscount;
  return `${percent}% off for ${audience}.`;
}

export function recurringDiscountLabel(item: { label: string; percent: number }) {
  return `${item.percent}% off ${item.label.toLowerCase()}`;
}

export function referralOfferLine() {
  const { giveAmount, getAmount } = brand.referralProgram;
  return `Give $${giveAmount}, Get $${getAmount}`;
}

export function referralDetail() {
  const { giveAmount, getAmount } = brand.referralProgram;
  if (giveAmount === getAmount) {
    return `When a client refers a friend who starts their first clean, both get $${giveAmount} off.`;
  }
  return `When a client refers a friend who starts their first clean, they get $${giveAmount} off and you get $${getAmount} off.`;
}
