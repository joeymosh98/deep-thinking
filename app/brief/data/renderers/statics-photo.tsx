"use client";
import React from "react";
import { C } from "../../lib/colors";
import { Logo } from "./static-shared";

/** Photo-based social static renderers: S01, S03, S05, S07, S09, S11, S13, S15 */
export const photoStaticRenderers: Record<string, () => React.JSX.Element> = {

  /* ─── S01: Sunday scaries — candid photo + minimal text ─── */
  "S01": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", fontFamily: "'Satoshi', Arial, sans-serif" }}>
      <img src="/social/sunday-scaries.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", position: "absolute", top: 0, left: 0 }} />
      {/* Subtle vignette — edges only, not directional */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, boxShadow: "inset 0 0 80px 30px rgba(0,0,0,0.4)" }} />
      {/* Text — top left, in the dark space */}
      <div style={{ position: "absolute", top: 16, left: 16, zIndex: 1, maxWidth: "70%" }}>
        <div style={{
          display: "inline-block", background: "rgba(0,0,0,0.45)", padding: "6px 10px", borderRadius: 6,
        }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: "white", lineHeight: 1.3 }}>
            Sunday, 10pm. Still planning.
          </span>
        </div>
      </div>
      <Logo />
    </div>
  ),

  /* ─── S03: "Just use ChatGPT" — candid teacher + hook text ─── */
  "S03": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", fontFamily: "'Satoshi', Arial, sans-serif" }}>
      <img src="/social/chatgpt-vs-reality.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%", position: "absolute", top: 0, left: 0 }} />
      {/* Very subtle vignette */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, boxShadow: "inset 0 0 60px 15px rgba(0,0,0,0.15)" }} />
      {/* Hook text — top, semi-transparent strip */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 1, padding: "14px 14px 12px" }}>
        <div style={{
          display: "inline-block", background: "rgba(255,255,255,0.88)", padding: "8px 12px", borderRadius: 8,
          backdropFilter: "blur(8px)",
        }}>
          <span style={{ color: C.purple500, fontSize: 14, fontWeight: 700 }}>&ldquo;</span>
          <span style={{ fontSize: 14, fontWeight: 700, color: C.dark }}>Just use ChatGPT</span>
          <span style={{ color: C.purple500, fontSize: 14, fontWeight: 700 }}>&rdquo;</span>
        </div>
      </div>
      <Logo light={false} />
    </div>
  ),

  /* ─── S05: Before my coffee got cold — candid staffroom photo ─── */
  "S05": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", fontFamily: "'Satoshi', Arial, sans-serif" }}>
      <img src="/social/before-coffee.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%", position: "absolute", top: 0, left: 0 }} />
      {/* Warm vignette */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, boxShadow: "inset 0 0 80px 25px rgba(0,0,0,0.3)" }} />
      {/* Text — bottom left, text strip */}
      <div style={{ position: "absolute", bottom: 16, left: 14, zIndex: 1, maxWidth: "80%" }}>
        <div style={{
          display: "inline-block", background: "rgba(0,0,0,0.5)", padding: "7px 11px", borderRadius: 6,
        }}>
          <span style={{ fontSize: 12, fontWeight: 700, color: "white", lineHeight: 1.3 }}>
            Made this before my coffee got cold
          </span>
        </div>
      </div>
      <Logo />
    </div>
  ),

  /* ─── S07: Report writing season — Nano Banana Pro photo + text overlay ─── */
  "S07": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", fontFamily: "'Satoshi', Arial, sans-serif" }}>
      <img src="/social/report-season.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, boxShadow: "inset 0 0 80px 30px rgba(0,0,0,0.4)" }} />
      <div style={{ position: "absolute", top: 16, left: 16, zIndex: 1, maxWidth: "75%" }}>
        <div style={{ display: "inline-block", background: "rgba(0,0,0,0.45)", padding: "6px 10px", borderRadius: 6 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "white", lineHeight: 1.3 }}>
            32 reports down. 187 to go.
          </span>
        </div>
      </div>
      <Logo />
    </div>
  ),

  /* ─── S09: Cover lesson panic — Nano Banana Pro photo + staccato overlay ─── */
  "S09": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", fontFamily: "'Satoshi', Arial, sans-serif" }}>
      <img src="/social/cover-lesson-panic.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 50%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, boxShadow: "inset 0 0 70px 25px rgba(0,0,0,0.35)" }} />
      <div style={{ position: "absolute", top: 16, left: 14, zIndex: 1 }}>
        {["Absent colleague.", "Period 1.", "No plan."].map((line, i) => (
          <div key={i} style={{ marginBottom: 4 }}>
            <span style={{
              display: "inline-block", background: "rgba(0,0,0,0.5)", padding: "4px 9px", borderRadius: 5,
              fontSize: 12, fontWeight: 700, color: "white", lineHeight: 1.3,
            }}>{line}</span>
          </div>
        ))}
      </div>
      <Logo />
    </div>
  ),

  /* ─── S11: Parents evening prep — Nano Banana Pro photo + text overlay ─── */
  "S11": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", fontFamily: "'Satoshi', Arial, sans-serif" }}>
      <img src="/social/parents-evening.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 45%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, boxShadow: "inset 0 0 60px 20px rgba(0,0,0,0.2)" }} />
      <div style={{ position: "absolute", top: 14, left: 14, zIndex: 1, maxWidth: "75%" }}>
        <div style={{ display: "inline-block", background: "rgba(255,255,255,0.85)", padding: "7px 11px", borderRadius: 7, backdropFilter: "blur(6px)" }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: C.dark, lineHeight: 1.3 }}>
            Parents evening in 4 hours
          </span>
        </div>
      </div>
      <Logo light={false} />
    </div>
  ),

  /* ─── S13: Marking tower of doom — Nano Banana 2 photo + deadpan text ─── */
  "S13": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", fontFamily: "'Satoshi', Arial, sans-serif", background: "linear-gradient(165deg, #2a1a3e 0%, #1a0a2e 40%, #0f0818 100%)" }}>
      {/* Staffroom ambient glow — warm fluorescent feel */}
      <div style={{ position: "absolute", top: "15%", left: "20%", width: "60%", height: "40%", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(255,200,120,0.08) 0%, transparent 70%)" }} />
      {/* Stacked book shapes — abstract representation */}
      <div style={{ position: "absolute", bottom: "18%", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
        {[
          { w: 70, h: 6, c: "rgba(180,120,80,0.35)", r: -2 },
          { w: 65, h: 6, c: "rgba(100,140,180,0.3)", r: 1 },
          { w: 72, h: 6, c: "rgba(180,80,80,0.3)", r: -1 },
          { w: 68, h: 6, c: "rgba(120,160,100,0.3)", r: 2 },
          { w: 66, h: 6, c: "rgba(160,120,180,0.35)", r: -1 },
          { w: 70, h: 6, c: "rgba(180,160,80,0.3)", r: 0 },
          { w: 64, h: 6, c: "rgba(100,120,180,0.3)", r: 1 },
          { w: 71, h: 6, c: "rgba(180,100,100,0.3)", r: -2 },
        ].map((b, i) => (
          <div key={i} style={{ width: b.w, height: b.h, borderRadius: 2, background: b.c, transform: `rotate(${b.r}deg)` }} />
        ))}
      </div>
      {/* Eyes peeking — two dots */}
      <div style={{ position: "absolute", bottom: "55%", left: "50%", transform: "translateX(-50%)", display: "flex", gap: 12 }}>
        <div style={{ width: 6, height: 4, borderRadius: "50%", background: "rgba(255,255,255,0.5)" }} />
        <div style={{ width: 6, height: 4, borderRadius: "50%", background: "rgba(255,255,255,0.5)" }} />
      </div>
      {/* Awaiting image badge */}
      <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", zIndex: 2 }}>
        <div style={{ fontSize: 7, fontWeight: 500, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap" }}>Nano Banana 2 — awaiting image</div>
      </div>
      {/* Text overlay */}
      <div style={{ position: "absolute", top: 16, left: 16, zIndex: 1, maxWidth: "75%" }}>
        <div style={{ display: "inline-block", background: "rgba(0,0,0,0.45)", padding: "6px 10px", borderRadius: 6 }}>
          <span style={{ fontSize: 14, fontWeight: 700, color: "white", lineHeight: 1.3 }}>
            Current status: buried
          </span>
        </div>
      </div>
      <Logo />
    </div>
  ),

  /* ─── S15: Staffroom discovery — Nano Banana 2 photo + text overlay ─── */
  "S15": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden", fontFamily: "'Satoshi', Arial, sans-serif", background: "linear-gradient(170deg, #1a1a2e 0%, #16213e 50%, #0f0818 100%)" }}>
      {/* Screen glow — the laptop light hitting faces */}
      <div style={{ position: "absolute", bottom: "30%", left: "50%", transform: "translateX(-50%)", width: "50%", height: "30%", borderRadius: "50%", background: "radial-gradient(ellipse, rgba(130,180,255,0.1) 0%, transparent 70%)" }} />
      {/* Three silhouette figures — abstract circles for heads */}
      <div style={{ position: "absolute", bottom: "35%", left: "50%", transform: "translateX(-50%)", display: "flex", gap: 16, alignItems: "flex-end" }}>
        {/* Left teacher — leaning in */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: "rotate(8deg)" }}>
          <div style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(255,255,255,0.12)" }} />
          <div style={{ width: 22, height: 26, borderRadius: "8px 8px 4px 4px", background: "rgba(255,255,255,0.07)", marginTop: 3 }} />
        </div>
        {/* Centre teacher — leaning back, smug */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 4 }}>
          <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(255,255,255,0.15)" }} />
          <div style={{ width: 24, height: 28, borderRadius: "8px 8px 4px 4px", background: "rgba(255,255,255,0.09)", marginTop: 3 }} />
        </div>
        {/* Right teacher — leaning in, phone out */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: "rotate(-6deg)" }}>
          <div style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(255,255,255,0.12)" }} />
          <div style={{ width: 22, height: 26, borderRadius: "8px 8px 4px 4px", background: "rgba(255,255,255,0.07)", marginTop: 3 }} />
        </div>
      </div>
      {/* Laptop shape */}
      <div style={{ position: "absolute", bottom: "25%", left: "50%", transform: "translateX(-50%)" }}>
        <div style={{ width: 40, height: 24, borderRadius: "3px 3px 0 0", background: "rgba(130,180,255,0.12)", border: "1px solid rgba(130,180,255,0.15)" }} />
        <div style={{ width: 50, height: 3, borderRadius: "0 0 3px 3px", background: "rgba(255,255,255,0.08)", marginTop: 1 }} />
      </div>
      {/* Mug shapes — background clutter */}
      <div style={{ position: "absolute", bottom: "24%", right: "18%", width: 10, height: 12, borderRadius: "2px 2px 3px 3px", background: "rgba(255,255,255,0.05)" }} />
      <div style={{ position: "absolute", bottom: "24%", left: "15%", width: 8, height: 10, borderRadius: "2px 2px 3px 3px", background: "rgba(255,255,255,0.04)" }} />
      {/* Awaiting image badge */}
      <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", zIndex: 2 }}>
        <div style={{ fontSize: 7, fontWeight: 500, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em", textTransform: "uppercase", whiteSpace: "nowrap" }}>Nano Banana 2 — awaiting image</div>
      </div>
      {/* Text overlay */}
      <div style={{ position: "absolute", top: 16, left: 16, zIndex: 1, maxWidth: "80%" }}>
        <div style={{ display: "inline-block", background: "rgba(0,0,0,0.45)", padding: "6px 10px", borderRadius: 6 }}>
          <span style={{ fontSize: 13, fontWeight: 700, color: "white", lineHeight: 1.3 }}>
            When your colleague finds out about Tutero
          </span>
        </div>
      </div>
      <Logo />
    </div>
  ),
};
