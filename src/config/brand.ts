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
  estimate: {
    title: "Not sure which clean you need?",
    lead: "We'll come take a look, free.",
    body: "We visit, walk through the home, and give an exact price before the first clean. There is no obligation.",
  },
  requests: [
    { id: "book", title: "Book a clean", subject: "Booking request" },
    { id: "estimate", title: "Free in-home estimate", subject: "Free estimate request" },
  ] as const,
  discountTitle: "Military & Veteran Discount",
  discountDetail: "10% off for military and veteran households.",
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
    { id: "closet", title: "Closet organization", price: "$45/hour" },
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
  rentals: {
    href: "/rentals",
    navLabel: "Tote Rental",
    kicker: "Tote Rental",
    title: "Reusable moving tote rentals",
    lead: "Request reusable moving totes and a dolly from Peacock Cleaners. This is a rental request to Peacock Cleaners. We will follow up to confirm the dates, availability, and price. Nothing is charged on this page.",
    area: "Delivery and pickup are included within the Peacock Cleaners service area: Lynchburg, Forest, Bedford, Amherst, and Madison Heights.",
    priceNote:
      "The price shown is for the rental period you choose. Peacock Cleaners will confirm the dates, availability, and price when we follow up.",
    receivedNote:
      "Your tote rental request was received. Peacock Cleaners will follow up to confirm the dates, availability, and price.",
    homeNote:
      "Moving? Peacock Cleaners rents reusable moving totes with a dolly. Delivery and pickup are included in our service area.",
    homeLink: "See tote rentals",
    addonTitle: "Moving tote rentals",
    addonNote: "A rental request to Peacock Cleaners, separate from cleaning add-ons.",
    periods: [
      { id: "two-week", label: "2-week rental" },
      { id: "four-week", label: "4-week rental" },
    ],
    packages: [
      { id: "studio", name: "Studio", totes: 20, toteLabel: "20 totes + dolly", twoWeek: 95, fourWeek: 115 },
      { id: "one-bed", name: "1-Bedroom", totes: 30, toteLabel: "30 totes + dolly", twoWeek: 125, fourWeek: 149 },
      { id: "two-bed", name: "2-Bedroom", totes: 40, toteLabel: "40 totes + dolly", twoWeek: 159, fourWeek: 189 },
      { id: "three-bed", name: "3-Bedroom", totes: 55, toteLabel: "55 totes + dolly", twoWeek: 199, fourWeek: 239 },
      { id: "four-bed", name: "4-Bedroom", totes: 75, toteLabel: "75 totes + dolly", twoWeek: 249, fourWeek: 299 },
      { id: "five-bed", name: "5-Bedroom", totes: 100, toteLabel: "100 totes + dolly", twoWeek: 309, fourWeek: 369 },
    ],
  },
  partnership: {
    title: "Cleaner Home. Cleaner Air.",
    body: "In partnership with Filter Run LLC, we can put home air filter replacement on a 3- or 6-month schedule. One less household task to remember.",
    href: "https://filterrun.com",
    linkLabel: "filterrun.com",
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
export type RequestType = (typeof brand.requests)[number]["id"];
