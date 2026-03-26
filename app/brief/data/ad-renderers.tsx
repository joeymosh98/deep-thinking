"use client";
import React from "react";
import { C } from "../lib/colors";

/* ─── RENDER FUNCTIONS FOR AD MOCKUPS ─── */
export const MockResource = ({ title, subject, subjectColor, subjectBg, showDiff = true, showLines = true, extra = null }: { title: string; subject?: string; subjectColor?: string; subjectBg?: string; showDiff?: boolean; showLines?: boolean; extra?: React.ReactNode }) => (
  <div style={{ background: "white", borderRadius: 8, padding: 12, border: `0.5px solid rgba(131,46,197,0.12)` }}>
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
      <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500 }}>{title}</div>
      {subject && <span style={{ fontSize: 7, fontWeight: 500, padding: "1px 5px", borderRadius: 3, background: subjectBg, color: subjectColor }}>{subject}</span>}
    </div>
    {showDiff && <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
      <div style={{ flex: 1, background: C.grayRow, borderRadius: 4, padding: "4px 3px", textAlign: "center", fontSize: 7, fontWeight: 500, color: C.gray }}>Mild</div>
      <div style={{ flex: 1, background: C.grayRow, borderRadius: 4, padding: "4px 3px", textAlign: "center", fontSize: 7, fontWeight: 500, color: C.gray }}>Medium</div>
      <div style={{ flex: 1, background: C.purple100, borderRadius: 4, padding: "4px 3px", textAlign: "center", fontSize: 7, fontWeight: 500, color: C.purple500 }}>Spicy</div>
    </div>}
    {showLines && <>
      <div style={{ height: 1.5, background: C.grayBorder, borderRadius: 1, marginBottom: 2 }}></div>
      <div style={{ height: 1.5, background: C.grayBorder, borderRadius: 1, width: "70%", marginBottom: 2 }}></div>
      <div style={{ height: 1.5, background: C.grayBorder, borderRadius: 1, width: "85%" }}></div>
    </>}
    {extra}
  </div>
);

export const MockChatGPT = ({ lines }: { lines: React.ReactNode }) => (
  <div style={{ background: "#2D2D2D", borderRadius: 8, padding: 10 }}>
    <div style={{ fontSize: 8, color: "#888", fontWeight: 500, marginBottom: 4 }}>ChatGPT</div>
    <div style={{ fontSize: 8, color: "#AAA", lineHeight: 1.6, fontFamily: "monospace" }}>{lines}</div>
  </div>
);

export const AdCTA = ({ text }: { text: string }) => (
  <div style={{ display: "inline-block", background: C.purple500, color: "white", fontSize: 10, fontWeight: 500, padding: "7px 16px", borderRadius: 6 }}>{text}</div>
);

