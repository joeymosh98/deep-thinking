"use client";
import React from "react";
import { C } from "../../lib/colors";
import { AdCTA } from "./ad-shared";

export const brandAnthemRenderers: Record<string, () => React.ReactNode> = {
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
  "26": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2: teacher at whiteboard mid-gesture, documentary style */}
      <img src="/ads/ad-26-teaching.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 20%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "60%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.7) 45%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "20%", background: "linear-gradient(to bottom, rgba(56,8,94,0.4) 0%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase", fontWeight: 500, color: C.purple400, marginBottom: 8 }}>The AI teaching platform</div>
        <div style={{ fontSize: 22, fontWeight: 500, color: "white", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 6 }}>This is what you trained for.</div>
        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", lineHeight: 1.5, marginBottom: 12 }}>Not formatting. Not reformatting. This.</div>
        <AdCTA text="Teach more. Format less." />
      </div>
    </div>
  ),
  "32": () => (
    <div style={{ width: "100%", height: "100%", position: "relative", overflow: "hidden" }}>
      {/* Nano Banana 2: empty classroom, teacher's chair pushed back, personal items left behind */}
      <img src="/ads/ad-32-quiet-quit.png" alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%", position: "absolute", top: 0, left: 0 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "65%", background: "linear-gradient(to top, rgba(56,8,94,0.95) 0%, rgba(56,8,94,0.75) 50%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "20%", background: "linear-gradient(to bottom, rgba(56,8,94,0.4) 0%, transparent 100%)" }} />
      <div style={{ position: "absolute", top: 16, left: 18, fontSize: 9, fontWeight: 500, color: "rgba(255,255,255,0.7)", zIndex: 1 }}>tutero.ai</div>
      <div style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0, display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 18, zIndex: 1 }}>
        <div style={{ fontSize: 20, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 2 }}>Teachers aren&apos;t leaving</div>
        <div style={{ fontSize: 20, fontWeight: 500, color: "white", letterSpacing: "-0.02em", lineHeight: 1.2, marginBottom: 10 }}>because of teaching.</div>
        <div style={{ height: 0.5, background: "rgba(171,93,220,0.3)", width: 60, marginBottom: 10 }}></div>
        <div style={{ fontSize: 11, color: C.purple400, lineHeight: 1.5, marginBottom: 14 }}>They&apos;re leaving because of everything around it.</div>
        <AdCTA text="We're fixing this" />
      </div>
    </div>
  ),
};
