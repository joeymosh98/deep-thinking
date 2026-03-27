/**
 * Structured render-spec types for the TemplateRenderer.
 *
 * Each template variant maps 1:1 to a layout pattern in the existing
 * hand-crafted renderers (statics-photo.tsx, statics-typography.tsx).
 * Zara outputs these specs and TemplateRenderer consumes them —
 * no hand-crafted React code required for new assets.
 */
import type { SocialStatic } from "./types";

/* ─── Color tokens (keys of C from colors.ts + extras) ─── */

export type ColorToken =
  | "purple900" | "purple500" | "purple400" | "purple100" | "purple50"
  | "ivory" | "white" | "dark" | "gray" | "grayLight" | "grayBorder" | "grayRow"
  | "teal" | "tealBg" | "coral" | "coralBg" | "blue" | "blueBg"
  | "green" | "greenBg" | "pink" | "pinkBg" | "amber" | "amberBg"
  | "gold";

/* ─── TextElement — atomic unit of all templates ─── */

export type TextElement = {
  text: string;
  fontSize: number;
  fontWeight: 400 | 500 | 600 | 700 | 800 | 900;
  color: ColorToken | string;
  italic?: boolean;
  uppercase?: boolean;
  letterSpacing?: string;
  lineHeight?: number;
  strikethrough?: boolean;
  marginTop?: number;
  marginBottom?: number;
  maxWidth?: number;
  textAlign?: "left" | "center" | "right";
};

/* ─── Helpers ─── */

export type AmbientGradient = {
  position: string;
  color: string;
  spread: string;
};

export type Divider = {
  width: number;
  height: number;
  color: string;
  marginY: number;
};

export type SubjectPill = {
  label: string;
  bgColor: string;
  textColor: string;
};

/* ═══════════════════════════════════════════
   TEMPLATE VARIANTS
   ═══════════════════════════════════════════ */

/** Full-bleed AI image + vignette + text overlay (S01, S03, S05 pattern) */
export type PhotoOverlaySpec = {
  template: "photo-overlay";
  imageSrc: string;
  imagePrompt: string;
  imageStatus?: "ready" | "failed" | "pending";
  objectPosition?: string;
  vignette: "none" | "subtle" | "medium" | "strong";
  textPosition: "top-left" | "top-center" | "bottom-left" | "bottom-center";
  textBg: "dark-pill" | "light-pill" | "none";
  textLines: TextElement[];
  logoLight?: boolean;
};

/** Big number/stat centered + unit + subtext (S02 pattern) */
export type TypographyStatSpec = {
  template: "typography-stat";
  bg: ColorToken | string;
  ambient?: AmbientGradient;
  stat: TextElement;
  unit: TextElement;
  divider?: Divider;
  subtext?: TextElement;
  logoLight?: boolean;
};

/** Multiple text blocks stacked vertically (S04, S06 pattern) */
export type TypographyStackedSpec = {
  template: "typography-stacked";
  bg: ColorToken | string;
  ambient?: AmbientGradient;
  blocks: TextElement[];
  divider?: Divider;
  belowDivider?: TextElement[];
  pills?: SubjectPill[];
  logoLight?: boolean;
};

/** Centered quote with attribution (S08 pattern) */
export type TypographyQuoteSpec = {
  template: "typography-quote";
  bg: ColorToken | string;
  ambient?: AmbientGradient;
  quoteSegments: {
    text: string;
    color: ColorToken | string;
    italic?: boolean;
    fontSize?: number;
    fontWeight?: number;
  }[];
  divider?: Divider;
  attribution?: TextElement;
  logoLight?: boolean;
};

/** Before/after or confrontational two-block (S10, S12, S14, S20 pattern) */
export type TypographyContrastSpec = {
  template: "typography-contrast";
  bg: ColorToken | string;
  ambient?: AmbientGradient;
  topSection: { label?: TextElement; lines: TextElement[] };
  divider?: Divider;
  bottomSection: { label?: TextElement; lines: TextElement[] };
  logoLight?: boolean;
};

/** Numbered steps or feature cards (carousel page pattern) */
export type TypographyListSpec = {
  template: "typography-list";
  bg: ColorToken | string;
  ambient?: AmbientGradient;
  title?: TextElement;
  items: {
    number?: string;
    numberColor?: ColorToken | string;
    label: string;
    labelColor?: ColorToken | string;
    sublabel?: string;
    sublabelColor?: ColorToken | string;
    bgColor?: string;
  }[];
  layout: "numbered-steps" | "horizontal-cards";
  logoLight?: boolean;
};

/* ─── Union ─── */

export type RenderSpec =
  | PhotoOverlaySpec
  | TypographyStatSpec
  | TypographyStackedSpec
  | TypographyQuoteSpec
  | TypographyContrastSpec
  | TypographyListSpec;

/* ─── Carousel page with render spec ─── */

export type RenderableCarouselPage = {
  pageNumber: number;
  copy: string;
  cta: string;
  visualDirection?: string;
  renderSpec?: RenderSpec;
};

/* ─── Extended SocialStatic with production data ─── */

export type ProducedStatic = Omit<SocialStatic, "pages"> & {
  renderSpec?: RenderSpec;
  pages?: RenderableCarouselPage[];
  imagesReady?: boolean;
};