export const adRenderers: Record<string, () => React.ReactNode> = {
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
  "04": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 14 }}>tutero.ai</div>
        <div style={{ fontSize: 28, fontWeight: 500, color: C.dark, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 4 }}>Sunday, 10pm.</div>
        <div style={{ fontSize: 13, color: C.gray }}>Still making Monday&apos;s worksheets?</div>
      </div>
      <div style={{ textAlign: "left" }}>
        <MockResource title="Monday Period 1 — Fractions" extra={
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 6 }}>
            <span style={{ fontSize: 7, fontWeight: 500, padding: "1px 5px", borderRadius: 3, background: C.purple100, color: C.purple500 }}>Mathematics</span>
            <span style={{ fontSize: 8, color: C.purple400, fontWeight: 500 }}>Created in 47 seconds</span>
          </div>
        } />
        <div style={{ textAlign: "center", fontSize: 10, color: C.gray, margin: "8px 0" }}>Curriculum-aligned. Differentiated. Ready to print.</div>
        <div style={{ textAlign: "center" }}><AdCTA text="Get your Sundays back" /></div>
      </div>
    </div>
  ),
  "05": () => (
    <div style={{ background: C.purple900, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative" }}>
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>tutero.ai</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 6 }}>
        <span style={{ fontSize: 52, fontWeight: 500, color: "white", letterSpacing: "-0.04em" }}>47</span>
        <span style={{ fontSize: 16, fontWeight: 500, color: C.purple400 }}>seconds</span>
      </div>
      <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", lineHeight: 1.6, marginBottom: 18, maxWidth: 200 }}>That&apos;s how long it takes to create a curriculum-aligned, differentiated worksheet.</div>
      <div style={{ height: 0.5, background: "rgba(171,93,220,0.3)", width: 140, marginBottom: 18 }}></div>
      <div style={{ display: "flex", gap: 20, marginBottom: 18 }}>
        {[["3", "difficulty levels"], ["15", "questions"], ["1", "answer key"]].map(([n, l], i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 500, color: "white" }}>{n}</div>
            <div style={{ fontSize: 8, color: "rgba(255,255,255,0.35)" }}>{l}</div>
          </div>
        ))}
      </div>
      <AdCTA text="Try it free" />
    </div>
  ),
  "06": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 10 }}>tutero.ai</div>
        <div style={{ fontSize: 16, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 8 }}>You typed this into ChatGPT:</div>
        <div style={{ background: C.grayRow, borderRadius: 8, padding: 10, marginBottom: 8 }}>
          <div style={{ fontSize: 10, color: C.gray, lineHeight: 1.5, fontStyle: "italic" }}>&quot;Make me a Year 8 quiz on photosynthesis with 15 questions at three difficulty levels aligned to the Australian Curriculum&quot;</div>
        </div>
        <div style={{ fontSize: 16, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.15 }}>Then spent 45 minutes formatting the result.</div>
      </div>
      <div>
        <div style={{ fontSize: 10, color: C.purple500, fontWeight: 500, marginBottom: 6, textAlign: "center" }}>With Tutero, that same prompt gives you:</div>
        <MockResource title="Year 8 Science — Photosynthesis" subject="Australian Curriculum" subjectColor={C.teal} subjectBg={C.tealBg} extra={
          <div style={{ textAlign: "right", marginTop: 4 }}><span style={{ fontSize: 7, color: C.purple400, fontWeight: 500 }}>Ready to print</span></div>
        } />
        <div style={{ marginTop: 10, textAlign: "center" }}><AdCTA text="Skip the formatting →" /></div>
      </div>
    </div>
  ),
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
  "10": () => (
    <div style={{ background: C.purple900, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative" }}>
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>tutero.ai</div>
      <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, marginBottom: 16, maxWidth: 220 }}>Teachers are creative professionals trapped in administrative workflows.</div>
      <div style={{ height: 0.5, background: "rgba(171,93,220,0.25)", width: 80, marginBottom: 16 }}></div>
      <div style={{ fontSize: 26, fontWeight: 500, color: "white", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}>We&apos;re fixing that.</div>
      <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", lineHeight: 1.6, marginBottom: 16 }}>The AI teaching platform.<br />Any subject. Any resource. Free.</div>
      <AdCTA text="Start creating" />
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
  "12": () => (
    <div style={{ background: C.purple900, width: "100%", height: "100%", display: "flex", flexDirection: "column", position: "relative" }}>
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.5)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ display: "flex", flex: 1 }}>
        {/* Before side */}
        <div style={{ flex: 1, background: "rgba(0,0,0,0.25)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 14 }}>
          <div style={{ fontSize: 22, fontWeight: 500, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>10pm</div>
          <div style={{ width: 20, height: 20, border: "1.5px solid rgba(255,255,255,0.25)", borderRadius: 3, transform: "rotate(8deg)", marginBottom: 4 }} />
          <div style={{ width: 16, height: 16, border: "1.5px solid rgba(255,255,255,0.15)", borderRadius: 3, transform: "rotate(-5deg)", marginBottom: 6 }} />
          <div style={{ fontSize: 8, color: "rgba(255,255,255,0.3)", fontWeight: 500 }}>Sunday you</div>
        </div>
        {/* Divider */}
        <div style={{ width: 2, background: `linear-gradient(to bottom, ${C.purple500}, ${C.purple400})` }} />
        {/* After side */}
        <div style={{ flex: 1, background: "rgba(131,46,197,0.1)", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 14 }}>
          <div style={{ width: 28, height: 4, background: C.purple400, borderRadius: 2, marginBottom: 4 }} />
          <div style={{ width: 28, height: 4, background: C.purple400, borderRadius: 2, marginBottom: 4, opacity: 0.6 }} />
          <div style={{ width: 28, height: 4, background: C.purple400, borderRadius: 2, marginBottom: 8, opacity: 0.3 }} />
          <div style={{ fontSize: 8, color: C.purple400, fontWeight: 500 }}>Tutero you</div>
        </div>
      </div>
      <div style={{ padding: "12px 18px", textAlign: "center" }}>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 8 }}>Same teacher. Different week.</div>
        <AdCTA text="Transform your week" />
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
            <span style={{ color: C.purple500 }}>4 on Tutero</span> &middot; <span style={{ color: C.grayLight }}>This is you →</span>
          </div>
        </div>
        <div style={{ textAlign: "center" }}><AdCTA text="Catch up — it's free" /></div>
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
                <div style={{ position: "absolute", top: 2, right: 3, fontSize: 8, color: "#E55", fontWeight: 500 }}>✕</div>
              </div>
            ))}
          </div>
          {/* Arrow */}
          <div style={{ fontSize: 14, color: C.purple400 }}>→</div>
          {/* Tutero logo with check */}
          <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(131,46,197,0.2)", border: `1.5px solid ${C.purple400}`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative" }}>
            <div style={{ fontSize: 10, color: C.purple400, fontWeight: 500 }}>tutero</div>
            <div style={{ position: "absolute", top: -4, right: -4, width: 14, height: 14, borderRadius: "50%", background: C.teal, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, color: "white" }}>✓</div>
          </div>
        </div>
        <div style={{ textAlign: "center" }}><AdCTA text="Replace the stack" /></div>
      </div>
    </div>
  ),
  "15": () => (
    <div style={{ background: C.purple900, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative" }}>
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>tutero.ai</div>
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: 22, fontWeight: 500, color: "white", letterSpacing: "-0.03em", lineHeight: 1.15, marginBottom: 6 }}>You didn&apos;t become a teacher</div>
        <div style={{ fontSize: 22, fontWeight: 500, color: C.purple400, letterSpacing: "-0.03em", lineHeight: 1.15, marginBottom: 20 }}>to be a content creator.</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", lineHeight: 1.6, marginBottom: 18 }}>Get back to the part you&apos;re actually great at.</div>
        <AdCTA text="Teach more. Format less." />
      </div>
    </div>
  ),
  "16": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 14 }}>tutero.ai</div>
        <div style={{ fontSize: 14, fontWeight: 500, color: C.dark, letterSpacing: "-0.02em", lineHeight: 1.15, marginBottom: 4 }}>Period 1 starts in 12 minutes.</div>
        <div style={{ fontSize: 10, color: C.gray }}>Your resource is ready in 47 seconds.</div>
      </div>
      <div>
        {/* Clock */}
        <div style={{ fontSize: 42, fontWeight: 500, color: C.dark, letterSpacing: "-0.03em", marginBottom: 12 }}>8:48</div>
        <div style={{ fontSize: 8, color: C.grayLight, marginBottom: 8 }}>am</div>
        {/* Progress bar */}
        <div style={{ background: C.grayBorder, borderRadius: 4, height: 8, overflow: "hidden", marginBottom: 6, position: "relative" }}>
          <div style={{ width: "100%", height: "100%", background: C.purple500, borderRadius: 4 }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontSize: 8, color: C.purple500, fontWeight: 500 }}>✓ Complete</span>
          <span style={{ fontSize: 8, color: C.grayLight }}>47 sec</span>
        </div>
        <AdCTA text="Never scramble again" />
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
  "18": () => (
    <div style={{ background: C.ivory, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "space-between", textAlign: "center" }}>
      <div>
        <div style={{ fontSize: 8, letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 500, color: C.purple500, marginBottom: 14 }}>tutero.ai</div>
        <div style={{ fontSize: 28, fontWeight: 500, color: C.purple500, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 4 }}>5 hours a week.</div>
        <div style={{ fontSize: 10, color: C.gray }}>That&apos;s a dinner. A workout. A bedtime story you stopped missing.</div>
      </div>
      <div>
        <div style={{ display: "flex", justifyContent: "center", gap: 14, marginBottom: 14 }}>
          {[
            { icon: "🍽", label: "Dinner" },
            { icon: "🏃", label: "Workout" },
            { icon: "📖", label: "Bedtime story" },
          ].map((v, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: C.purple100, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, marginBottom: 4 }}>{v.icon}</div>
              <div style={{ fontSize: 7, color: C.gray, fontWeight: 500 }}>{v.label}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 9, color: C.grayLight, marginBottom: 10 }}>Every week. Back to you.</div>
        <AdCTA text="Get your time back" />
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
};
