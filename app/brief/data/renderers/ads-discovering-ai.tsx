"use client";
import React from "react";
import { C } from "../../lib/colors";
import { AdCTA } from "./ad-shared";

export const discoveringAiRenderers: Record<string, () => React.ReactNode> = {
  "07": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 10 }}>tutero.ai</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 4 }}>Every resource you can imagine.</div>
        <div style={{ fontSize: 10, color: C.gray }}>For any subject. Created in minutes.</div>
      </div>
      <div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginBottom: 10 }}>
          {[
            { s: "Science", c: C.teal, b: C.tealBg, t: "Photosynthesis Quiz", ty: "Assessment" },
            { s: "English", c: C.coral, b: C.coralBg, t: "Persuasive Writing", ty: "Scaffold" },
            { s: "History", c: C.blue, b: C.blueBg, t: "WW2 Debate", ty: "Activity" },
            { s: "Maths", c: C.purple500, b: C.purple100, t: "Fractions", ty: "Worksheet" },
          ].map((item, i) => (
            <div key={i} style={{ background: "white", borderRadius: 8, padding: 10, border: "0.5px solid rgba(131,46,197,0.06)" }}>
              <span style={{ fontSize: 7, fontWeight: 500, padding: "1px 5px", borderRadius: 3, background: item.b, color: item.c, display: "inline-block", marginBottom: 4 }}>{item.s}</span>
              <div style={{ fontSize: 9, fontWeight: 500, color: C.dark, marginBottom: 1 }}>{item.t}</div>
              <div style={{ fontSize: 8, color: C.grayLight, marginBottom: 5 }}>{item.ty}</div>
              <div style={{ height: 1.5, background: C.grayBorder, borderRadius: 1, marginBottom: 2 }}></div>
              <div style={{ height: 1.5, background: C.grayBorder, borderRadius: 1, width: "65%" }}></div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center" }}><AdCTA text="Start creating — it's free" /></div>
      </div>
    </div>
  ),
  "08": () => (
    <div style={{ background: C.purple900, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative" }}>
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>tutero.ai</div>
      <div style={{ fontSize: 22, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 6 }}>Now available for every subject.</div>
      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", marginBottom: 16 }}>Maths was just the beginning.</div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 4, maxWidth: 240, marginBottom: 16 }}>
        {[
          { n: "Mathematics", b: "rgba(243,213,252,0.15)", c: "#F3D5FC" },
          { n: "Science", b: "rgba(225,245,238,0.15)", c: "#9FE1CB" },
          { n: "English", b: "rgba(250,236,231,0.15)", c: "#F5C4B3" },
          { n: "History", b: "rgba(230,241,251,0.15)", c: "#B5D4F4" },
          { n: "Geography", b: "rgba(234,243,222,0.15)", c: "#C0DD97" },
          { n: "Languages", b: "rgba(251,234,240,0.15)", c: "#F4C0D1" },
          { n: "Art", b: "rgba(250,238,218,0.15)", c: "#FAC775" },
          { n: "Music", b: "rgba(251,234,240,0.15)", c: "#F4C0D1" },
          { n: "PE", b: "rgba(225,245,238,0.15)", c: "#9FE1CB" },
          { n: "Tech", b: "rgba(230,241,251,0.15)", c: "#B5D4F4" },
          { n: "Health", b: "rgba(234,243,222,0.15)", c: "#C0DD97" },
          { n: "+ more", b: "rgba(255,255,255,0.05)", c: "rgba(255,255,255,0.3)" },
        ].map((s, i) => (
          <span key={i} style={{ fontSize: 8, fontWeight: 500, padding: "3px 8px", borderRadius: 4, background: s.b, color: s.c }}>{s.n}</span>
        ))}
      </div>
      <AdCTA text="Try your subject free" />
    </div>
  ),
  "09": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 10 }}>tutero.ai</div>
        <div style={{ fontSize: 16, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.2 }}>What would you teach if creating resources was effortless?</div>
      </div>
      <div>
        <div style={{ background: C.grayRow, borderRadius: 8, padding: 12, marginBottom: 8 }}>
          <div style={{ fontSize: 8, color: C.purple400, fontWeight: 500, marginBottom: 6 }}>Teachers are creating:</div>
          {["An escape room for revision week", "A debate scaffold for Year 10 History", "Differentiated fractions for my 3 groups", "A vocabulary builder for Spanish Year 7", "A parent letter explaining our new approach"].map((t, i) => (
            <div key={i} style={{ fontSize: 9, color: C.gray, lineHeight: 1.9, paddingLeft: 6, borderLeft: i === 0 ? `2px solid ${C.purple500}` : "2px solid transparent" }}>&quot;{t}&quot;</div>
          ))}
        </div>
        <div style={{ textAlign: "center", fontSize: 9, color: C.gray, marginBottom: 8 }}>All created in under 2 minutes. All free.</div>
        <div style={{ textAlign: "center" }}><AdCTA text="What will you create?" /></div>
      </div>
    </div>
  ),
  "11": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 14 }}>tutero.ai</div>
        <div style={{ fontSize: 36, fontWeight: 500, color: C.dark, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 4 }}>12,000+</div>
        <div style={{ fontSize: 16, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 4 }}>teachers didn&apos;t wait.</div>
        <div style={{ fontSize: 10, color: C.gray }}>They switched to the platform built for them.</div>
      </div>
      <div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 5, marginBottom: 14, padding: "0 10px" }}>
          {Array.from({ length: 28 }).map((_, i) => (
            <div key={i} style={{ width: 18, height: 18, borderRadius: "50%", background: i % 3 === 0 ? C.purple100 : i % 3 === 1 ? C.grayRow : C.grayBorder, opacity: i > 20 ? 0.4 : i > 16 ? 0.6 : 1 }} />
          ))}
        </div>
        <AdCTA text="Join them — free" />
      </div>
    </div>
  ),
  "13": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 10 }}>tutero.ai</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 4 }}>Your department already knows.</div>
        <div style={{ fontSize: 10, color: C.gray }}>You&apos;re the last one still making worksheets from scratch.</div>
      </div>
      <div>
        {/* Top-down table */}
        <div style={{ background: C.grayRow, borderRadius: 12, padding: 16, marginBottom: 10, position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            {[true, true, true, true, false].map((hasTutero, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ width: 24, height: 14, borderRadius: 4, background: hasTutero ? "white" : C.grayBorder, border: hasTutero ? `1.5px solid ${C.purple400}` : `1.5px solid ${C.grayLight}`, marginBottom: 3, boxShadow: !hasTutero ? `0 0 8px rgba(131,46,197,0.15)` : "none" }} />
                <div style={{ width: 5, height: 5, borderRadius: "50%", background: hasTutero ? C.purple400 : C.grayLight, margin: "0 auto" }} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", fontSize: 8, color: C.gray, marginTop: 8, fontWeight: 500 }}>
            <span style={{ color: C.purple500 }}>4 on Tutero</span> &middot; <span style={{ color: C.grayLight }}>This is you &rarr;</span>
          </div>
        </div>
        <div style={{ textAlign: "center" }}><AdCTA text="Catch up — it's free" /></div>
      </div>
    </div>
  ),
  "17": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 14 }}>tutero.ai</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.2, fontStyle: "italic", marginBottom: 6 }}>&quot;AI can&apos;t understand my curriculum.&quot;</div>
        <div style={{ fontSize: 10, color: C.gray, lineHeight: 1.5 }}>That&apos;s what 12,000 teachers said. Before they tried it.</div>
      </div>
      <div>
        <div style={{ background: C.grayRow, borderRadius: 8, padding: 12, marginBottom: 10 }}>
          <div style={{ fontSize: 10, color: C.purple500, fontWeight: 500, lineHeight: 1.6 }}>Curriculum-aligned. Every subject.<br />Every year level.</div>
        </div>
        <div style={{ textAlign: "center" }}><AdCTA text="See it for yourself — free" /></div>
      </div>
    </div>
  ),
  "19": () => (
    <div style={{ background: C.purple900, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "center", textAlign: "center", position: "relative" }}>
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>tutero.ai</div>
      <div style={{ marginTop: 32 }}>
        {/* Speech bubble */}
        <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: 14, padding: "14px 16px", position: "relative", marginBottom: 14 }}>
          <div style={{ fontSize: 20, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2 }}>&quot;Wait — it does<br />Science too?&quot;</div>
          <div style={{ position: "absolute", bottom: -6, left: "50%", transform: "translateX(-50%) rotate(45deg)", width: 12, height: 12, background: "rgba(255,255,255,0.08)", borderRadius: 2 }} />
        </div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", marginBottom: 12 }}>And English. And History. And everything in between.</div>
      </div>
      <div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 4, maxWidth: 220, marginBottom: 14 }}>
          {["Science", "English", "History", "Geography", "Languages", "Music", "Art", "PE"].map((s, i) => (
            <span key={i} style={{ fontSize: 8, fontWeight: 500, padding: "3px 8px", borderRadius: 4, background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)", opacity: 1 - i * 0.05 }}>{s}</span>
          ))}
        </div>
        <AdCTA text="Pick your subject" />
      </div>
    </div>
  ),
  "20": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 14 }}>tutero.ai</div>
        <div style={{ fontSize: 16, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.15 }}>No credit card. No trial period. No catch.</div>
      </div>
      <div>
        <div style={{ marginBottom: 16 }}>
          {["Credit card", "Trial period", "Catch"].map((item, i) => (
            <div key={i} style={{ fontSize: 18, fontWeight: 500, color: C.grayLight, textDecoration: "line-through", textDecorationColor: C.purple500, textDecorationThickness: "2px", lineHeight: 2 }}>{item}</div>
          ))}
        </div>
        <div style={{ fontSize: 14, fontWeight: 500, color: C.purple500, lineHeight: 1.4, marginBottom: 14 }}>Free for every teacher.<br />Seriously.</div>
        <AdCTA text="Just start — it's free" />
      </div>
    </div>
  ),
  "22": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 10 }}>tutero.ai</div>
        <div style={{ fontSize: 16, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 4 }}>Curriculum-aligned isn&apos;t a buzzword here.</div>
        <div style={{ fontSize: 10, color: C.gray, marginBottom: 2 }}>Every resource maps to your exact learning outcomes.</div>
      </div>
      <div>
        {/* Resource mockup with curriculum details */}
        <div style={{ background: "white", borderRadius: 8, padding: 12, border: `0.5px solid rgba(131,46,197,0.12)`, marginBottom: 6 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
            <span style={{ fontSize: 10, fontWeight: 500, color: C.purple500 }}>Year 9 Science — Ecosystems</span>
            <span style={{ fontSize: 7, fontWeight: 500, padding: "1px 5px", borderRadius: 3, background: C.tealBg, color: C.teal }}>v9.0</span>
          </div>
          {/* Year level selector */}
          <div style={{ display: "flex", gap: 3, marginBottom: 6 }}>
            {["Year 7", "Year 8", "Year 9", "Year 10"].map((yr, i) => (
              <div key={i} style={{ flex: 1, background: i === 2 ? C.purple500 : C.grayRow, borderRadius: 4, padding: "3px 2px", textAlign: "center", fontSize: 7, fontWeight: 500, color: i === 2 ? "white" : C.grayLight }}>{yr}</div>
            ))}
          </div>
          {/* Curriculum tags */}
          <div style={{ display: "flex", gap: 3, marginBottom: 6, flexWrap: "wrap" }}>
            <span style={{ fontSize: 7, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.tealBg, color: C.teal }}>Australian Curriculum</span>
            <span style={{ fontSize: 7, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.purple100, color: C.purple500 }}>Biological Sciences</span>
            <span style={{ fontSize: 7, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.grayRow, color: C.gray }}>AC9S9U03</span>
          </div>
          {/* Content description line */}
          <div style={{ fontSize: 7, color: C.grayLight, lineHeight: 1.5, marginBottom: 6, borderLeft: `2px solid ${C.purple100}`, paddingLeft: 6 }}>Analyse how biological systems function and respond to external changes...</div>
          {/* Differentiation + checks */}
          <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
            {["Mild", "Medium", "Spicy"].map((level, i) => (
              <div key={i} style={{ flex: 1, background: i === 2 ? C.purple100 : C.grayRow, borderRadius: 4, padding: "3px 2px", textAlign: "center", fontSize: 7, fontWeight: 500, color: i === 2 ? C.purple500 : C.grayLight }}>{level}</div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {["Differentiated", "Aligned", "Printable"].map((label, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 2 }}>
                <span style={{ fontSize: 8, color: C.teal, fontWeight: 500 }}>&#10003;</span>
                <span style={{ fontSize: 7, color: C.gray }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ textAlign: "center", fontSize: 8, color: C.grayLight, marginBottom: 6 }}>Not a marketing claim. A mapped content descriptor.</div>
        <div style={{ textAlign: "center" }}><AdCTA text="See your curriculum — free" /></div>
      </div>
    </div>
  ),
  "24": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2: vibrant classroom, students in groups, teacher moving */}
      <img src="/ads/ad-24-classroom.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "65%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.7) 45%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "20%", background: "linear-gradient(to bottom, rgba(56,8,94,0.4) 0%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 6 }}>This is what happens when teachers have time to teach.</div>
        <div style={{ fontSize: 10, color: C.purple400, marginBottom: 12 }}>Every resource. Already made. Before the bell rings.</div>
        <AdCTA text="Start creating — it's free" />
      </div>
    </div>
  ),
  "27": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2: student writing, candid, warm desk lamp */}
      <img src="/ads/ad-27-student.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "55%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.7) 40%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "15%", background: "linear-gradient(to bottom, rgba(56,8,94,0.3) 0%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.25, marginBottom: 14 }}>Behind every great lesson is a teacher who had time to plan it.</div>
        <AdCTA text="Create better lessons — free" />
      </div>
    </div>
  ),
  "29": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2: teacher with knowing smirk, coffee in staffroom */}
      {/* TODO: add /ads/ad-29-secret.png */}
      <div style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0, background: "linear-gradient(135deg, #38085e 0%, #6b21a8 50%, #38085e 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "65%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.7) 45%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "20%", background: "linear-gradient(to bottom, rgba(56,8,94,0.4) 0%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 18, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 2 }}>Your colleagues think</div>
        <div style={{ fontSize: 20, fontWeight: 500, color: C.purple400, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 10 }}>you&apos;re just organised.</div>
        <div style={{ height: 0.5, background: "rgba(171,93,220,0.3)", width: 40, marginBottom: 8 }}></div>
        <div style={{ fontSize: 14, fontWeight: 500, color: "rgba(255,255,255,0.7)", letterSpacing: "-0.01em", fontStyle: "italic", marginBottom: 14 }}>Let them.</div>
        <AdCTA text="Keep your secret — it's free" />
      </div>
    </div>
  ),
  "31": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2: three students working at different levels */}
      <img src="/ads/ad-31-three-levels.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "65%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.75) 50%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "20%", background: "linear-gradient(to bottom, rgba(56,8,94,0.4) 0%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 18, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 2 }}>One class. Three levels.</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: C.purple400, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 10 }}>One teacher who was ready.</div>
        {/* Difficulty pills */}
        <div style={{ display: "flex", gap: 5, marginBottom: 12 }}>
          {[
            { level: "Mild", bg: "rgba(225,245,238,0.2)", color: "#9FE1CB" },
            { level: "Medium", bg: "rgba(250,238,218,0.2)", color: "#FAC775" },
            { level: "Spicy", bg: "rgba(250,236,231,0.2)", color: "#F5C4B3" },
          ].map((d, i) => (
            <span key={i} style={{ fontSize: 8, fontWeight: 500, padding: "3px 8px", borderRadius: 4, background: d.bg, color: d.color }}>{d.level}</span>
          ))}
        </div>
        <AdCTA text="Start creating — it's free" />
      </div>
    </div>
  ),
  "35": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 10 }}>tutero.ai</div>
        <div style={{ fontSize: 16, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.2 }}>Type the topic. Pick the year level. Done.</div>
        <div style={{ fontSize: 10, color: C.gray, marginTop: 4 }}>Three steps. Any subject. Under a minute.</div>
      </div>
      <div>
        {/* Numbered steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 14 }}>
          {[
            { n: "1", text: "Type the topic" },
            { n: "2", text: "Pick the year level" },
            { n: "3", text: "Done." },
          ].map((step, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 24, height: 24, borderRadius: 6, background: i === 2 ? C.purple500 : C.purple100, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 500, color: i === 2 ? "white" : C.purple500, flexShrink: 0 }}>{step.n}</div>
              <div style={{ fontSize: 14, fontWeight: 500, color: i === 2 ? C.purple500 : C.dark, letterSpacing: "-0.01em" }}>{step.text}</div>
            </div>
          ))}
        </div>
        {/* Timer */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginBottom: 10 }}>
          <span style={{ fontSize: 8, color: C.teal, fontWeight: 500 }}>&#10003;</span>
          <span style={{ fontSize: 20, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em" }}>0:47</span>
        </div>
        <div style={{ textAlign: "center" }}><AdCTA text="Try it free" /></div>
      </div>
    </div>
  ),
};
