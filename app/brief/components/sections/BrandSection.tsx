"use client";

import React from "react";
import { C } from "../../lib/colors";
import { SectionDivider } from "../ui/SectionDivider";
import { InfoRow } from "../ui/InfoRow";
import { ColorSwatch } from "../ui/ColorSwatch";
import { SubjectTag } from "../ui/SubjectTag";

export function BrandSection() {
  return (
    <div>
      <SectionDivider label="Typography" />
      <InfoRow label="Primary font">Satoshi (fontshare.com) — geometric sans with personality</InfoRow>
      <InfoRow label="Headlines">500 weight, tight tracking (-0.02em to -0.03em). Never bold (700). Never italic.</InfoRow>
      <InfoRow label="Body">400 weight, 1.6 line-height, #5A5A70 on light backgrounds</InfoRow>
      <InfoRow label="Confidence">Comes from size + tracking, not weight. Big type, short copy, full stops.</InfoRow>

      <div style={{ background: C.ivory, borderRadius: 10, padding: 16, margin: "16px 0", border: `0.5px solid ${C.grayBorder}` }}>
        <div style={{ fontSize: 28, fontWeight: 500, letterSpacing: "-0.03em", color: C.dark, marginBottom: 4 }}>The AI teaching platform.</div>
        <div style={{ fontSize: 16, color: C.gray, marginBottom: 8 }}>Create anything. Teach everything.</div>
        <div style={{ fontSize: 12, color: C.grayLight }}>Satoshi 500 / -0.03em / sentence case</div>
      </div>

      <SectionDivider label="Colour palette" />
      <div style={{ marginBottom: 8, fontSize: 12, color: C.gray }}>Purple is the signal. Everything else is neutral. Purple means &quot;act here.&quot;</div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0, marginTop: 12 }}>
        <div>
          <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase" }}>Primary</div>
          <ColorSwatch hex={C.purple900} name="Purple 900" usage="Deep backgrounds, dark accents" />
          <ColorSwatch hex={C.purple500} name="Purple 500" usage="Main brand — CTAs, key accents" />
          <ColorSwatch hex={C.purple400} name="Purple 400" usage="Hover states, secondary" />
          <ColorSwatch hex={C.purple100} name="Purple 100" usage="Light tint backgrounds" />
          <ColorSwatch hex={C.purple50} name="Purple 50" usage="Near-white tint" />
        </div>
        <div>
          <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase" }}>Neutral</div>
          <ColorSwatch hex={C.ivory} name="Ivory" usage="Page background" />
          <ColorSwatch hex={C.white} name="White" usage="Cards, surfaces" />
          <ColorSwatch hex={C.dark} name="Dark" usage="Headlines, primary text" />
          <ColorSwatch hex={C.gray} name="Gray" usage="Body text, descriptions" />
          <ColorSwatch hex={C.grayBorder} name="Border" usage="Dividers, card borders" />
        </div>
      </div>

      <SectionDivider label="Subject colour system" />
      <div style={{ fontSize: 12, color: C.gray, marginBottom: 10 }}>Consistent across landing page, ads, and social. Each subject gets a tint (background) and accent (text) from the same ramp.</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        <SubjectTag name="Mathematics" color={C.purple500} bg={C.purple100} />
        <SubjectTag name="Science" color={C.teal} bg={C.tealBg} />
        <SubjectTag name="English" color={C.coral} bg={C.coralBg} />
        <SubjectTag name="History" color={C.blue} bg={C.blueBg} />
        <SubjectTag name="Geography" color={C.green} bg={C.greenBg} />
        <SubjectTag name="Languages" color={C.pink} bg={C.pinkBg} />
        <SubjectTag name="Art" color={C.amber} bg={C.amberBg} />
        <SubjectTag name="PE" color={C.teal} bg={C.tealBg} />
        <SubjectTag name="Technology" color={C.blue} bg={C.blueBg} />
        <SubjectTag name="Health" color={C.green} bg={C.greenBg} />
        <SubjectTag name="Music" color={C.pink} bg={C.pinkBg} />
      </div>

      <SectionDivider label="Design principles" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
        {[
          { t: "Typography-led", d: "Big confident type does the design work. Minimal decoration. The copy is the design." },
          { t: "Warm, not cold", d: "Ivory backgrounds, not pure white. This is for teachers who love aesthetic things." },
          { t: "Purple as signal", d: "Purple for CTAs and key moments only. Everything else neutral." },
          { t: "Product as proof", d: "Polished UI mockups. No stock photography of teachers." },
          { t: "Subtle corners", d: "8px border-radius. NOT fully rounded pills. More grown-up." },
          { t: "Cards for content", d: "White cards on ivory with very subtle purple-tinted borders." },
        ].map((p, i) => (
          <div key={i} style={{ background: C.ivory, borderRadius: 8, padding: 12, border: `0.5px solid ${C.grayBorder}` }}>
            <div style={{ fontSize: 12, fontWeight: 500, color: C.purple500, marginBottom: 3 }}>{p.t}</div>
            <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5 }}>{p.d}</div>
          </div>
        ))}
      </div>

      <SectionDivider label="Do NOT" />
      <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.8 }}>
        No gradients on backgrounds. No stock photography. No emoji in headlines. No bold italic serif headlines. No fully rounded pill buttons. No &quot;AI-powered&quot; language. No pastel rainbow cards.
      </div>
    </div>
  );
}
