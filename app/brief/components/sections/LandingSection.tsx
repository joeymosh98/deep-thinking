"use client";

import { useState } from "react";
import { C } from "../../lib/colors";
import Link from "next/link";
import { SectionDivider } from "../ui/SectionDivider";
import { variants, landingSections } from "../../data/variants";

export function LandingSection() {
  /* ─── A/B TEST TRACKING ─── */
  const [abData, setAbData] = useState<Record<string, { visitors: string; signups: string; bounce: string; avgTime: string; notes: string }>>({
    A: { visitors: "—", signups: "—", bounce: "—", avgTime: "—", notes: "" },
    B: { visitors: "—", signups: "—", bounce: "—", avgTime: "—", notes: "" },
    C: { visitors: "—", signups: "—", bounce: "—", avgTime: "—", notes: "" },
    D: { visitors: "—", signups: "—", bounce: "—", avgTime: "—", notes: "" },
  });
  const [editingNotes, setEditingNotes] = useState<string | null>(null);

  const updateAbField = (variant: string, field: string, value: string) => {
    setAbData(prev => ({ ...prev, [variant]: { ...prev[variant], [field]: value } }));
  };

  return (
    <div>
      {/* VARIANT CARDS */}
      <SectionDivider label="Live variants" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 8 }}>
        {variants.map(v => (
          <Link
            key={v.id}
            href={v.route}
            target="_blank"
            style={{ textDecoration: "none" }}
          >
            <div style={{
              background: C.white,
              borderRadius: 10,
              border: `0.5px solid ${C.grayBorder}`,
              cursor: "pointer",
              transition: "all 0.15s",
              overflow: "hidden",
            }}>
              {/* Mini hero preview */}
              <div style={{ width: "100%", aspectRatio: "16/9", background: C.purple50, position: "relative", overflow: "hidden", borderBottom: `0.5px solid ${C.grayBorder}` }}>
                {v.id === "A" && (
                  <div style={{ padding: "10px 14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 4, background: `linear-gradient(180deg, ${C.purple50} 0%, #F4F3FB 100%)` }}>
                    {/* Typewriter gradient headline + blinking cursor */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ fontSize: 7, fontWeight: 700, background: `linear-gradient(135deg, ${C.purple500}, ${C.purple400})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em" }}>What would you teach if creating</span>
                      <span style={{ width: 1.5, height: 7, background: C.purple500, borderRadius: 0.5, marginLeft: 1.5, display: "inline-block", opacity: 0.7 }} />
                    </div>
                    <div style={{ fontSize: 7, fontWeight: 700, background: `linear-gradient(135deg, ${C.purple500}, ${C.purple400})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em", marginTop: -3 }}>resources was effortless?</div>
                    {/* Prompt input bar with send button */}
                    <div style={{ width: "82%", height: 15, borderRadius: 8, background: C.white, border: `0.5px solid ${C.grayBorder}`, display: "flex", alignItems: "center", padding: "0 4px 0 7px", boxShadow: "0 2px 8px rgba(131,46,197,0.08)", justifyContent: "space-between" }}>
                      <div style={{ fontSize: 4.5, color: C.grayLight }}>Create a year 8 photosynthesis quiz...</div>
                      <div style={{ width: 9, height: 9, borderRadius: 5, background: C.purple500, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <span style={{ fontSize: 5, color: C.white, lineHeight: 1 }}>→</span>
                      </div>
                    </div>
                    {/* Quick pills — resource type row */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 2, width: "82%", marginTop: 1 }}>
                      <div style={{ fontSize: 3.5, color: C.gray, fontWeight: 500 }}>Resource type</div>
                      <div style={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                        {["Worksheet", "Lesson Plan", "Assessment", "Slideshow", "Escape Room", "Rubric"].map((p, i) => (
                          <div key={p} style={{ fontSize: 3.5, padding: "1px 4px", borderRadius: 6, background: i === 0 ? C.purple50 : C.grayRow, border: i === 0 ? `0.5px solid ${C.purple500}` : "0.5px solid transparent", color: i === 0 ? C.purple500 : C.dark, fontWeight: i === 0 ? 600 : 400 }}>{p}</div>
                        ))}
                      </div>
                      <div style={{ fontSize: 3.5, color: C.gray, fontWeight: 500, marginTop: 0.5 }}>Subject</div>
                      <div style={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                        {["Maths", "Science", "English", "History", "Geography"].map(p => (
                          <div key={p} style={{ fontSize: 3.5, padding: "1px 4px", borderRadius: 6, background: C.grayRow, color: C.dark }}>{p}</div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
                {v.id === "B" && (
                  <div style={{ padding: "9px 14px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", gap: 4, background: `linear-gradient(180deg, ${C.purple50} 0%, #F4F3FB 100%)` }}>
                    {/* Eyebrow */}
                    <div style={{ fontSize: 4, fontWeight: 600, color: C.purple500, textTransform: "uppercase", letterSpacing: "0.08em" }}>The AI teaching platform.</div>
                    {/* Bold headline */}
                    <div style={{ textAlign: "center", lineHeight: 1.1 }}>
                      <span style={{ fontSize: 9, fontWeight: 700, color: C.dark, letterSpacing: "-0.03em" }}>Built for teachers.</span>
                      <br />
                      <span style={{ fontSize: 9, fontWeight: 700, background: `linear-gradient(135deg, ${C.purple500}, ${C.purple400})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em" }}>Not adapted from ChatGPT.</span>
                    </div>
                    {/* Subline */}
                    <div style={{ fontSize: 4.5, color: C.gray, textAlign: "center", lineHeight: 1.3 }}>Pick one and see for yourself.</div>
                    {/* 3x2 resource button grid */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 3, width: "85%" }}>
                      {[
                        { name: "Slideshow", icon: "▦" },
                        { name: "Worksheet", icon: "☰" },
                        { name: "Unit Plan", icon: "▤" },
                        { name: "Quiz", icon: "?" },
                        { name: "Activity", icon: "★" },
                        { name: "Rubric", icon: "▥" },
                      ].map((p) => (
                        <div key={p.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "3px 2px 2.5px", borderRadius: 4, background: C.white, border: `0.5px solid ${C.grayBorder}`, boxShadow: "0 1px 2px rgba(0,0,0,0.03)", gap: 1 }}>
                          <div style={{ fontSize: 6, color: C.purple500, lineHeight: 1 }}>{p.icon}</div>
                          <div style={{ fontSize: 3.5, fontWeight: 600, color: C.dark }}>{p.name}</div>
                        </div>
                      ))}
                    </div>
                    {/* Bottom tagline */}
                    <div style={{ fontSize: 3.5, color: C.grayLight }}>Free for every teacher. No credit card needed.</div>
                  </div>
                )}
                {v.id === "C" && (
                  <div style={{ padding: "8px 10px", display: "grid", gridTemplateColumns: "1fr 1fr", height: "100%", gap: 8, background: `linear-gradient(180deg, ${C.purple50} 0%, #F4F3FB 100%)` }}>
                    {/* Left column — copy */}
                    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 3 }}>
                      <div style={{ fontSize: 3.5, fontWeight: 600, color: C.purple500, textTransform: "uppercase", letterSpacing: "0.08em" }}>The AI teaching platform.</div>
                      <div style={{ lineHeight: 1.12 }}>
                        <div style={{ fontSize: 9, fontWeight: 700, color: C.dark, letterSpacing: "-0.03em" }}>Create anything.</div>
                        <div style={{ fontSize: 9, fontWeight: 700, background: `linear-gradient(135deg, ${C.purple500}, ${C.purple400})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em" }}>Teach everything.</div>
                      </div>
                      <div style={{ fontSize: 4, color: C.gray, lineHeight: 1.3, marginTop: 1 }}>Lessons, worksheets, quizzes — curriculum-aligned and ready to use.</div>
                      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 2 }}>
                        <div style={{ padding: "2.5px 7px", borderRadius: 6, background: C.purple500, fontSize: 3.5, color: C.white, fontWeight: 600 }}>Start creating — it&#39;s free</div>
                        <div style={{ fontSize: 3.5, color: C.gray }}>See how it works →</div>
                      </div>
                      {/* Star rating */}
                      <div style={{ display: "flex", alignItems: "center", gap: 2, marginTop: 2 }}>
                        <span style={{ fontSize: 5, color: "#FBBF24" }}>★★★★★</span>
                        <span style={{ fontSize: 3.5, color: C.grayLight }}>from 1,000+ teachers</span>
                      </div>
                    </div>
                    {/* Right column — animated resource doc preview */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ width: "90%", background: C.white, borderRadius: 5, border: `0.5px solid ${C.grayBorder}`, overflow: "hidden", boxShadow: "0 2px 8px rgba(131,46,197,0.1)" }}>
                        {/* Purple header bar */}
                        <div style={{ background: C.purple500, padding: "2.5px 5px", display: "flex", alignItems: "center", gap: 3 }}>
                          <div style={{ width: 6, height: 6, borderRadius: 3, background: "rgba(255,255,255,0.9)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <span style={{ fontSize: 2.5, fontWeight: 700, color: C.purple500 }}>T</span>
                          </div>
                          <span style={{ fontSize: 3, color: C.white, fontWeight: 500 }}>Yr 8 — Photosynthesis Quiz</span>
                        </div>
                        {/* Document body lines */}
                        <div style={{ padding: "4px 5px", display: "flex", flexDirection: "column", gap: 2.5 }}>
                          <div style={{ display: "flex", gap: 3, fontSize: 2.5, color: C.grayLight }}>
                            <span>Name: <span style={{ display: "inline-block", width: 14, borderBottom: `0.5px solid ${C.grayBorder}` }} /></span>
                            <span>Date: <span style={{ display: "inline-block", width: 10, borderBottom: `0.5px solid ${C.grayBorder}` }} /></span>
                          </div>
                          {[
                            { label: "Mild", bg: "#dcfce7", color: "#15803d" },
                            { label: "Medium", bg: "#fef9c3", color: "#a16207" },
                            { label: "Spicy", bg: "#fee2e2", color: "#dc2626" },
                          ].map(s => (
                            <div key={s.label} style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                              <span style={{ fontSize: 2.5, padding: "0.5px 2.5px", borderRadius: 1.5, background: s.bg, color: s.color, fontWeight: 500, alignSelf: "flex-start" }}>{s.label}</span>
                              <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                                {[1, 2].map(n => (
                                  <div key={n} style={{ display: "flex", alignItems: "center", gap: 2 }}>
                                    <div style={{ width: "75%", height: 1.5, borderRadius: 1, background: C.grayRow }} />
                                    <div style={{ display: "flex", gap: 1 }}>
                                      <div style={{ width: 2.5, height: 2.5, borderRadius: "50%", border: `0.3px solid ${C.grayBorder}` }} />
                                      <div style={{ width: 2.5, height: 2.5, borderRadius: "50%", border: `0.3px solid ${C.grayBorder}` }} />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                {v.id === "D" && (
                  <div style={{ padding: "8px 12px", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", height: "100%", gap: 3, background: `linear-gradient(180deg, ${C.purple50} 0%, #F4F3FB 100%)`, position: "relative" }}>
                    {/* Gradient animated headline */}
                    <div style={{ fontSize: 9, fontWeight: 700, background: `linear-gradient(135deg, ${C.purple500}, ${C.purple400}, ${C.purple500})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em", marginTop: 2 }}>The AI teaching platform.</div>
                    {/* Bold subline */}
                    <div style={{ fontSize: 5.5, fontWeight: 700, color: C.dark, textAlign: "center", lineHeight: 1.2 }}>Built for teachers. Not adapted from ChatGPT.</div>
                    {/* 3x2 resource cards grid with mini preview thumbnails */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 3, width: "90%", marginTop: 1, position: "relative" }}>
                      {/* Subtle purple glow behind grid */}
                      <div style={{ position: "absolute", inset: -6, background: "rgba(131,46,197,0.04)", borderRadius: 8, filter: "blur(6px)", pointerEvents: "none" }} />
                      {[
                        { name: "Slideshow", lines: ["60%", "45%", "55%"] },
                        { name: "Worksheet", lines: ["80%", "65%"] },
                        { name: "Unit Plan", lines: ["50%", "70%", "40%"] },
                        { name: "Quiz", lines: ["75%", "55%"] },
                        { name: "Activity", lines: ["85%", "60%"] },
                        { name: "Rubric", lines: ["45%", "65%", "55%"] },
                      ].map((card, i) => (
                        <div key={card.name} style={{
                          position: "relative",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          padding: "3px 2px 2.5px",
                          borderRadius: 4,
                          background: i === 0 ? "rgba(255,255,255,0.95)" : C.white,
                          border: i === 0 ? `0.8px solid ${C.purple500}` : `0.5px solid ${C.grayBorder}`,
                          boxShadow: i === 0 ? "0 2px 6px rgba(131,46,197,0.15)" : "0 1px 2px rgba(0,0,0,0.03)",
                          gap: 1.5,
                        }}>
                          {/* Mini doc preview area */}
                          <div style={{ width: "100%", aspectRatio: "4/3", borderRadius: 2, background: `linear-gradient(180deg, ${C.grayRow}, ${C.white})`, border: `0.3px solid ${C.grayBorder}`, padding: "2px 2.5px", display: "flex", flexDirection: "column", gap: 1, overflow: "hidden" }}>
                            <div style={{ width: "55%", height: 1.5, borderRadius: 1, background: i === 0 ? C.purple500 : C.grayBorder }} />
                            {card.lines.map((w, li) => (
                              <div key={li} style={{ width: w, height: 1, borderRadius: 0.5, background: C.grayBorder }} />
                            ))}
                          </div>
                          <div style={{ fontSize: 3.5, fontWeight: 600, color: i === 0 ? C.purple500 : C.dark }}>{card.name}</div>
                        </div>
                      ))}
                    </div>
                    {/* Social proof avatars + stars */}
                    <div style={{ display: "flex", alignItems: "center", gap: 3, marginTop: 1 }}>
                      <div style={{ display: "flex" }}>
                        {["#832EC5", "#AB5DDC", "#38085E", "#6B21A8", "#9333EA"].map((bg, i) => (
                          <div key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: bg, border: "0.8px solid white", marginLeft: i > 0 ? -2.5 : 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <span style={{ fontSize: 2.5, fontWeight: 700, color: C.white }}>{"JSARN"[i]}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                        <div style={{ display: "flex", gap: 0.5 }}>
                          {[0,1,2,3,4].map(i => (
                            <span key={i} style={{ fontSize: 3.5, color: "#FBBF24" }}>★</span>
                          ))}
                        </div>
                        <span style={{ fontSize: 3, color: C.grayLight }}>25,000+ teachers</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              {/* Card info */}
              <div style={{ padding: "10px 14px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <div style={{
                      width: 22,
                      height: 22,
                      borderRadius: 5,
                      background: C.purple100,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      fontWeight: 500,
                      color: C.purple500,
                    }}>
                      {v.id}
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{v.name}</div>
                  </div>
                  <span style={{ fontSize: 8, fontWeight: 500, padding: "2px 6px", borderRadius: 4, background: C.tealBg, color: C.teal }}>{v.status}</span>
                </div>
                <div style={{ fontSize: 10, color: C.gray, lineHeight: 1.5 }}>{v.desc}</div>
                <div style={{ fontSize: 9, color: C.grayLight, marginTop: 5, fontFamily: "monospace" }}>localhost:3000{v.route}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* A/B TEST TRACKER */}
      <SectionDivider label="A/B test tracker" />
      <div style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, overflow: "hidden" }}>
        {/* Header row */}
        <div style={{ display: "grid", gridTemplateColumns: "60px 1fr 1fr 1fr 1fr", background: C.ivory, padding: "8px 12px", borderBottom: `0.5px solid ${C.grayBorder}` }}>
          <div style={{ fontSize: 9, fontWeight: 500, color: C.purple500, textTransform: "uppercase", letterSpacing: "0.08em" }}>Variant</div>
          <div style={{ fontSize: 9, fontWeight: 500, color: C.purple500, textTransform: "uppercase", letterSpacing: "0.08em" }}>Visitors</div>
          <div style={{ fontSize: 9, fontWeight: 500, color: C.purple500, textTransform: "uppercase", letterSpacing: "0.08em" }}>Sign-ups</div>
          <div style={{ fontSize: 9, fontWeight: 500, color: C.purple500, textTransform: "uppercase", letterSpacing: "0.08em" }}>Bounce</div>
          <div style={{ fontSize: 9, fontWeight: 500, color: C.purple500, textTransform: "uppercase", letterSpacing: "0.08em" }}>Avg time</div>
        </div>
        {/* Data rows */}
        {variants.map((v, i) => {
          const d = abData[v.id];
          const convRate = d.visitors !== "—" && d.signups !== "—" && parseInt(d.visitors) > 0
            ? ((parseInt(d.signups) / parseInt(d.visitors)) * 100).toFixed(1) + "%"
            : null;
          return (
            <div key={v.id}>
              <div style={{
                display: "grid",
                gridTemplateColumns: "60px 1fr 1fr 1fr 1fr",
                padding: "10px 12px",
                alignItems: "center",
                borderBottom: i < variants.length - 1 ? `0.5px solid ${C.grayBorder}` : "none",
                background: i % 2 === 1 ? C.grayRow : "transparent",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <div style={{ width: 20, height: 20, borderRadius: 4, background: C.purple100, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 500, color: C.purple500 }}>{v.id}</div>
                </div>
                {(["visitors", "signups", "bounce", "avgTime"] as const).map(field => (
                  <div key={field}>
                    <input
                      type="text"
                      value={d[field]}
                      onChange={e => updateAbField(v.id, field, e.target.value)}
                      style={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: d[field] === "—" ? C.grayLight : C.dark,
                        background: "transparent",
                        border: "none",
                        outline: "none",
                        width: "100%",
                        padding: 0,
                        fontFamily: "inherit",
                      }}
                      onFocus={e => { if (e.target.value === "—") e.target.value = ""; }}
                      onBlur={e => { if (e.target.value === "") updateAbField(v.id, field, "—"); }}
                    />
                  </div>
                ))}
              </div>
              {/* Conversion rate + notes row */}
              {(convRate || d.notes) && (
                <div style={{ padding: "0 12px 8px 72px", display: "flex", gap: 12, alignItems: "center", background: i % 2 === 1 ? C.grayRow : "transparent" }}>
                  {convRate && <span style={{ fontSize: 10, fontWeight: 500, color: C.teal, background: C.tealBg, padding: "1px 6px", borderRadius: 3 }}>CVR {convRate}</span>}
                  {d.notes && <span style={{ fontSize: 10, color: C.gray }}>{d.notes}</span>}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Notes per variant */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6, marginTop: 8 }}>
        {variants.map(v => (
          <div key={v.id} style={{ background: C.ivory, borderRadius: 8, padding: "8px 10px", border: `0.5px solid ${C.grayBorder}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <span style={{ fontSize: 10, fontWeight: 500, color: C.purple500 }}>Variant {v.id} notes</span>
              <button onClick={() => setEditingNotes(editingNotes === v.id ? null : v.id)} style={{ fontSize: 9, color: C.grayLight, background: "none", border: "none", cursor: "pointer" }}>
                {editingNotes === v.id ? "done" : "edit"}
              </button>
            </div>
            {editingNotes === v.id ? (
              <textarea
                value={abData[v.id].notes}
                onChange={e => updateAbField(v.id, "notes", e.target.value)}
                placeholder="Add observations, qualitative notes..."
                style={{
                  width: "100%",
                  minHeight: 48,
                  fontSize: 11,
                  color: C.dark,
                  background: C.white,
                  border: `0.5px solid ${C.grayBorder}`,
                  borderRadius: 4,
                  padding: 6,
                  fontFamily: "inherit",
                  resize: "vertical",
                  outline: "none",
                }}
              />
            ) : (
              <div style={{ fontSize: 11, color: abData[v.id].notes ? C.dark : C.grayLight, lineHeight: 1.5 }}>
                {abData[v.id].notes || "No notes yet"}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* CONDENSED PAGE STRUCTURE */}
      <SectionDivider label="Page structure" />
      <div style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, overflow: "hidden" }}>
        {landingSections.map((s, i) => (
          <div key={i} style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 12px",
            borderBottom: i < landingSections.length - 1 ? `0.5px solid ${C.grayBorder}` : "none",
            background: i % 2 === 1 ? C.grayRow : "transparent",
          }}>
            <span style={{ fontSize: 9, fontWeight: 500, color: C.purple400, minWidth: 14 }}>{s.number}</span>
            <span style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{s.title}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
