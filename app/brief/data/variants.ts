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
  { number: "01", title: "Hero + PLG form" },
  { number: "02", title: "Empathy / Problem" },
  { number: "03", title: "How it works" },
  { number: "04", title: "Resource showcase" },
  { number: "05", title: "The comparison" },
  { number: "06", title: "Subject expansion" },
  { number: "07", title: "Pricing" },
  { number: "08", title: "Final CTA" },
];
