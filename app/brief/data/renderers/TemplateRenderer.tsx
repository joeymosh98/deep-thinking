"use client";

import React from "react";
import { C } from "../../lib/colors";
import { Logo } from "./static-shared";
import type {
  RenderSpec,
  TextElement,
  AmbientGradient,
  Divider,
  ColorToken,
  PhotoOverlaySpec,
  TypographyStatSpec,
  TypographyStackedSpec,
  TypographyQuoteSpec,
  TypographyContrastSpec,
  TypographyListSpec,
  SubjectPill,
} from "../../lib/render-spec-types";

/* ─── Error boundary — prevents one broken spec from crashing the grid ─── */

class SpecErrorBoundary extends React.Component<
  { children: React.ReactNode; specId?: string },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null };
  static getDerivedStateFromError(error: Error) { return { error }; }
  render() {
    if (this.state.error) {
      return (
        <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#1a0a2e", padding: 20, gap: 8 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "#ef4444", textTransform: "uppercase", letterSpacing: "0.08em" }}>Render failed</div>
          <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", textAlign: "center", maxWidth: "80%", lineHeight: 1.4 }}>{this.state.error.message}</div>
        </div>
      );
    }
    return this.props.children;
  }
}

/* ─── Known templates — for validation ─── */

const KNOWN_TEMPLATES = new Set([
  "photo-overlay", "typography-stat", "typography-stacked",
  "typography-quote", "typography-contrast", "typography-list",
]);

/* ─── Color token resolver ─── */

const TOKEN_MAP: Record<string, string> = {
  ...C,
  gold: "#FFC700",
};

function rc(c: ColorToken | string): string {
  return TOKEN_MAP[c] ?? c;
}

/* ─── Shared constants ─── */

const FONT = "'Satoshi', Arial, sans-serif";

const BASE: React.CSSProperties = {
  width: "100%", height: "100%", position: "relative",
  overflow: "hidden", fontFamily: FONT,
};

const FLEX_CENTER: React.CSSProperties = {
  ...BASE,
  display: "flex", flexDirection: "column",
  alignItems: "center", justifyContent: "center",
  padding: 20,
};

/* ─── Shared sub-renderers ─── */

function RText({ el, k }: { el: TextElement; k?: string }) {
  return (
    <div key={k} style={{
      fontSize: el.fontSize,
      fontWeight: el.fontWeight,
      color: rc(el.color),
      fontStyle: el.italic ? "italic" : undefined,
      textTransform: el.uppercase ? "uppercase" : undefined,
      letterSpacing: el.letterSpacing,
      lineHeight: el.lineHeight,
      marginTop: el.marginTop,
      marginBottom: el.marginBottom,
      maxWidth: el.maxWidth,
      textAlign: el.textAlign ?? "center",
      position: "relative",
      zIndex: 1,
    }}>
      {el.strikethrough && (
        <div style={{
          position: "absolute", top: "50%", left: -4, right: -4,
          height: 1.5, background: "rgba(255,255,255,0.3)",
        }} />
      )}
      {el.text}
    </div>
  );
}

function Ambient({ g }: { g: AmbientGradient }) {
  return (
    <div style={{
      position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
      background: `radial-gradient(ellipse at ${g.position}, ${g.color} 0%, transparent ${g.spread})`,
    }} />
  );
}

function Div({ d }: { d: Divider }) {
  return (
    <div style={{
      width: d.width, height: d.height,
      background: d.color, margin: `${d.marginY}px 0`, zIndex: 1,
    }} />
  );
}

