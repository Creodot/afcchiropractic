export const site = {
  name: "AFC Physical Medicine & Chiropractic Centers",
  shortName: "AFC Chiropractic",
  url: "https://www.afcchiropractic.com",
  description:
    "Integrated chiropractic care and physical medicine across 9 Phoenix-area clinics. Chiropractors and physician assistants under one roof, most major insurance accepted.",
  foundingYear: 1990,
  phones: {
    newPatients: { label: "480-568-1837", tel: "+14805681837" },
    existingPatients: { label: "480-405-8081", tel: "+14804058081" },
  },
  referralFax: "888-503-3312",
  social: [] as string[],
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Conditions", href: "/conditions" },
  { label: "Locations", href: "/locations" },
  { label: "Our Team", href: "/team" },
  { label: "Insurance", href: "/insurance" },
  { label: "About", href: "/about" },
] as const;

export const firstVisit = [
  {
    title: "Physical exam",
    body: "A hands-on exam with a Doctor of Chiropractic to understand how you move and where it hurts.",
    image: "/photos/exam.jpg",
  },
  {
    title: "Medical consultation",
    body: "A full consultation with one of our medical providers, so both sides of your care start on the same page.",
    image: "/photos/consult.jpg",
  },
  {
    title: "In-house X-rays",
    body: "If they're clinically needed, imaging happens on-site. No second appointment across town.",
    image: "/photos/clinic-floor.jpg",
  },
  {
    title: "Report of findings",
    body: "We walk you through what we found in plain language, including what's likely driving your pain.",
    image: "/photos/front-desk.jpg",
  },
  {
    title: "Your personal plan",
    body: "Treatment recommendations built around your goals, with your benefits verified before you commit.",
    image: "/photos/provider-care.jpg",
  },
] as const;

export const homeFaqs = [
  {
    q: "What conditions can chiropractic care help with?",
    a: "Chiropractic care supports more than back pain. It can improve headaches, sciatica, sports injuries, whiplash, and chronic joint discomfort. By restoring proper spinal alignment, your body functions more efficiently and heals more naturally.",
  },
  {
    q: "How does a physical medicine center differ from a traditional clinic?",
    a: "Unlike a standard clinic, a physical medicine center integrates chiropractic, medical, and holistic treatments. This approach addresses the root cause of your symptoms, not just the pain, and focuses on long-term health and mobility.",
  },
  {
    q: "How quickly will I see results?",
    a: "Some patients notice improvement within the first few visits, while others need more time, depending on their condition. Our goal is both quick relief and long-term recovery, giving you tools for lasting wellness.",
  },
  {
    q: "Do I need a referral to see a chiropractor at AFC?",
    a: "In most cases, you do not need a referral to schedule an appointment with a chiropractor. If you're being treated for a specific medical condition, your primary physician may recommend integrating chiropractic care into your overall treatment plan.",
  },
  {
    q: "Do you accept my insurance?",
    a: "We work with most major insurance providers and plans, including Aetna, BCBS, Cigna, UnitedHealthcare, Medicare and AHCCCS plans. We also accept HSA and FSA, and partner with CareCredit. Our insurance specialist verifies your benefits before treatment so there are no surprises.",
  },
];
