"use client";
import React from "react";
import { C } from "../../lib/colors";
import { Logo } from "./static-shared";

/** Typography-based social static renderers: S02, S04, S06, S08, S10, S12, S14 */
export const typographyStaticRenderers: Record<string, () => React.JSX.Element> = {

  /* ─── S02: 47-second flex — bold typography, no image ─── */
  "S02": () => (
    <div style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.purple900, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 20,
    }}>
      {/* Subtle noise texture feel — using a faint gradient */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 30% 20%, rgba(131,46,197,0.15) 0%, transparent 70%)" }} />
      {/* The big number */}
      <div style={{ fontSize: 100, fontWeight: 900, color: C.ivory, letterSpacing: "-0.04em", lineHeight: 0.85, zIndex: 1 }}>47</div>
      <div style={{ fontSize: 18, fontWeight: 500, color: C.purple500, marginTop: 4, zIndex: 1 }}>seconds</div>
      {/* Divider */}
      <div style={{ width: 40, height: 1, background: `${C.purple500}66`, margin: "12px 0", zIndex: 1 }} />
      {/* Subtext */}
      <div style={{ fontSize: 9, fontWeight: 400, color: "rgba(255,255,255,0.45)", textAlign: "center", zIndex: 1, maxWidth: 160 }}>
        to create a curriculum-aligned worksheet
      </div>
      <Logo />
    </div>
  ),

  /* ─── S04: 3 hours / 12 minutes — typography only ─── */
  "S04": () => (
    <div style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.ivory, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 20,
    }}>
      {/* Subtle paper texture feel */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 60% 80%, rgba(243,213,252,0.15) 0%, transparent 60%)" }} />
      {/* Main text */}
      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div style={{ fontSize: 32, fontWeight: 900, color: C.dark, lineHeight: 1.1, letterSpacing: "-0.03em" }}>3 hours</div>
        <div style={{ fontSize: 12, fontWeight: 400, color: C.gray, margin: "6px 0" }}>on a resource they used for</div>
        <div style={{ fontSize: 32, fontWeight: 900, color: C.purple500, lineHeight: 1.1, letterSpacing: "-0.03em" }}>12 minutes</div>
      </div>
      {/* Divider */}
      <div style={{ width: 30, height: 1, background: C.grayBorder, margin: "14px 0", zIndex: 1 }} />
      {/* Punchline */}
      <div style={{ fontSize: 8, fontWeight: 400, color: "rgba(90,90,112,0.5)", textAlign: "center", zIndex: 1, maxWidth: 180, fontStyle: "italic" }}>
        and then they asked to just do it in their books
      </div>
      <Logo light={false} />
    </div>
  ),

  /* ─── S06: Free. Every subject. Seriously. — typography + subject dots ─── */
  "S06": () => (
    <div style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.purple900, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 20,
    }}>
      {/* Subtle ambient glow */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 50% 40%, rgba(131,46,197,0.12) 0%, transparent 65%)" }} />
      {/* Main text stack */}
      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div style={{ fontSize: 48, fontWeight: 900, color: C.ivory, lineHeight: 1, letterSpacing: "-0.03em" }}>Free.</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: "rgba(255,255,255,0.85)", marginTop: 6 }}>Every subject.</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: C.purple500, marginTop: 2 }}>Seriously.</div>
      </div>
      {/* Subject colour dots */}
      <div style={{ display: "flex", gap: 6, marginTop: 18, zIndex: 1 }}>
        {[
          { c: "#832EC5", l: "Maths" },
          { c: "#0F6E56", l: "Science" },
          { c: "#993C1D", l: "English" },
          { c: "#185FA5", l: "History" },
          { c: "#3B6D11", l: "Geography" },
          { c: "#993556", l: "Languages" },
          { c: "#854F0B", l: "Art" },
        ].map((s, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: s.c }} />
            <span style={{ fontSize: 5, color: "rgba(255,255,255,0.35)", fontWeight: 400 }}>{s.l}</span>
          </div>
        ))}
      </div>
      <Logo />
    </div>
  ),

  /* ─── S08: "Miss, did you actually make this?" — typography quote ─── */
  "S08": () => (
    <div style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.ivory, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 24,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 40% 30%, rgba(243,213,252,0.12) 0%, transparent 55%)" }} />
      <div style={{ textAlign: "center", zIndex: 1, maxWidth: "90%" }}>
        <span style={{ fontSize: 24, fontWeight: 700, color: C.purple500, lineHeight: 1 }}>&ldquo;</span>
        <span style={{ fontSize: 16, fontWeight: 700, color: C.dark, lineHeight: 1.3 }}>Miss, did you </span>
        <span style={{ fontSize: 16, fontWeight: 700, color: C.purple500, fontStyle: "italic" }}>actually</span>
        <span style={{ fontSize: 16, fontWeight: 700, color: C.dark, lineHeight: 1.3 }}> make this?</span>
        <span style={{ fontSize: 24, fontWeight: 700, color: C.purple500, lineHeight: 1 }}>&rdquo;</span>
      </div>
      <div style={{ width: 24, height: 1, background: C.grayBorder, margin: "14px 0", zIndex: 1 }} />
      <div style={{ fontSize: 8, fontWeight: 400, color: "rgba(90,90,112,0.5)", textAlign: "center", zIndex: 1 }}>
        — every student when you use tutero.ai
      </div>
      <Logo light={false} />
    </div>
  ),

  /* ─── S10: Pricing hot take — confrontational typography ─── */
  "S10": () => (
    <div style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.purple900, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 20,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(131,46,197,0.1) 0%, transparent 60%)" }} />
      {/* Strikethrough line */}
      <div style={{ zIndex: 1, marginBottom: 14, position: "relative" }}>
        <span style={{ fontSize: 14, fontWeight: 400, color: "rgba(255,255,255,0.35)" }}>Other ed-tech: $8/month</span>
        <div style={{ position: "absolute", top: "50%", left: -4, right: -4, height: 1.5, background: "rgba(255,255,255,0.3)" }} />
      </div>
      {/* Tutero line with gold $0 */}
      <div style={{ zIndex: 1, display: "flex", alignItems: "baseline", gap: 6 }}>
        <span style={{ fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,0.8)" }}>Tutero:</span>
        <span style={{ fontSize: 52, fontWeight: 900, color: "#FFC700", letterSpacing: "-0.03em", lineHeight: 0.9 }}>$0</span>
        <span style={{ fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>/month</span>
      </div>
      <Logo />
    </div>
  ),

  /* ─── S12: Old way vs now — before/after typography ─── */
  "S12": () => (
    <div style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.ivory, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: 22,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 50% 80%, rgba(243,213,252,0.1) 0%, transparent 50%)" }} />
      {/* Then block */}
      <div style={{ zIndex: 1, marginBottom: 8 }}>
        <div style={{ fontSize: 9, fontWeight: 500, color: C.gray, letterSpacing: "0.05em", marginBottom: 6 }}>THEN</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: C.dark, lineHeight: 1.2, letterSpacing: "-0.02em" }}>3 tabs, 2 hours,</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: C.dark, lineHeight: 1.2, letterSpacing: "-0.02em" }}>1 mediocre worksheet</div>
      </div>
      {/* Divider */}
      <div style={{ width: 28, height: 1.5, background: C.grayBorder, margin: "10px 0", zIndex: 1 }} />
      {/* Now block */}
      <div style={{ zIndex: 1 }}>
        <div style={{ fontSize: 9, fontWeight: 500, color: C.purple500, letterSpacing: "0.05em", marginBottom: 6 }}>NOW</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: C.dark, lineHeight: 1.2 }}>Tutero. 47 seconds.</div>
        <div style={{ fontSize: 18, fontWeight: 800, color: C.purple500, lineHeight: 1.2 }}>Actually good.</div>
      </div>
      <Logo light={false} />
    </div>
  ),

  /* ─── S14: Plot twist: it's free — cinematic movie reveal typography ─── */
  "S14": () => (
    <div style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.purple900, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 24,
    }}>
      {/* Film grain feel */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 40% 30%, rgba(131,46,197,0.1) 0%, transparent 65%)" }} />
      {/* Feature list — stacked with dramatic spacing */}
      <div style={{ textAlign: "center", zIndex: 1, marginBottom: 20 }}>
        {["Curriculum-aligned", "Every subject", "Differentiated resources"].map((line, i) => (
          <div key={i} style={{ fontSize: 11, fontWeight: 400, color: "rgba(255,255,255,0.7)", marginBottom: 8, letterSpacing: "0.02em" }}>{line}</div>
        ))}
      </div>
      {/* The reveal */}
      <div style={{ textAlign: "center", zIndex: 1 }}>
        <div style={{ fontSize: 9, fontWeight: 400, color: "rgba(255,255,255,0.3)", marginBottom: 8, letterSpacing: "0.05em" }}>Plot twist:</div>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 4 }}>
          <span style={{ fontSize: 72, fontWeight: 900, color: "#FFC700", letterSpacing: "-0.04em", lineHeight: 0.85 }}>$0</span>
          <span style={{ fontSize: 16, fontWeight: 500, color: "rgba(255,255,255,0.45)" }}>/month</span>
        </div>
      </div>
      <Logo />
    </div>
  ),
};
