export type Persona = "dj" | "dev" | "tech";

export const PERSONAS: Persona[] = ["dj", "dev", "tech"];

export const WHATSAPP_NUMBER = "2348139438889";
export const WHATSAPP_DISPLAY = "+234 813 943 8889";
export const EMAIL = "djsolex8@gmail.com";

export const P = {
  dj: {
    label: "DJ",
    accent: "#3355FF",
    accentRgb: "51,85,255",
    bg: "#09090f",
    tagline: "The best mixes, \nalways shutting down.",
    sub: "Sound architect. Craft curator. Radio, clubs, lounges and private events across Jos and beyond.",
    ctaLabel: "Book a Set",
    ticker: [
      "R&B",
      "POP",
      "HIP-HOP",
      "RAP",
      "GOSPEL",
      "AFROBEATS",
      "AMAPIANO",
      "DANCEHALL",
      "MIXCLOUD",
      "LIVE SETS",
      "BOOKINGS",
      "COLLABS",
    ],
    heroImg:
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1400&h=900&fit=crop&auto=format",
    workLabel: "Sets & Events",
    contactLine: "Book the set.",
    openTo: "Bookings · Collabs",
  },
  dev: {
    label: "Dev",
    accent: "#00D96A",
    accentRgb: "0,217,106",
    bg: "#060e09",
    tagline: "I build systems\nthat actually work.",
    sub: "Diploma in Computer Software Engineering. Web developer. Problem-driven.",
    ctaLabel: "Start a Project",
    ticker: [
      "PYTHON",
      "HTML",
      "CSS",
      "JAVASCRIPT",
      "DJANGO",
      "JAVA",
      "MONGODB",
      "OPEN TO ROLES",
    ],
    heroImg:
      "https://images.unsplash.com/photo-1520583457224-aee11bad5112?w=1400&h=900&fit=crop&auto=format",
    workLabel: "Projects",
    contactLine: "Build together.",
    openTo: "Freelance · Projects",
  },
  tech: {
    label: "Tech",
    accent: "#FF7A00",
    accentRgb: "255,122,0",
    bg: "#0e0803",
    tagline: "If it's broken,\nI'll fix it. Simple.",
    sub: "Phones, laptops, desktops. Fast turnaround. Honest pricing.",
    ctaLabel: "Get a Quote",
    ticker: [
      "SYSTEM INSTALLATION",
      "SYSTEM MAINTENANCE",
      "PHONE REPAIRS",
      "PHONE FLASHING",
      "SCREEN REPAIR",
      "BATTERY SWAP",
      "LOCK SCREEN BYPASS",
      "NETWORK DIAGNOSTICS",
      "DJ SERVICES",
      "IOS",
      "ANDROID",
      "WINDOWS",
    ],
    heroImg:
      "https://images.unsplash.com/photo-1550041473-d296a3a8a18a?w=1400&h=900&fit=crop&auto=format",
    workLabel: "Services",
    contactLine: "Fix it today.",
    openTo: "Repair enquiries · Quotes",
  },
} satisfies Record<Persona, unknown>;

export type PersonaConfig = (typeof P)[Persona];

export type WorkItem = {
  n: string;
  title: string;
  meta: string;
  desc: string;
  link?: string;
};

