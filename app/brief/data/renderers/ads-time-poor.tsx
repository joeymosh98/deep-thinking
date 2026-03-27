"use client";
import React from "react";
import { C } from "../../lib/colors";
import { MockResource, AdCTA } from "./ad-shared";

export const timePoorRenderers: Record<string, () => React.ReactNode> = {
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
          <span style={{ fontSize: 8, color: C.purple500, fontWeight: 500 }}>&#x2713; Complete</span>
          <span style={{ fontSize: 8, color: C.grayLight }}>47 sec</span>
        </div>
        <AdCTA text="Never scramble again" />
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
            { icon: "\uD83C\uDF7D", label: "Dinner" },
            { icon: "\uD83C\uDFC3", label: "Workout" },
            { icon: "\uD83D\uDCD6", label: "Bedtime story" },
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
  "21": () => (
    <div style={{ background: C.purple900, width: "100%", height: "100%", padding: "20px 18px", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", position: "relative", overflow: "hidden" }}>
      {/* Radial glow behind the headline */}
      <div style={{ position: "absolute", top: "20%", left: "50%", transform: "translateX(-50%)", width: "160%", height: "40%", background: "radial-gradient(ellipse, rgba(131,46,197,0.15) 0%, transparent 65%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.5)" }}>tutero.ai</div>
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, color: C.purple400, marginBottom: 12 }}>The compound effect</div>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 6, marginBottom: 4 }}>
          <span style={{ fontSize: 32, fontWeight: 500, color: "white", letterSpacing: "-0.03em" }}>47s</span>
          <span style={{ fontSize: 22, color: C.purple400, fontWeight: 500 }}>&times;</span>
          <span style={{ fontSize: 32, fontWeight: 500, color: "white", letterSpacing: "-0.03em" }}>365</span>
        </div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", marginBottom: 16, maxWidth: 200 }}>That&apos;s 4,000 hours given back to teachers this year.</div>
        <div style={{ height: 0.5, background: "rgba(171,93,220,0.3)", width: 120, margin: "0 auto 16px" }}></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
          {[["12,000", "teachers"], ["4,000", "hours saved"], ["200,000+", "resources created"]].map(([n, l], i) => (
            <div key={i} style={{ display: "flex", alignItems: "baseline", gap: 8, justifyContent: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 500, color: "white", letterSpacing: "-0.02em", minWidth: 70, textAlign: "right" }}>{n}</div>
              <div style={{ fontSize: 8, color: "rgba(255,255,255,0.35)", textAlign: "left" }}>{l}</div>
            </div>
          ))}
        </div>
        <AdCTA text="Add your time back" />
        <div style={{ fontSize: 8, color: "rgba(255,255,255,0.2)", marginTop: 8 }}>Free for every teacher</div>
      </div>
    </div>
  ),
  "25": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2: parent + child reading together, warm lamp light */}
      <img src="/ads/ad-25-evening.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 25%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "60%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.65) 45%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "15%", background: "linear-gradient(to bottom, rgba(56,8,94,0.3) 0%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 22, fontWeight: 500, color: "white", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 2 }}>Tuesday, 7pm.</div>
        <div style={{ fontSize: 22, fontWeight: 500, color: C.purple400, letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 10 }}>You&apos;re here.</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", lineHeight: 1.5, marginBottom: 12 }}>Not at your desk. Not planning tomorrow. Here.</div>
        <AdCTA text="Get your evenings back" />
      </div>
    </div>
  ),
  "28": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2: golden morning light through classroom windows, empty desks */}
      <img src="/ads/ad-28-morning.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "65%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.7) 45%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 18, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 2 }}>Monday morning.</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 2 }}>Coffee&apos;s hot.</div>
        <div style={{ fontSize: 18, fontWeight: 500, color: C.purple400, letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 10 }}>Resources are done.</div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", marginBottom: 12 }}>What if every week started like this?</div>
        <AdCTA text="Start your week ready" />
      </div>
    </div>
  ),
  "30": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2: teacher casually handing resource to impressed colleague */}
      {/* TODO: add /ads/ad-30-brag.png */}
      <div style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0, background: "linear-gradient(135deg, #38085e 0%, #6b21a8 50%, #38085e 100%)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "70%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.75) 50%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "20%", background: "linear-gradient(to bottom, rgba(56,8,94,0.4) 0%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 11, fontWeight: 500, color: C.purple400, letterSpacing: "-0.01em", marginBottom: 6 }}>&ldquo;</div>
        <div style={{ fontSize: 19, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 2 }}>Oh this?</div>
        <div style={{ fontSize: 19, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 10 }}>I just threw it together.</div>
        <div style={{ fontSize: 10, color: C.purple400, fontStyle: "italic", marginBottom: 14 }}>&mdash; You, 47 seconds after opening Tutero.</div>
        <AdCTA text="Throw something together" />
      </div>
    </div>
  ),
  "33": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2: young first-year teacher at cluttered desk, overwhelmed but hopeful */}
      <img src="/ads/ad-33-year-one.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 25%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "65%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.75) 50%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "20%", background: "linear-gradient(to bottom, rgba(56,8,94,0.4) 0%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 16, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.25, marginBottom: 2 }}>First year teaching.</div>
        <div style={{ fontSize: 16, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.25, marginBottom: 2 }}>No resource library.</div>
        <div style={{ fontSize: 16, fontWeight: 500, color: C.purple400, letterSpacing: "-0.02em", lineHeight: 1.25, marginBottom: 10 }}>No time to build one.</div>
        <div style={{ height: 0.5, background: "rgba(171,93,220,0.3)", width: 50, marginBottom: 8 }}></div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", marginBottom: 14 }}>Now you don&apos;t have to.</div>
        <AdCTA text="Build your library — free" />
      </div>
    </div>
  ),
};
