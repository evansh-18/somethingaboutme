import { vertical, type Gradient } from "./color";

export type Tone = "hero" | "earth" | "water" | "wind" | "gold" | "horizon" | "dusk";

export const INK: Record<Tone, string> = {
  hero: "#f4f7fb",
  earth: "#2a1209",
  water: "#ecf4ee",
  wind: "#1c2630",
  gold: "#e0b159",
  horizon: "#ffecd2",
  dusk: "#f3e6d4",
};

export type Art =
  | "haveli"
  | "chat"
  | "trophy"
  | "dunes"
  | "boat"
  | "phone-wave"
  | "lighthouse"
  | "curl"
  | "skyline"
  | "phone-code"
  | "stack"
  | "kite"
  | "nodes"
  | "apps"
  | "rocket"
  | "crane"
  | "sun"
  | "road"
  | "feather-wave";

export type Beat = {
  kicker: string;
  lines: string[];
  art?: Art;
};

export type SideLabel = { label: string; x: string };

export type Section = {
  id: string;
  kind: "story" | "closing";
  index?: string;
  vertical: string;
  eyebrow: string;
  title: string[];
  tagline?: string;
  left: string;
  mid?: SideLabel;
  rights?: SideLabel[];
  tone: Tone;
  gradient: Gradient;
  plate?: string;
  edgeSrc?: string;
  dots?: boolean;
  arch?: boolean;
  portrait?: boolean;
  facts?: { label: string; value: string }[];
  beats: Beat[];
  hint: "portfolio" | "scroll";
};

const hero = {
  tl: [7, 58, 105],
  tr: [37, 76, 119],
  bl: [62, 139, 219],
  br: [139, 176, 229],
} as Gradient;