export const WORK: Record<Persona, WorkItem[]> = {
  dj: [
    {
      n: "01",
      title: "Rock FM 98.9",
      meta: "Radio · Jos",
      desc: "On-air sets spanning R&B, Afrobeats, Amapiano, and more.",
    },
    {
      n: "02",
      title: "Crest Hotel",
      meta: "Live event",
      desc: "Curated playlists and high-energy sets for guests and events.",
    },
    {
      n: "03",
      title: "Elim Suite",
      meta: "Live event",
      desc: "Full-night DJ coverage — reading the room and keeping the vibe right.",
    },
    {
      n: "04",
      title: "Spoons Sensation",
      meta: "Live event",
      desc: "Club and lounge sets across Hip-Hop, Dancehall, and Pop.",
    },
    {
      n: "05",
      title: "Kings and Queens",
      meta: "Live event",
      desc: "Event DJ sets built around crowd energy and genre-blended transitions.",
    },
    {
      n: "06",
      title: "C-Vibes Lounge",
      meta: "Live event",
      desc: "Lounge sessions with Gospel, R&B, and Afrobeats in the mix.",
    },
  ],
  dev: [
    {
      n: "01",
      title: "Deejay Solex Site",
      meta: "Live site",
      desc: "Personal DJ portfolio and booking site — built and deployed on Vercel.",
      link: "https://deejay-solex-site.vercel.app/",
    },
    {
      n: "02",
      title: "Ritty's Palace",
      meta: "Live site",
      desc: "Business website designed and built from scratch — live and deployed.",
      link: "https://rittys-palace.vercel.app/",
    },
    {
      n: "03",
      title: "More on GitHub",
      meta: "Open source",
      desc: "Additional projects and code samples on my GitHub profile.",
      link: "https://github.com/djsolex8-art",
    },
  ],
  tech: [
    {
      n: "01",
      title: "Calibrator Separation from Screen",
      meta: "Display repair",
      desc: "Separated a faulty calibrator from the screen without damaging the display assembly.",
    },
    {
      n: "02",
      title: "Bricked Phone Recovery",
      meta: "Firmware / flashing",
      desc: "Recovered a fully bricked device through flashing and firmware restoration.",
    },
    {
      n: "03",
      title: "Lock Screen Bypass",
      meta: "Software repair",
      desc: "Bypassed a locked screen and restored device access for the owner.",
    },
    {
      n: "04",
      title: "Faulty Network Card",
      meta: "Hardware diagnostics",
      desc: "Diagnosed intermittent connectivity down to a faulty network card.",
    },
    {
      n: "05",
      title: "System Installation & Maintenance",
      meta: "PC services",
      desc: "Clean OS installs, driver setup, and ongoing system maintenance for clients.",
    },
  ],
};

export const STATS: Record<Persona, { n: string; label: string }[]> = {
  dj: [
    { n: "4+", label: "Years DJing" },
    { n: "6+", label: "Venues & Stations" },
    { n: "8", label: "Genres in rotation" },
  ],
  dev: [
    { n: "3", label: "Live projects" },
    { n: "7", label: "Languages & tools" },
    { n: "1", label: "Cloud cert (Huawei)" },
  ],
  tech: [
    { n: "50+", label: "Devices fixed" },
    { n: "3", label: "Platforms · iOS / Android / Win" },
    { n: "4+", label: "Years experience" },
  ],
};

export const SERVICES: Record<Persona | "other", string[]> = {
  dj: ["Event / Party set", "Club / Lounge set", "Wedding", "Radio / Collab"],
  dev: ["Website", "Web app", "Fix / maintain a site"],
  tech: [
    "Phone repair",
    "Screen / battery",
    "Flashing / unlock",
    "PC install / maintenance",
    "Network issue",
  ],
  other: ["Something else"],
};

export const CERTS = [
  {
    year: "—",
    title: "Diploma in Computer Software Engineering",
    org: "Software Engineering",
    flag: true,
  },
  {
    year: "2024",
    title: "HCIA-Cloud Computing V5.5",
    org: "Huawei Certified Associate",
    flag: false,
  },
];

export const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/solomon-caleb" },
  { label: "Instagram", href: "https://instagram.com/officialdjsolex24" },
  { label: "Facebook", href: "https://www.facebook.com/solomon.caleb1" },
  { label: "TikTok", href: "https://tiktok.com/@deejaysolex24" },
  { label: "X", href: "https://twitter.com/djsolex24" },
  { label: "Snapchat", href: "https://snapchat.com/add/djsolex24" },
  { label: "Mixcloud", href: "https://www.mixcloud.com/DeejaySolex/" },
  { label: "GitHub", href: "https://github.com/djsolex8-art" },
];
