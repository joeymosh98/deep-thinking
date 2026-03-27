import React from "react";
export { TemplateRenderer } from "./TemplateRenderer";
export { MockResource, MockChatGPT, AdCTA } from "./ad-shared";
import { triedChatgptRenderers } from "./ads-tried-chatgpt";
import { timePoorRenderers } from "./ads-time-poor";
import { discoveringAiRenderers } from "./ads-discovering-ai";
import { brandAnthemRenderers } from "./ads-brand-anthem";
import { photoStaticRenderers } from "./statics-photo";
import { typographyStaticRenderers } from "./statics-typography";
import { carouselStaticRenderers } from "./statics-carousel";

export const adRenderers: Record<string, () => React.ReactNode> = {
  ...triedChatgptRenderers,
  ...timePoorRenderers,
  ...discoveringAiRenderers,
  ...brandAnthemRenderers,
};

export const staticRenderers: Record<string, () => React.JSX.Element> = {
  ...photoStaticRenderers,
  ...typographyStaticRenderers,
};

export const carouselRenderers: Record<string, () => React.JSX.Element[]> = {
  ...carouselStaticRenderers,
};