export const sections: Section[] = [
  {
    id: "hero",
    kind: "story",
    vertical: "Unwritten",
    eyebrow: "The Maverick of the Unwritten",
    title: ["Devansh", "Indoriya"],
    tagline: "Some roads are planned. His was carried.",
    left: "Origin",
    rights: [
      { label: "Waves", x: "70%" },
      { label: "Tresra", x: "88%" },
    ],
    tone: "hero",
    gradient: hero,
    portrait: true,
    beats: [],
    hint: "portfolio",
  },
  {
    id: "rajasthan",
    kind: "story",
    index: "01",
    vertical: "Beginning",
    eyebrow: "Where it begins",
    title: ["Rajasthan"],
    left: "Earth",
    mid: { label: "Pilani", x: "44%" },
    tone: "earth",
    gradient: vertical([237, 193, 133], [210, 131, 69]),
    arch: true,
    dots: true,
    facts: [
      { label: "College", value: "BKBIET Pilani" },
      { label: "First build", value: "Real-time chat" },
      { label: "CGPA", value: "7.5" },
    ],
    beats: [
      {
        kicker: "Study",
        lines: [
          "Everything started in Pilani.",
          "B. K. Birla Institute of Engineering and Technology.",
          "B.Tech in Computer Science and Engineering.",
        ],
        art: "haveli",
      },
      {
        kicker: "Project",
        lines: [
          "Then came a Real-Time Communication System.",
          "It worked, and it went unrecognized.",
          "The building went on anyway.",
        ],
        art: "chat",
      },
      {
        kicker: "Achievement",
        lines: ["Then Smart India Hackathon 2023.", "A place among the finalists."],
        art: "trophy",
      },
      {
        kicker: "Closer",
        lines: [
          "College ended.",
          "The habit stayed.",
          "Make the thing, even when no one is looking.",
        ],
        art: "dunes",
      },
    ],
    hint: "scroll",
  },
  {
    id: "waves",
    kind: "story",
    index: "02",
    vertical: "His waves",
    eyebrow: "His waves",
    title: ["Waves"],
    left: "Water",
    mid: { label: "Helthetic", x: "44%" },
    tone: "water",
    gradient: vertical([46, 122, 128], [8, 42, 52]),
    plate: "/waves-art.svg",
    edgeSrc: "/waves-edge.svg",
    beats: [
      {
        kicker: "Arrival",
        lines: [
          "In February 2025, his wave took me to Helthetic Lifestyle, and a new chapter opened with the current.",
        ],
        art: "boat",
      },
      {
        kicker: "The app",
        lines: [
          "The work there was to build the whole app from end to end, side by side with the team.",
        ],
        art: "phone-wave",
      },
      {
        kicker: "The lead",
        lines: ["Then I became team lead, and carried that work with more responsibility."],
        art: "lighthouse",
      },
      {
        kicker: "Closer",
        lines: [
          "In August 2025, the journey at Helthetic came to an end, but the wave kept moving.",
        ],
        art: "curl",
      },
    ],
    hint: "scroll",
  },
  {
    id: "wind",
    kind: "story",
    index: "03",
    vertical: "Breeze",
    eyebrow: "The stronger breeze",
    title: ["Bengaluru"],
    left: "Wind",
    mid: { label: "Creddinv", x: "44%" },
    tone: "wind",
    gradient: vertical([212, 223, 232], [152, 174, 193]),
    plate: "/wind-art.svg",
    edgeSrc: "/wind-edge.svg",
    beats: [
      {
        kicker: "Arrival",
        lines: ["In September 2025, a stronger breeze took me to Bengaluru, to Creddinv."],
        art: "skyline",
      },
      {
        kicker: "The role",
        lines: [
          "In December 2025, I became a Mobile Application Developer, and I am still working there.",
        ],
        art: "phone-code",
      },
      {
        kicker: "The craft",
        lines: [
          "The mobile app went further, and then the work opened into the backend, and into full stack.",
        ],
        art: "stack",
      },
      {
        kicker: "Closer",
        lines: ["The breeze carried the story onward."],
        art: "kite",
      },
    ],
    hint: "scroll",
  },
  {
    id: "tresra",
    kind: "story",
    index: "04",
    vertical: "Build",
    eyebrow: "The build",
    title: ["Tresra"],
    left: "System",
    mid: { label: "Product", x: "42%" },
    tone: "gold",
    gradient: vertical([16, 17, 21], [58, 42, 28]),
    plate: "/tresra-art.svg",
    edgeSrc: "/tresra-edge.svg",
    beats: [
      {
        kicker: "The start",
        lines: ["In January 2026, Tresra began, with a team of five."],
        art: "nodes",
      },
      {
        kicker: "The system",
        lines: ["Four applications, one system for beauty and wellness shops."],
        art: "apps",
      },
      {
        kicker: "The launch",
        lines: ["The first launch came in September 2026."],
        art: "rocket",
      },
      {
        kicker: "Closer",
        lines: ["The build is still going."],
        art: "crane",
      },
    ],
    hint: "scroll",
  },
  {
    id: "horizon",
    kind: "story",
    index: "05",
    vertical: "Moving",
    eyebrow: "Still moving",
    title: ["Horizon"],
    left: "Open",
    mid: { label: "Ahead", x: "44%" },
    tone: "horizon",
    gradient: vertical([150, 40, 14], [228, 106, 32]),
    plate: "/horizon-aura.svg",
    edgeSrc: "/horizon-edge.svg",
    beats: [
      { kicker: "Ahead", lines: ["No ending is written."], art: "sun" },
      { kicker: "Moving", lines: ["Still moving."], art: "road" },
      { kicker: "His waves", lines: ["Following his waves."], art: "feather-wave" },
    ],
    hint: "scroll",
  },
  {
    id: "closing",
    kind: "closing",
    vertical: "End",
    eyebrow: "The next chapter",
    title: ["Let's build", "the unwritten"],
    left: "Close",
    tone: "dusk",
    gradient: vertical([46, 16, 14], [12, 8, 16]),
    beats: [],
    hint: "scroll",
  },
];

export const TOTAL = "05";
