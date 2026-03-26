"use client";

import React, { useState } from "react";
import { C } from "../../lib/colors";
import { cycleStatus, getStatusColor, colorMap } from "../../lib/statusUtils";
import { SectionDivider } from "../ui/SectionDivider";
import { automations as automationRegistry, getGroupedAutomations } from "../../lib/registry";

const automationStatusOptions = ["Live", "Paused", "Testing"];
const automationPriorityOptions = ["P1", "P2", "P3"];

const priorityColor = colorMap({
  P1: { color: C.coral, bg: C.coralBg },
  P2: { color: C.amber, bg: C.amberBg },
  P3: { color: C.gray, bg: C.grayRow },
});

/* ─── AutomationMeta: lifted to module scope to avoid re-creation on every render ─── */
function AutomationMeta({ automationKey, owner, automationStatuses, setAutomationStatuses, automationPriorities, setAutomationPriorities, automationNotes, setAutomationNotes, automationNotesOpen, setAutomationNotesOpen }: {
  automationKey: string;
  owner: string;
  automationStatuses: Record<string, string>;
  setAutomationStatuses: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  automationPriorities: Record<string, string>;
  setAutomationPriorities: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  automationNotes: Record<string, string>;
  setAutomationNotes: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  automationNotesOpen: Record<string, boolean>;
  setAutomationNotesOpen: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}) {
  const status = automationStatuses[automationKey] || "Live";
  const priority = automationPriorities[automationKey] || "P1";
  const sc = getStatusColor(status);
  const pc = priorityColor(priority);
  const notesOpen = automationNotesOpen[automationKey] || false;
  const notes = automationNotes[automationKey] || "";

  return (
    <div style={{ padding: "10px 16px", borderTop: `0.5px solid ${C.grayBorder}`, background: C.grayRow }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 10, fontWeight: 500, color: C.gray, textTransform: "uppercase", letterSpacing: "0.06em" }}>Status</span>
          <button
            onClick={() => cycleStatus(automationKey, automationStatuses[automationKey] || "Live", automationStatusOptions, setAutomationStatuses)}
            style={{ fontSize: 10, fontWeight: 500, padding: "2px 9px", borderRadius: 4, background: sc.bg, color: sc.color, border: "none", cursor: "pointer" }}
            title="Click to cycle status"
          >
            {status}
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 10, fontWeight: 500, color: C.gray, textTransform: "uppercase", letterSpacing: "0.06em" }}>Priority</span>
          <button
            onClick={() => cycleStatus(automationKey, automationPriorities[automationKey] || "P1", automationPriorityOptions, setAutomationPriorities)}
            style={{ fontSize: 10, fontWeight: 500, padding: "2px 9px", borderRadius: 4, background: pc.bg, color: pc.color, border: "none", cursor: "pointer" }}
            title="Click to cycle priority"
          >
            {priority}
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 10, fontWeight: 500, color: C.gray, textTransform: "uppercase", letterSpacing: "0.06em" }}>Owner</span>
          <span style={{ fontSize: 11, color: C.dark }}>{owner}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 10, fontWeight: 500, color: C.gray, textTransform: "uppercase", letterSpacing: "0.06em" }}>Last used</span>
          <span style={{ fontSize: 11, color: C.grayLight }}>{"\u2014"}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: 10, fontWeight: 500, color: C.gray, textTransform: "uppercase", letterSpacing: "0.06em" }}>Usage</span>
          <span style={{ fontSize: 11, color: C.grayLight }}>{"\u2014"}</span>
        </div>
        <button
          onClick={() => setAutomationNotesOpen(prev => ({ ...prev, [automationKey]: !notesOpen }))}
          style={{ fontSize: 10, fontWeight: 500, padding: "2px 9px", borderRadius: 4, background: notesOpen ? C.purple100 : "transparent", color: notesOpen ? C.purple500 : C.gray, border: `0.5px solid ${notesOpen ? C.purple400 : C.grayBorder}`, cursor: "pointer", marginLeft: "auto" }}
        >
          {notesOpen ? "Hide notes" : "Notes"}
        </button>
      </div>
      {notesOpen && (
        <div style={{ marginTop: 10 }}>
          <textarea
            value={notes}
            onChange={e => setAutomationNotes(prev => ({ ...prev, [automationKey]: e.target.value }))}
            placeholder="Add notes about this automation — e.g. known issues, planned improvements, edge cases..."
            style={{ width: "100%", minHeight: 72, fontSize: 11, color: C.dark, background: "white", border: `0.5px solid ${C.grayBorder}`, borderRadius: 6, padding: "8px 10px", resize: "vertical", fontFamily: "inherit", lineHeight: 1.6, boxSizing: "border-box", outline: "none" }}
          />
        </div>
      )}
    </div>
  );
}

