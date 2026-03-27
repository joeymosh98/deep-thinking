"use client";
import React from "react";
import { C } from "../../lib/colors";
import { MockChatGPT, MockResource, AdCTA } from "./ad-shared";

export const triedChatgptRenderers: Record<string, () => React.ReactNode> = {
  "01": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 10 }}>tutero.ai</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 4 }}>Stop reformatting ChatGPT output.</div>
        <div style={{ fontSize: 11, color: C.gray, marginBottom: 12 }}>This is what AI for teachers actually looks like.</div>
      </div>
      <div>
        <MockChatGPT lines={<>Here are 15 questions about<br />photosynthesis for Year 8:<br />1. What is photosynthesis?<br />2. Name the organelle...</>} />
        <div style={{ textAlign: "center", fontSize: 9, color: C.purple400, margin: "6px 0", fontWeight: 500 }}>vs</div>
        <MockResource title="Year 8 Science — Photosynthesis" subject="Australian Curriculum" subjectColor={C.teal} subjectBg={C.tealBg} />
        <div style={{ marginTop: 10, textAlign: "center" }}><AdCTA text="Start creating — it's free" /></div>
      </div>
    </div>
  ),
  "02": () => (
    <div style={{ background: C.purple900, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative" }}>
      <div style={{ position: "absolute", top: "-15%", left: "50%", transform: "translateX(-50%)", width: "120%", height: "40%", background: "radial-gradient(ellipse,rgba(131,46,197,0.12) 0%,transparent 70%)" }}></div>
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>tutero.ai</div>
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, color: C.purple400, marginBottom: 14 }}>The AI teaching platform.</div>
        <div style={{ fontSize: 24, fontWeight: 500, color: "white", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 4 }}>Built for teachers.</div>
        <div style={{ fontSize: 24, fontWeight: 500, color: C.purple400, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 18 }}>Not adapted from ChatGPT.</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, marginBottom: 16 }}>Curriculum-aligned lessons, worksheets,<br />quizzes — in under 60 seconds.</div>
        <AdCTA text="Try it free" />
        <div style={{ fontSize: 8, color: "rgba(255,255,255,0.25)", marginTop: 8 }}>Free for every teacher</div>
      </div>
    </div>
  ),
  "03": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 10 }}>tutero.ai</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 2 }}>You had the right instinct.</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: C.purple500, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 8 }}>AI should do this.</div>
        <div style={{ fontSize: 11, color: C.gray }}>But ChatGPT wasn&apos;t built for your classroom. We were.</div>
      </div>
      <div>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ flex: 1 }}>
            <MockChatGPT lines={<>Here are some questions<br />about photosynthesis:<br />1. What is...<br />2. Name the...</>} />
            <div style={{ textAlign: "center", fontSize: 8, color: C.grayLight, marginTop: 4, fontWeight: 500 }}>What you got</div>
          </div>
          <div style={{ flex: 1 }}>
            <MockResource title="Science Quiz" subject="Curriculum" subjectColor={C.teal} subjectBg={C.tealBg} />
            <div style={{ textAlign: "center", fontSize: 8, color: C.purple500, marginTop: 4, fontWeight: 500 }}>What you wanted</div>
          </div>
        </div>
        <div style={{ marginTop: 10, textAlign: "center" }}><AdCTA text="Get what you wanted →" /></div>
      </div>
    </div>
  ),
  "14": () => (
    <div style={{ background: C.purple900, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", position: "relative" }}>
      <div>
        <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>tutero.ai</div>
        <div style={{ marginTop: 24, fontSize: 16, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 4 }}>ChatGPT. Canva. TES. Google.</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)" }}>Or just one platform that actually teaches.</div>
      </div>
      <div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 14 }}>
          {/* Scattered grey icons with X */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, maxWidth: 80 }}>
            {["GPT", "Ca", "TES", "G"].map((label, i) => (
              <div key={i} style={{ width: 32, height: 32, borderRadius: 8, background: "rgba(255,255,255,0.06)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
                <div style={{ fontSize: 8, color: "rgba(255,255,255,0.25)", fontWeight: 500 }}>{label}</div>
                <div style={{ position: "absolute", top: 2, right: 3, fontSize: 8, color: "#E55", fontWeight: 500 }}>&#x2715;</div>
              </div>
            ))}
          </div>
          {/* Arrow */}
          <div style={{ fontSize: 14, color: C.purple400 }}>&rarr;</div>
          {/* Tutero logo with check */}
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(131,46,197,0.2)", border: `1.5px solid ${C.purple400}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ fontSize: 10, color: C.purple400, fontWeight: 500 }}>tutero</div>
            <div style={{ position: "absolute", top: -4, right: -4, width: 14, height: 14, borderRadius: "50%", background: C.teal, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: "white" }}>&#x2713;</div>
          </div>
        </div>
        <div style={{ textAlign: "center" }}><AdCTA text="Replace the stack" /></div>
      </div>
    </div>
  ),
  "23": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2 generated teacher photo as background */}
      <img src="/ads/ad-23-teacher.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%", position: "absolute", top: 0, left: 0 }} />
      {/* Dark gradient overlay for text readability */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "70%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.75) 50%, transparent 100%)" }} />
      {/* Top gradient for logo */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "25%", background: "linear-gradient(to bottom, rgba(56,8,94,0.5) 0%, transparent 100%)" }} />
      {/* Logo */}
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      {/* Text content — flexbox bottom-anchored to prevent CTA clipping */}
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 18, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 2 }}>Using AI doesn&apos;t make you</div>
        <div style={{ fontSize: 20, fontWeight: 500, color: C.purple400, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 12, position: "relative", display: "inline-block" }}>
          a lazy teacher.
          <div style={{ position: "absolute", top: "50%", left: -2, right: -2, height: 1.5, background: C.purple400, opacity: 0.4 }} />
        </div>
        <div style={{ height: 0.5, background: "rgba(171,93,220,0.3)", width: 60, marginBottom: 10 }}></div>
        <div style={{ fontSize: 11, fontWeight: 500, color: "rgba(255,255,255,0.85)", letterSpacing: "-0.01em", lineHeight: 1.4, marginBottom: 14 }}>It makes you a teacher with<br />time to actually teach.</div>
        <AdCTA text="Teach more. Create faster." />
      </div>
    </div>
  ),
  "34": () => (
    <div style={{ background: C.purple900, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative" }}>
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>tutero.ai</div>
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: 22, fontWeight: 500, color: "white", letterSpacing: "-0.03em", lineHeight: 1.15, marginBottom: 4 }}>ChatGPT: great for emails.</div>
        <div style={{ fontSize: 22, fontWeight: 500, color: C.purple400, letterSpacing: "-0.03em", lineHeight: 1.15, marginBottom: 18 }}>Terrible for teaching.</div>
        <div style={{ height: 0.5, background: "rgba(171,93,220,0.25)", width: 80, margin: "0 auto 18px" }}></div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, marginBottom: 20, maxWidth: 230 }}>We built something that actually knows what a lesson looks like.</div>
        <AdCTA text="Try the specialist" />
      </div>
    </div>
  ),
};
