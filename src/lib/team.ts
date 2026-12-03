export type Provider = {
  name: string;
  credentials: string;
  role: "Chiropractor" | "Physician Assistant" | "Supervising Physician";
  location?: string; // location slug
  image: string;
  specialty?: string;
};

const p = (
  name: string,
  credentials: string,
  role: Provider["role"],
  location: string | undefined,
  image: string,
  specialty?: string,
): Provider => ({ name, credentials, role, location, image: `/team/${image}`, specialty });

export const team: Provider[] = [
  p("Ryan Sculley", "D.C.", "Chiropractor", "gilbert", "ryan-sculley.jpg"),
  p("Damian Scelfo", "D.C.", "Chiropractor", "gilbert", "damian-scelfo.jpg"),
  p("Isabel “Izzy” Ramirez", "D.C.", "Chiropractor", "gilbert", "isabel-ramirez.jpg"),
  p("Natalie Fahs", "PA-C", "Physician Assistant", "gilbert", "natalie-fahs.webp"),
  p("Katelyn Hannabach", "PA", "Physician Assistant", "gilbert", "katelyn-hannabach.jpg"),

  p("Jace Nybo", "D.C.", "Chiropractor", "east-mesa", "jace-nybo.jpg"),
  p("Bryce Hendy", "D.C.", "Chiropractor", "east-mesa", "bryce-hendy.jpg"),
  p("Joshua Gothelf", "PA-C", "Physician Assistant", "east-mesa", "joshua-gothelf.jpg"),
  p("Kamryn Hinson", "PA-C", "Physician Assistant", "east-mesa", "kamryn-hinson.jpg"),

  p("Petula Gillingham", "D.C.", "Chiropractor", "mesa", "petula-gillingham.jpg"),
  p("Jennifer Forbes", "D.C.", "Chiropractor", "mesa", "jennifer-forbes.jpg"),
  p("Wesley Schrimsher", "D.C.", "Chiropractor", "mesa", "wesley-schrimsher.jpg"),
  p("Gianni Moshero", "PA-C", "Physician Assistant", "mesa", "gianni-moshero.jpg"),
  p("Linzie Gaddie", "PA-C", "Physician Assistant", "mesa", "linzie-gaddie.jpg"),

  p("Benjamin Glasman", "D.C.", "Chiropractor", "tempe-chandler", "benjamin-glasman.jpg"),
  p("Zachary Bartlett", "PA-C", "Physician Assistant", "tempe-chandler", "zachary-bartlett.jpg"),

  p("Jessica Turner López", "D.C.", "Chiropractor", "surprise", "jessica-turner-lopez.jpg"),
  p("Victoria Hall", "D.C.", "Chiropractor", "surprise", "victoria-hall.jpg"),
  p("Vanessa Olds", "PA", "Physician Assistant", "surprise", "vanessa-olds.jpg"),
  p("Christine O. Briones", "PA-C", "Physician Assistant", "surprise", "christine-briones.jpg"),

  p("Paul Dickerson", "D.C.", "Chiropractor", "peoria", "paul-dickerson.jpg"),
  p("Bianca Leung", "PA-C, RD", "Physician Assistant", "peoria", "bianca-leung.jpg"),

  p("Louis Bock", "D.C.", "Chiropractor", "san-tan-valley", "louis-bock.jpg"),
  p("Carson Church", "D.C.", "Chiropractor", "san-tan-valley", "carson-church.jpg"),
  p("Mariam Hanna", "PA-C", "Physician Assistant", "san-tan-valley", "mariam-hanna.jpg"),

  p("Jennifer Bush", "D.C.", "Chiropractor", "desert-ridge", "jennifer-bush.jpg"),
  p("Mario Portillo", "D.C.", "Chiropractor", "desert-ridge", "mario-portillo.jpg"),
  p("Joel Newberg", "D.C.", "Chiropractor", "desert-ridge", "joel-newberg.jpg"),
  p("Connor Gorman", "PA-C", "Physician Assistant", "desert-ridge", "connor-gorman.jpg"),
  p("Emelia Pearlman", "PA-C", "Physician Assistant", "desert-ridge", "emelia-pearlman.jpg"),

  p("Addison Knutson", "D.C.", "Chiropractor", "phoenix", "addison-knutson.webp"),
  p("Erica Vice", "PA-C", "Physician Assistant", "phoenix", "erica-vice.jpg"),
  p("John Ham", "PA-C", "Physician Assistant", "phoenix", "john-ham.jpg"),
];

export const supervisingPhysicians: Provider[] = [
  p("Kevin W. Turner", "MD", "Supervising Physician", undefined, "kevin-turner.jpg", "Family Medicine"),
  p("Paul Laven", "DO", "Supervising Physician", undefined, "paul-laven.jpg", "Family Medicine"),
  p("Janet Pragit", "DO", "Supervising Physician", undefined, "janet-pragit.jpg", "Primary Care"),
];

export const teamAt = (slug: string) => team.filter((m) => m.location === slug);