export function AutomationsSection() {
  const [automationStatuses, setAutomationStatuses] = useState<Record<string, string>>({
    "push-to-notion": "Live",
    "push-to-notion-ad": "Live",
    "push-to-notion-reddit": "Live",
    "push-to-notion-blog": "Live",
    "publish-blog-webflow": "Live",
  });

  const [automationPriorities, setAutomationPriorities] = useState<Record<string, string>>({
    "push-to-notion": "P1",
    "push-to-notion-ad": "P1",
    "push-to-notion-reddit": "P2",
    "push-to-notion-blog": "P1",
    "publish-blog-webflow": "P1",
  });

  const [automationNotes, setAutomationNotes] = useState<Record<string, string>>({
    "push-to-notion": "",
    "push-to-notion-ad": "",
    "push-to-notion-reddit": "",
    "push-to-notion-blog": "",
    "publish-blog-webflow": "",
  });

  const [automationNotesOpen, setAutomationNotesOpen] = useState<Record<string, boolean>>({});

  const allKeys = automationRegistry.map(a => a.key);
  const liveCount = allKeys.filter(k => (automationStatuses[k] || "Live") === "Live").length;
  const otherCount = allKeys.filter(k => (automationStatuses[k] || "Live") !== "Live").length;

  // AutomationMeta is now a module-level component (see above) — pass state as props

  return (
    <div>
      {/* Summary banner */}
      <div style={{ background: C.purple900, borderRadius: 10, padding: "14px 18px", marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500, color: "white", marginBottom: 4 }}>
            {allKeys.length} automation{allKeys.length !== 1 ? "s" : ""} registered
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 10, fontWeight: 500, padding: "2px 8px", borderRadius: 4, background: C.tealBg, color: C.teal }}>{liveCount} Live</span>
            {otherCount > 0 && (
              <span style={{ fontSize: 10, fontWeight: 500, padding: "2px 8px", borderRadius: 4, background: "rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.65)" }}>
                {allKeys.filter(k => (automationStatuses[k] || "Live") === "Paused").length > 0 && `${allKeys.filter(k => (automationStatuses[k] || "Live") === "Paused").length} Paused`}
                {allKeys.filter(k => (automationStatuses[k] || "Live") === "Paused").length > 0 && allKeys.filter(k => (automationStatuses[k] || "Live") === "Testing").length > 0 && " \u00b7 "}
                {allKeys.filter(k => (automationStatuses[k] || "Live") === "Testing").length > 0 && `${allKeys.filter(k => (automationStatuses[k] || "Live") === "Testing").length} Testing`}
              </span>
            )}
          </div>
        </div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", textAlign: "right", lineHeight: 1.6 }}>Integrations connecting<br />Mission Control to your stack.</div>
      </div>

      <SectionDivider label="Automation registry" />

      {/* Grouped automation cards */}
      {getGroupedAutomations().map((group) => {
        const isGrouped = group.instances.length > 1;
        const liveInstances = group.instances.filter(i => (automationStatuses[i.key] || i.defaultStatus) === "Live").length;

        return (
          <div key={group.key} style={{ background: "white", borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, marginBottom: 12, overflow: "hidden" }}>
            {/* Group header */}
            <div style={{ padding: "12px 16px", borderBottom: `0.5px solid ${C.grayBorder}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: C.dark }}>{group.name}</div>
                <span style={{ fontSize: 9, padding: "1px 6px", borderRadius: 3, background: group.type === "notion-push" ? C.blueBg : group.type === "webflow-publish" ? C.tealBg : C.purple50, color: group.type === "notion-push" ? C.blue : group.type === "webflow-publish" ? C.teal : C.purple500 }}>
                  {group.type === "notion-push" ? "Notion Push" : group.type === "webflow-publish" ? "Webflow Publish" : "AI Agent"}
                </span>
                {isGrouped && (
                  <span style={{ fontSize: 9, padding: "1px 6px", borderRadius: 3, background: C.grayRow, color: C.gray }}>
                    {group.instances.length} instances
                  </span>
                )}
              </div>
              <span style={{ fontSize: 10, fontWeight: 500, padding: "3px 9px", borderRadius: 4, background: C.tealBg, color: C.teal }}>
                {liveInstances}/{group.instances.length} Live
              </span>
            </div>

            {/* Group description */}
            <div style={{ padding: "10px 16px 0 16px", fontSize: 12, color: C.gray, lineHeight: 1.6 }}>{group.description}</div>

            {/* Shared behaviour (for grouped automations) */}
            {group.sharedBehaviour.length > 0 && (
              <div style={{ padding: "10px 16px 0 16px" }}>
                <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Shared behaviour</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {group.sharedBehaviour.map((b, i) => (
                    <span key={i} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: C.grayRow, color: C.gray, border: `0.5px solid ${C.grayBorder}` }}>{b}</span>
                  ))}
                </div>
              </div>
            )}

            {/* Modes (for AI agent) */}
            {group.instances[0]?.modes && group.instances[0].modes.length > 0 && (
              <div style={{ padding: "10px 16px 0 16px" }}>
                <div style={{ fontSize: 10, fontWeight: 500, color: C.gray, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Modes</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {group.instances[0].modes.map((m) => (
                    <span key={m.label} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 4, background: C.purple50, color: C.purple500, border: `0.5px solid ${C.purple100}` }}>
                      <strong>{m.label}</strong> {"\u2014"} {m.desc}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Instances */}
            {isGrouped && (
              <div style={{ padding: "10px 16px 14px 16px" }}>
                <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>Instances</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {group.instances.map((inst) => {
                    const instSt = automationStatuses[inst.key] || inst.defaultStatus;
                    const instSc = getStatusColor(instSt);
                    return (
                      <div key={inst.key} style={{ background: C.grayRow, borderRadius: 8, padding: "10px 12px", border: `0.5px solid ${C.grayBorder}` }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{inst.name}</span>
                            <span style={{ fontSize: 9, padding: "1px 5px", borderRadius: 3, background: C.purple100, color: C.purple500 }}>{inst.section}</span>
                          </div>
                          <button
                            onClick={() => cycleStatus(inst.key, automationStatuses[inst.key] || inst.defaultStatus, automationStatusOptions, setAutomationStatuses)}
                            style={{ fontSize: 9, fontWeight: 500, padding: "2px 7px", borderRadius: 4, background: instSc.bg, color: instSc.color, border: "none", cursor: "pointer" }}
                          >
                            {instSt === "Live" ? "Live \u2713" : instSt}
                          </button>
                        </div>
                        <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5, marginBottom: 6 }}>{inst.description}</div>
                        {inst.properties && (
                          <div style={{ display: "flex", flexWrap: "wrap", gap: 3, marginBottom: inst.modifications.length > 0 ? 6 : 0 }}>
                            {inst.properties.map((p) => (
                              <span key={p} style={{ fontSize: 9, padding: "1px 6px", borderRadius: 3, background: C.white, color: C.gray, border: `0.5px solid ${C.grayBorder}` }}>{p}</span>
                            ))}
                          </div>
                        )}
                        {inst.modifications.length > 0 && (
                          <div style={{ display: "flex", flexDirection: "column", gap: 2, marginTop: 4 }}>
                            {inst.modifications.map((m, i) => (
                              <div key={i} style={{ fontSize: 10, color: C.amber, lineHeight: 1.4, paddingLeft: 8, borderLeft: `2px solid ${C.amberBg}` }}>{m}</div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Single-instance details (non-grouped) */}
            {!isGrouped && (() => {
              const auto = group.instances[0];
              return (
                <>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 0, padding: "10px 16px" }}>
                    <div style={{ paddingRight: 12 }}>
                      <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>Trigger</div>
                      <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5 }}>{auto.trigger}</div>
                    </div>
                    <div style={{ paddingRight: 12, borderLeft: `0.5px solid ${C.grayBorder}`, paddingLeft: 12 }}>
                      <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>{auto.type === "ai-agent" ? "Engine" : "Destination"}</div>
                      <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5 }}>{auto.destination}</div>
                    </div>
                    <div style={{ borderLeft: `0.5px solid ${C.grayBorder}`, paddingLeft: 12 }}>
                      <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500, marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.06em" }}>{auto.type === "ai-agent" ? "What it does" : auto.type === "webflow-publish" ? "CMS fields" : "Body content"}</div>
                      <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5 }}>{auto.bodyContent}</div>
                    </div>
                  </div>
                  <AutomationMeta automationKey={auto.key} owner={auto.owner} automationStatuses={automationStatuses} setAutomationStatuses={setAutomationStatuses} automationPriorities={automationPriorities} setAutomationPriorities={setAutomationPriorities} automationNotes={automationNotes} setAutomationNotes={setAutomationNotes} automationNotesOpen={automationNotesOpen} setAutomationNotesOpen={setAutomationNotesOpen} />
                </>
              );
            })()}

            {/* Group-level management (for grouped) */}
            {isGrouped && <AutomationMeta automationKey={group.key} owner={group.instances[0].owner} automationStatuses={automationStatuses} setAutomationStatuses={setAutomationStatuses} automationPriorities={automationPriorities} setAutomationPriorities={setAutomationPriorities} automationNotes={automationNotes} setAutomationNotes={setAutomationNotes} automationNotesOpen={automationNotesOpen} setAutomationNotesOpen={setAutomationNotesOpen} />}
          </div>
        );
      })}
      {/* Add automation placeholder */}
      <div style={{ borderRadius: 10, border: `1.5px dashed ${C.grayBorder}`, padding: "18px 16px", display: "flex", alignItems: "center", gap: 10, color: C.grayLight, cursor: "default", marginBottom: 12 }}>
        <span style={{ fontSize: 18, lineHeight: 1, color: C.grayBorder }}>+</span>
        <span style={{ fontSize: 12, fontWeight: 500 }}>Log new automation</span>
      </div>

      <div style={{ marginTop: 8, fontSize: 11, color: C.grayLight, lineHeight: 1.6 }}>
        More automations will be added here as they are built. This is a living registry.
      </div>
    </div>
  );
}
