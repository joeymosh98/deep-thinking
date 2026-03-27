"use client";
import React from "react";
import { C } from "../../lib/colors";
import { Logo } from "./static-shared";

/** Carousel social static renderers — each returns an array of page elements */
export const carouselStaticRenderers: Record<string, () => React.JSX.Element[]> = {

  /* ─── S16: The Tutero workflow — 3-page "Open. Create. Teach." carousel ─── */
  "S16": () => [
    /* Page 1 — Hook / cover */
    <div key="p1" style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.purple900, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 20,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 40% 30%, rgba(131,46,197,0.15) 0%, transparent 65%)" }} />
      <div style={{ fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, color: "rgba(255,255,255,0.4)", marginBottom: 16, zIndex: 1 }}>How it works</div>
      <div style={{ fontSize: 42, fontWeight: 900, color: C.ivory, lineHeight: 1.05, textAlign: "center", letterSpacing: "-0.03em", zIndex: 1 }}>
        Open.<br />Create.<br />Teach.
      </div>
      <div style={{ width: 30, height: 1, background: `${C.purple500}66`, margin: "16px 0", zIndex: 1 }} />
      <div style={{ fontSize: 9, fontWeight: 400, color: "rgba(255,255,255,0.35)", textAlign: "center", zIndex: 1, maxWidth: 160 }}>
        3 steps. Under a minute. Every subject.
      </div>
      <Logo />
    </div>,

    /* Page 2 — The product */
    <div key="p2" style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.purple900, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 24,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 60% 50%, rgba(131,46,197,0.1) 0%, transparent 60%)" }} />
      {/* Step indicators */}
      <div style={{ display: "flex", flexDirection: "column", gap: 24, zIndex: 1, width: "80%" }}>
        {[
          { num: "1", label: "Open Tutero", sub: "Free. No sign-up wall." },
          { num: "2", label: "Pick your subject & year", sub: "Maths, Science, English — all of them." },
          { num: "3", label: "Get your resource", sub: "Curriculum-aligned. Differentiated. Done." },
        ].map((step) => (
          <div key={step.num} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%", background: C.purple500,
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
            }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: "white" }}>{step.num}</span>
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.ivory, lineHeight: 1.3 }}>{step.label}</div>
              <div style={{ fontSize: 9, fontWeight: 400, color: "rgba(255,255,255,0.45)", marginTop: 2 }}>{step.sub}</div>
            </div>
          </div>
        ))}
      </div>
      <Logo />
    </div>,

    /* Page 3 — CTA close */
    <div key="p3" style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.purple900, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 20,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 50% 40%, rgba(131,46,197,0.12) 0%, transparent 65%)" }} />
      <div style={{ fontSize: 48, fontWeight: 900, color: "#FFC700", letterSpacing: "-0.03em", lineHeight: 0.9, zIndex: 1 }}>47</div>
      <div style={{ fontSize: 16, fontWeight: 500, color: C.purple500, marginTop: 4, zIndex: 1 }}>seconds</div>
      <div style={{ width: 30, height: 1, background: `${C.purple500}66`, margin: "14px 0", zIndex: 1 }} />
      <div style={{ fontSize: 11, fontWeight: 400, color: "rgba(255,255,255,0.55)", textAlign: "center", zIndex: 1, maxWidth: 180, marginBottom: 16 }}>
        That&apos;s all it takes. Try it free.
      </div>
      <div style={{ fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.3)", letterSpacing: "0.06em", textTransform: "uppercase", zIndex: 1 }}>Link in bio</div>
      <Logo />
    </div>,
  ],

  /* ─── S17: 5 things teachers didn't know about AI — 5-page educational carousel ─── */
  "S17": () => [
    /* Page 1 — Cover */
    <div key="p1" style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.ivory, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 24,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 50% 40%, rgba(243,213,252,0.15) 0%, transparent 55%)" }} />
      <div style={{ fontSize: 64, fontWeight: 900, color: C.purple500, lineHeight: 0.85, zIndex: 1 }}>5</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: C.dark, textAlign: "center", marginTop: 8, zIndex: 1, lineHeight: 1.3 }}>
        things teachers<br />didn&apos;t know AI could do
      </div>
      <div style={{ width: 30, height: 1, background: C.grayBorder, margin: "14px 0", zIndex: 1 }} />
      <div style={{ fontSize: 8, fontWeight: 400, color: "rgba(90,90,112,0.5)", zIndex: 1 }}>Save this for later</div>
      <Logo light={false} />
    </div>,

    /* Page 2 — Point 1 */
    <div key="p2" style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.ivory, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: 24,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 30% 60%, rgba(243,213,252,0.12) 0%, transparent 55%)" }} />
      <div style={{ fontSize: 48, fontWeight: 900, color: C.purple500, lineHeight: 0.85, zIndex: 1, marginBottom: 12 }}>01</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: C.dark, lineHeight: 1.3, zIndex: 1, marginBottom: 8 }}>
        Differentiate in seconds, not hours
      </div>
      <div style={{ fontSize: 10, fontWeight: 400, color: C.gray, lineHeight: 1.6, zIndex: 1, maxWidth: "90%" }}>
        AI can create three ability levels of the same resource automatically. Same learning objective, different scaffolding.
      </div>
      <Logo light={false} />
    </div>,

    /* Page 3 — Point 2 */
    <div key="p3" style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.ivory, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: 24,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 70% 40%, rgba(243,213,252,0.12) 0%, transparent 55%)" }} />
      <div style={{ fontSize: 48, fontWeight: 900, color: C.purple500, lineHeight: 0.85, zIndex: 1, marginBottom: 12 }}>02</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: C.dark, lineHeight: 1.3, zIndex: 1, marginBottom: 8 }}>
        Align to your exact curriculum
      </div>
      <div style={{ fontSize: 10, fontWeight: 400, color: C.gray, lineHeight: 1.6, zIndex: 1, maxWidth: "90%" }}>
        Not generic worksheets. Resources mapped to your specific curriculum framework and year group objectives.
      </div>
      <Logo light={false} />
    </div>,

    /* Page 4 — Point 3 */
    <div key="p4" style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.ivory, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", justifyContent: "center",
      padding: 24,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 40% 70%, rgba(243,213,252,0.12) 0%, transparent 55%)" }} />
      <div style={{ fontSize: 48, fontWeight: 900, color: C.purple500, lineHeight: 0.85, zIndex: 1, marginBottom: 12 }}>03</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: C.dark, lineHeight: 1.3, zIndex: 1, marginBottom: 8 }}>
        Cover any subject — even the ones you don&apos;t teach
      </div>
      <div style={{ fontSize: 10, fontWeight: 400, color: C.gray, lineHeight: 1.6, zIndex: 1, maxWidth: "90%" }}>
        Cover lesson for Year 8 Geography but you teach Maths? Sorted. Every subject, every year group.
      </div>
      <Logo light={false} />
    </div>,

    /* Page 5 — CTA close */
    <div key="p5" style={{
      width: "100%", height: "100%", position: "relative", overflow: "hidden",
      background: C.ivory, fontFamily: "'Satoshi', Arial, sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 24,
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, background: "radial-gradient(ellipse at 50% 50%, rgba(243,213,252,0.15) 0%, transparent 55%)" }} />
      <div style={{ fontSize: 16, fontWeight: 700, color: C.dark, textAlign: "center", lineHeight: 1.3, zIndex: 1 }}>
        Try it yourself
      </div>
      <div style={{ width: 24, height: 1, background: C.grayBorder, margin: "12px 0", zIndex: 1 }} />
      <div style={{ fontSize: 10, fontWeight: 400, color: C.gray, textAlign: "center", zIndex: 1, maxWidth: 180, marginBottom: 4 }}>
        Free. Every subject. No catch.
      </div>
      <div style={{ fontSize: 9, fontWeight: 500, color: C.purple500, letterSpacing: "0.06em", textTransform: "uppercase", zIndex: 1, marginTop: 8 }}>Link in bio</div>
      <Logo light={false} />
    </div>,
  ],
};