function Pills({ items }: { items: SubjectPill[] }) {
  return (
    <div style={{ display: "flex", gap: 8, marginTop: 18, zIndex: 1, flexWrap: "wrap", justifyContent: "center" }}>
      {items.map((p, i) => (
        <div key={i} style={{
          background: p.bgColor, padding: "5px 12px", borderRadius: 8,
          fontSize: 10, fontWeight: 600, color: p.textColor,
        }}>
          {p.label}
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════
   TEMPLATE IMPLEMENTATIONS
   ═══════════════════════════════════════════ */

const VIGNETTE: Record<string, string> = {
  none: "none",
  subtle: "inset 0 0 60px 15px rgba(0,0,0,0.15)",
  medium: "inset 0 0 80px 25px rgba(0,0,0,0.3)",
  strong: "inset 0 0 80px 30px rgba(0,0,0,0.4)",
};

const TEXT_POS: Record<string, React.CSSProperties> = {
  "top-left":      { top: 16, left: 16, maxWidth: "75%" },
  "top-center":    { top: 0, left: 0, right: 0, padding: "14px 14px 12px", textAlign: "center" as const },
  "bottom-left":   { bottom: 16, left: 14, maxWidth: "80%" },
  "bottom-center": { bottom: 16, left: "50%", transform: "translateX(-50%)", maxWidth: "80%", textAlign: "center" },
};

const TEXT_BG: Record<string, React.CSSProperties> = {
  "dark-pill":  { background: "rgba(0,0,0,0.45)", padding: "6px 10px", borderRadius: 6 },
  "light-pill": { background: "rgba(255,255,255,0.88)", padding: "8px 12px", borderRadius: 8, backdropFilter: "blur(8px)" },
  "none":       {},
};

function PhotoOverlay({ s }: { s: PhotoOverlaySpec }) {
  const lines = Array.isArray(s.textLines) ? s.textLines : [];
  const vignette = s.vignette && VIGNETTE[s.vignette] ? VIGNETTE[s.vignette] : VIGNETTE.none;
  const pos = TEXT_POS[s.textPosition] ?? TEXT_POS["bottom-left"];
  const bg = TEXT_BG[s.textBg] ?? TEXT_BG.none;

  return (
    <div style={BASE}>
      {s.imageSrc ? (
        <img src={s.imageSrc} alt="" style={{
          width: "100%", height: "100%", objectFit: "cover",
          objectPosition: s.objectPosition ?? "center 40%",
          position: "absolute", top: 0, left: 0,
        }} />
      ) : (
        /* Placeholder — image generation failed or pending */
        <div style={{
          width: "100%", height: "100%", position: "absolute", top: 0, left: 0,
          background: `linear-gradient(135deg, ${C.purple900} 0%, #1a0a2e 100%)`,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 6,
        }}>
          <div style={{
            fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em",
            color: s.imageStatus === "failed" ? "#ef4444" : "#fbbf24",
          }}>
            {s.imageStatus === "failed" ? "Image failed" : "Image pending"}
          </div>
          <div style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", textAlign: "center" }}>
            {s.imageStatus === "failed"
              ? "Nano Banana 2 generation failed after retries"
              : "Awaiting image generation"}
          </div>
        </div>
      )}
      {vignette !== "none" && (
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, boxShadow: vignette }} />
      )}
      <div style={{ position: "absolute", zIndex: 1, ...pos }}>
        <div style={{ display: "inline-block", ...bg }}>
          {lines.map((line, i) => (
            <span key={i} style={{
              display: lines.length > 1 ? "block" : undefined,
              fontSize: line.fontSize,
              fontWeight: line.fontWeight,
              color: rc(line.color),
              lineHeight: line.lineHeight ?? 1.3,
              fontStyle: line.italic ? "italic" : undefined,
              letterSpacing: line.letterSpacing,
              marginTop: line.marginTop,
            }}>
              {line.text}
            </span>
          ))}
        </div>
      </div>
      <Logo light={s.logoLight} />
    </div>
  );
}

function TypographyStat({ s }: { s: TypographyStatSpec }) {
  return (
    <div style={{ ...FLEX_CENTER, background: rc(s.bg) }}>
      {s.ambient && <Ambient g={s.ambient} />}
      {s.stat && <RText el={s.stat} />}
      {s.unit && <RText el={s.unit} />}
      {s.divider && <Div d={s.divider} />}
      {s.subtext && <RText el={s.subtext} />}
      <Logo light={s.logoLight} />
    </div>
  );
}

function TypographyStacked({ s }: { s: TypographyStackedSpec }) {
  const blocks = Array.isArray(s.blocks) ? s.blocks : [];
  return (
    <div style={{ ...FLEX_CENTER, background: rc(s.bg) }}>
      {s.ambient && <Ambient g={s.ambient} />}
      <div style={{ textAlign: "center", zIndex: 1 }}>
        {blocks.map((b, i) => <RText el={b} k={`b${i}`} key={`b${i}`} />)}
      </div>
      {s.divider && <Div d={s.divider} />}
      {s.belowDivider && (
        <div style={{ textAlign: "center", zIndex: 1 }}>
          {s.belowDivider.map((b, i) => <RText el={b} k={`bd${i}`} key={`bd${i}`} />)}
        </div>
      )}
      {s.pills && <Pills items={s.pills} />}
      <Logo light={s.logoLight} />
    </div>
  );
}

function TypographyQuote({ s }: { s: TypographyQuoteSpec }) {
  const segments = Array.isArray(s.quoteSegments) ? s.quoteSegments : [];
  return (
    <div style={{ ...FLEX_CENTER, background: rc(s.bg), padding: 24 }}>
      {s.ambient && <Ambient g={s.ambient} />}
      <div style={{ textAlign: "center", zIndex: 1, maxWidth: "90%" }}>
        {segments.map((seg, i) => (
          <span key={i} style={{
            fontSize: seg.fontSize ?? 16,
            fontWeight: seg.fontWeight ?? 700,
            color: rc(seg.color),
            fontStyle: seg.italic ? "italic" : undefined,
            lineHeight: 1.3,
          }}>
            {seg.text}
          </span>
        ))}
      </div>
      {s.divider && <Div d={s.divider} />}
      {s.attribution && <RText el={s.attribution} />}
      <Logo light={s.logoLight} />
    </div>
  );
}

function TypographyContrast({ s }: { s: TypographyContrastSpec }) {
  const topLines = Array.isArray(s.topSection?.lines) ? s.topSection.lines : [];
  const botLines = Array.isArray(s.bottomSection?.lines) ? s.bottomSection.lines : [];

  // Contrast template defaults to left-aligned text (matches hand-crafted S12)
  const withLeft = (el: TextElement): TextElement =>
    el.textAlign ? el : { ...el, textAlign: "left" };

  return (
    <div style={{ ...BASE, display: "flex", flexDirection: "column", justifyContent: "center", padding: 22, background: rc(s.bg) }}>
      {s.ambient && <Ambient g={s.ambient} />}
      <div style={{ zIndex: 1, marginBottom: 8 }}>
        {s.topSection?.label && <RText el={withLeft(s.topSection.label)} />}
        {topLines.map((l, i) => <RText el={withLeft(l)} k={`t${i}`} key={`t${i}`} />)}
      </div>
      {s.divider && <Div d={s.divider} />}
      <div style={{ zIndex: 1 }}>
        {s.bottomSection?.label && <RText el={withLeft(s.bottomSection.label)} />}
        {botLines.map((l, i) => <RText el={withLeft(l)} k={`b${i}`} key={`b${i}`} />)}
      </div>
      <Logo light={s.logoLight} />
    </div>
  );
}

function TypographyList({ s }: { s: TypographyListSpec }) {
  const items = Array.isArray(s.items) ? s.items : [];
  const layout = s.layout ?? "numbered-steps";
  return (
    <div style={{ ...FLEX_CENTER, background: rc(s.bg), padding: 24 }}>
      {s.ambient && <Ambient g={s.ambient} />}
      {s.title && <RText el={s.title} />}
      <div style={{
        display: "flex",
        flexDirection: layout === "numbered-steps" ? "column" : "row",
        gap: layout === "numbered-steps" ? 18 : 10,
        zIndex: 1, width: "85%",
        marginTop: s.title ? 16 : 0,
      }}>
        {items.map((item, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "flex-start", gap: 10,
            ...(item.bgColor ? { background: item.bgColor, padding: "10px 14px", borderRadius: 10, flex: 1 } : {}),
          }}>
            {item.number && (
              <div style={{
                width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
                background: rc(item.numberColor ?? "purple500"),
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: "white" }}>{item.number}</span>
              </div>
            )}
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: rc(item.labelColor ?? "ivory"), lineHeight: 1.3 }}>
                {item.label}
              </div>
              {item.sublabel && (
                <div style={{ fontSize: 8, fontWeight: 400, color: rc(item.sublabelColor ?? "rgba(255,255,255,0.45)"), marginTop: 3, lineHeight: 1.3 }}>
                  {item.sublabel}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      <Logo light={s.logoLight} />
    </div>
  );
}

/* ─── Main export ─── */

function TemplateInner({ spec }: { spec: RenderSpec }) {
  if (!spec || !KNOWN_TEMPLATES.has(spec.template)) {
    return (
      <div style={{ ...FLEX_CENTER, background: "#1a0a2e", gap: 6 }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: "#ef4444", textTransform: "uppercase", letterSpacing: "0.08em" }}>Invalid template</div>
        <div style={{ fontSize: 9, color: "rgba(255,255,255,0.4)", textAlign: "center" }}>
          {spec ? `"${spec.template}" is not a known template` : "No render spec provided"}
        </div>
      </div>
    );
  }

  switch (spec.template) {
    case "photo-overlay":       return <PhotoOverlay s={spec} />;
    case "typography-stat":     return <TypographyStat s={spec} />;
    case "typography-stacked":  return <TypographyStacked s={spec} />;
    case "typography-quote":    return <TypographyQuote s={spec} />;
    case "typography-contrast": return <TypographyContrast s={spec} />;
    case "typography-list":     return <TypographyList s={spec} />;
  }
}

export function TemplateRenderer({ spec }: { spec: RenderSpec }) {
  return (
    <SpecErrorBoundary>
      <TemplateInner spec={spec} />
    </SpecErrorBoundary>
  );
}
