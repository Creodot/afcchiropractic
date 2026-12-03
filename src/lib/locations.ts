export type DayCode = "Mo" | "Tu" | "We" | "Th" | "Fr" | "Sa" | "Su";
export type HoursBlock = { days: DayCode[]; ranges: [string, string][] };

export type Location = {
  slug: string;
  name: string;
  city: string;
  /** Short area label used in headings, e.g. "Tempe–Chandler" */
  area: string;
  region: "East Valley" | "West Valley" | "Central & North Phoenix";
  street: string;
  locality: string;
  postalCode: string;
  phone: { label: string; tel: string };
  fax: string;
  email: string;
  hours: HoursBlock[];
  services: string[];
  intro: string;
  image: string;
  extra?: string;
  reservedParking?: boolean;
  oldPath: string;
};

const core = [
  "chiropractic-care",
  "physical-rehabilitation",
  "medical-modalities",
  "sports-medicine",
  "accident-injury",
  "trigger-point-therapy",
];

export const locations: Location[] = [
  {
    slug: "gilbert",
    name: "Gilbert",
    city: "Gilbert",
    area: "Gilbert",
    region: "East Valley",
    street: "3011 S Lindsay Rd #101",
    locality: "Gilbert",
    postalCode: "85295",
    phone: { label: "480-726-2500", tel: "+14807262500" },
    fax: "480-726-2131",
    email: "afcgilbert@gmail.com",
    hours: [
      { days: ["Mo", "We"], ranges: [["07:00", "13:00"], ["15:00", "18:30"]] },
      { days: ["Tu"], ranges: [["13:00", "17:30"]] },
      { days: ["Th"], ranges: [["07:00", "11:00"], ["14:00", "18:00"]] },
      { days: ["Fr"], ranges: [["07:00", "14:00"]] },
    ],
    services: core,
    intro:
      "AFC Gilbert brings together chiropractic care, physical medicine, and supportive services to help patients address pain and movement limitations, with coordinated care and practical guidance for injuries and musculoskeletal concerns.",
    image: "/photos/chiro-adjust-2.jpg",
    oldPath: "/gilbert-clinic.html",
  },
  {
    slug: "desert-ridge",
    name: "Desert Ridge",
    city: "Phoenix",
    area: "Desert Ridge",
    region: "Central & North Phoenix",
    street: "20860 N Tatum Blvd #290",
    locality: "Phoenix",
    postalCode: "85050",
    phone: { label: "480-726-2308", tel: "+14807262308" },
    fax: "480-563-2371",
    email: "afcdesertridge@gmail.com",
    hours: [
      { days: ["Mo", "We", "Th"], ranges: [["07:00", "12:00"], ["14:00", "18:00"]] },
      { days: ["Tu"], ranges: [["13:00", "18:00"]] },
      { days: ["Fr"], ranges: [["07:00", "13:00"]] },
    ],
    services: [...core, "laser-therapy"],
    intro:
      "AFC Desert Ridge provides an integrated approach to musculoskeletal health, pain management, and rehabilitation, and is our only clinic offering advanced laser therapy with the Zimmer Opton Pro.",
    image: "/photos/rehab-band.jpg",
    extra: "Only AFC clinic with Zimmer Opton Pro laser therapy",
    oldPath: "/desert-ridge-clinic.html",
  },
  {
    slug: "east-mesa",
    name: "East Mesa",
    city: "Mesa",
    area: "East Mesa",
    region: "East Valley",
    street: "2919 S Ellsworth Rd STE 111",
    locality: "Mesa",
    postalCode: "85212",
    phone: { label: "480-354-8222", tel: "+14803548222" },
    fax: "480-590-4375",
    email: "afceastmesa@gmail.com",
    hours: [
      { days: ["Mo", "We", "Th"], ranges: [["09:00", "13:00"], ["15:00", "18:30"]] },
      { days: ["Tu"], ranges: [["13:00", "17:30"]] },
      { days: ["Fr"], ranges: [["08:00", "13:00"]] },
    ],
    services: [
      "chiropractic-care",
      "allergy-testing",
      "physical-rehabilitation",
      "medical-modalities",
      "accident-injury",
      "sports-medicine",
    ],
    intro:
      "AFC East Mesa offers an integrated approach to chiropractic care, physical medicine, and musculoskeletal health — including allergy testing and solutions on-site.",
    image: "/photos/team-candid.jpg",
    oldPath: "/east-mesa-clinic.html",
  },
  {
    slug: "mesa",
    name: "Mesa",
    city: "Mesa",
    area: "Mesa",
    region: "East Valley",
    street: "3130 E Baseline Rd STE 107",
    locality: "Mesa",
    postalCode: "85204",
    phone: { label: "480-345-1980", tel: "+14803451980" },
    fax: "480-926-1721",
    email: "afcmesa@gmail.com",
    reservedParking: false,
    hours: [
      { days: ["Mo", "We", "Th"], ranges: [["09:00", "12:30"], ["15:00", "18:30"]] },
      { days: ["Tu"], ranges: [["13:00", "17:30"]] },
      { days: ["Fr"], ranges: [["08:00", "12:30"]] },
    ],
    services: core,
    intro:
      "AFC Mesa offers chiropractic care and physical medicine to help patients address musculoskeletal discomfort, movement limitations, and injury-related concerns.",
    image: "/photos/afc-mesa-staff-ben.jpg",
    oldPath: "/mesa-clinic.html",
  },
  {
    slug: "peoria",
    name: "Peoria",
    city: "Peoria",
    area: "Peoria",
    region: "West Valley",
    street: "15256 N 75th Ave Suite 360",
    locality: "Peoria",
    postalCode: "85381",
    phone: { label: "623-486-2424", tel: "+16234862424" },
    fax: "623-486-4324",
    email: "afcpeoria@gmail.com",
    hours: [{ days: ["Mo", "Tu", "We", "Th"], ranges: [["08:00", "12:30"], ["13:30", "18:00"]] }],
    services: core,
    intro:
      "AFC Peoria offers an integrated approach to chiropractic care, physical medicine, and injury-related concerns, including sports injury support for strains, joint discomfort, and mobility issues.",
    image: "/photos/afc-peoria-pt-exercise.jpg",
    oldPath: "/peoria-clinic.html",
  },
  {
    slug: "phoenix",
    name: "Phoenix",
    city: "Phoenix",
    area: "Phoenix",
    region: "Central & North Phoenix",
    street: "1277 E Missouri Ave Ste 101A",
    locality: "Phoenix",
    postalCode: "85014",
    phone: { label: "602-296-4060", tel: "+16022964060" },
    fax: "602-296-4146",
    email: "afcphx@gmail.com",
    hours: [
      { days: ["Mo", "We", "Th"], ranges: [["08:30", "12:30"], ["14:00", "18:30"]] },
      { days: ["Tu"], ranges: [["14:00", "18:30"]] },
      { days: ["Fr"], ranges: [["08:00", "12:30"]] },
    ],
    services: core,
    intro:
      "AFC Phoenix provides an integrated approach to musculoskeletal health, pain management, and rehabilitation, bringing chiropractic and medical expertise together under one roof.",
    image: "/photos/chiro-shoulder.jpg",
    oldPath: "/phoenix-clinic.html",
  },
  {
    slug: "san-tan-valley",
    name: "San Tan Valley",
    city: "San Tan Valley",
    area: "San Tan Valley",
    region: "East Valley",
    street: "270 E Hunt Hwy #A2",
    locality: "San Tan Valley",
    postalCode: "85143",
    phone: { label: "480-882-2222", tel: "+14808822222" },
    fax: "480-882-2220",
    email: "afcsantan@gmail.com",
    hours: [
      { days: ["Mo", "We", "Th"], ranges: [["09:00", "13:00"], ["15:00", "18:30"]] },
      { days: ["Tu"], ranges: [["13:00", "17:30"]] },
      { days: ["Fr"], ranges: [["09:00", "12:30"]] },
    ],
    services: [
      "chiropractic-care",
      "trigger-point-therapy",
      "accident-injury",
      "sports-medicine",
      "nutrition-detox",
    ],
    intro:
      "AFC San Tan Valley offers an integrated approach to chiropractic care, physical medicine, and injury-related concerns, plus medically guided nutrition and detox programs.",
    image: "/photos/rehab-stretch.jpg",
    oldPath: "/san-tan-valley-clinic.html",
  },
  {
    slug: "surprise",
    name: "Surprise",
    city: "Surprise",
    area: "Surprise",
    region: "West Valley",
    street: "14239 W Bell Rd Ste 108",
    locality: "Surprise",
    postalCode: "85374",
    phone: { label: "623-248-4283", tel: "+16232484283" },
    fax: "623-440-4255",
    email: "afcsurprise@gmail.com",
    hours: [
      { days: ["Mo", "We", "Th"], ranges: [["09:00", "12:30"], ["14:00", "18:00"]] },
      { days: ["Tu"], ranges: [["13:00", "18:00"]] },
      { days: ["Fr"], ranges: [["09:00", "13:00"]] },
    ],
    services: core,
    intro:
      "AFC Surprise offers an integrated approach to chiropractic care, physical medicine, and injury-related concerns for patients with pain, mobility limitations, sports injuries, and accident-related concerns.",
    image: "/photos/provider-care.jpg",
    oldPath: "/surprise-clinic.html",
  },
  {
    slug: "tempe-chandler",
    name: "Tempe–Chandler",
    city: "Tempe",
    area: "Tempe–Chandler",
    region: "East Valley",
    street: "2145 E Warner Rd Ste 104",
    locality: "Tempe",
    postalCode: "85284",
    phone: { label: "480-664-9443", tel: "+14806649443" },
    fax: "480-664-9378",
    email: "afctempe@gmail.com",
    hours: [
      { days: ["Mo", "We", "Th"], ranges: [["08:30", "12:30"], ["14:30", "18:30"]] },
      { days: ["Tu"], ranges: [["14:00", "18:30"]] },
      { days: ["Fr"], ranges: [["08:00", "13:00"]] },
    ],
    services: core,
    intro:
      "AFC Tempe–Chandler offers an integrated approach to chiropractic care, physical medicine, and injury-related concerns, evaluating your symptoms, lifestyle, and goals.",
    image: "/photos/chiro-adjust-3.jpg",
    oldPath: "/tempe--chandler-clinic.html",
  },
];

