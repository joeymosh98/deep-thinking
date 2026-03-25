import { Variant, LandingSection } from "../lib/types";

export const variants: Variant[] = [
  {
    id: "A",
    route: "/",
    name: "Original — Prompt Bar",
    desc: "Interactive prompt bar hero with typewriter questions. PLG through free-text input. Social proof bar below fold.",
    status: "live",
  },
  {
    id: "B",
    route: "/b",
    name: "Resource Buttons",
    desc: "Resource type button grid replacing the prompt bar. Direct selection of what to create. Same section structure as A.",
    status: "live",
  },
  {
    id: "C",
    route: "/c",
    name: "Bold Teacher-First",
    desc: "Typography-led hero with strong positioning. 'Built for teachers. Not adapted from ChatGPT.' Simplified section flow.",
    status: "live",
  },
  {
    id: "D",
    route: "/d",
    name: "Animated Resource Cards",
    desc: "Rolling showcase animation with resource-type cards as primary CTA. Preview animations on hover/active. Low-friction modal.",
    status: "live",
  },
];

export const landingSections: LandingSection[] = [
  { n: "01", t: "Hero + PLG form" },
  { n: "02", t: "Empathy / Problem" },
  { n: "03", t: "How it works" },
  { n: "04", t: "Resource showcase" },
  { n: "05", t: "The comparison" },
  { n: "06", t: "Subject expansion" },
  { n: "07", t: "Pricing" },
  { n: "08", t: "Final CTA" },
];