export const getLocation = (slug: string) => locations.find((l) => l.slug === slug);

export const dayOrder: DayCode[] = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
export const dayNames: Record<DayCode, string> = {
  Mo: "Monday",
  Tu: "Tuesday",
  We: "Wednesday",
  Th: "Thursday",
  Fr: "Friday",
  Sa: "Saturday",
  Su: "Sunday",
};

export function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hr = h % 12 === 0 ? 12 : h % 12;
  return m === 0 ? `${hr}${suffix}` : `${hr}:${String(m).padStart(2, "0")}${suffix}`;
}

/** One row per weekday, Monday–Friday plus weekend, in display order. */
export function weeklyHours(loc: Location) {
  return dayOrder.map((d) => {
    const block = loc.hours.find((b) => b.days.includes(d));
    return {
      day: d,
      name: dayNames[d],
      ranges: block?.ranges ?? [],
      label: block
        ? block.ranges.map(([a, b]) => `${formatTime(a)} – ${formatTime(b)}`).join(", ")
        : "Closed",
    };
  });
}

export const fullAddress = (l: Location) => `${l.street}, ${l.locality}, AZ ${l.postalCode}`;
export const mapsUrl = (l: Location) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `AFC Physical Medicine & Chiropractic ${fullAddress(l)}`,
  )}`;
