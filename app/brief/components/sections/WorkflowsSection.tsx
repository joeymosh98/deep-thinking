"use client";

import { useState } from "react";
import { C } from "../../lib/colors";
import { blogArticles } from "../../data/blog-articles";
import { TEAM_MEMBERS } from "../../data/team";
import { workflows } from "../../lib/workflows";
import { SectionBanner } from "../ui/SectionBanner";
import { WorkflowCard } from "../workflow/WorkflowCard";
import { PipelineModal } from "../workflow/PipelineModal";
import type { WrittenArticle } from "../../lib/types";

interface WorkflowsSectionProps {
  seoArticleStatuses: Record<string, string>;
  setSeoArticleStatuses: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  setWrittenArticles: React.Dispatch<React.SetStateAction<Record<string, WrittenArticle>>>;
}

/** Data sources for each workflow key — maps workflow keys to their topic arrays */
const TOPIC_SOURCES: Record<string, Record<string, unknown>[]> = {
  "auto-blog": blogArticles as unknown as Record<string, unknown>[],
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function WorkflowsSection({ seoArticleStatuses, setSeoArticleStatuses, setWrittenArticles }: WorkflowsSectionProps) {
  // Autonomous pipeline modal state
  const [activeWorkflowKey, setActiveWorkflowKey] = useState<string | null>(null);

  // Human-in-the-loop blog workflow state
  const [workflowModalOpen, setWorkflowModalOpen] = useState(false);
  const [selectedBlogs, setSelectedBlogs] = useState<Set<string>>(new Set());
  const [blogAssignees, setBlogAssignees] = useState<Record<string, string>>({});
  const [workflowStatus, setWorkflowStatus] = useState<"idle" | "pushing" | "notifying" | "done" | "error">("idle");
  const [workflowResults, setWorkflowResults] = useState<{ notionDone: number; slackDone: number; errors: string[] }>({ notionDone: 0, slackDone: 0, errors: [] });

  const autonomousWorkflows = workflows.filter(w => w.category === "autonomous");
  const activeWorkflow = autonomousWorkflows.find(w => w.key === activeWorkflowKey);

  return (
    <div>
      <SectionBanner
        label="Workflows"
        title="Push work into motion."
        description="Select content, assign team members, and execute. Each workflow handles Notion page creation and Slack notifications automatically."
      />

      {/* Fully Autonomous */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.teal }} />
          <div style={{ fontSize: 12, fontWeight: 600, color: C.dark, letterSpacing: "0.02em" }}>Fully Autonomous</div>
          <div style={{ fontSize: 10, color: C.gray }}>End-to-end — no human input required</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {autonomousWorkflows.map(w => (
            <WorkflowCard
              key={w.key}
              workflow={w}
              onClick={() => setActiveWorkflowKey(w.key)}
            />
          ))}
        </div>
      </div>

      {/* Human in the Loop */}
      <div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: C.blue }} />
          <div style={{ fontSize: 12, fontWeight: 600, color: C.dark, letterSpacing: "0.02em" }}>Human in the Loop</div>
          <div style={{ fontSize: 10, color: C.gray }}>Requires selection or approval before execution</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            onClick={() => { setWorkflowModalOpen(true); setWorkflowStatus("idle"); setWorkflowResults({ notionDone: 0, slackDone: 0, errors: [] }); }}
            style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, padding: "16px 20px", cursor: "pointer", transition: "all 0.15s" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: C.blueBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>📝</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.dark }}>Blog Workflow</div>
                <div style={{ fontSize: 11, color: C.gray, marginTop: 2 }}>Select articles → assign writers → push to Notion → notify via Slack</div>
              </div>
              <div style={{ fontSize: 11, fontWeight: 500, color: C.purple500, background: C.purple100, padding: "3px 10px", borderRadius: 5 }}>{blogArticles.length} articles</div>
              <div style={{ fontSize: 16, color: C.grayLight }}>→</div>
            </div>
          </div>
        </div>
      </div>

      {/* Autonomous Pipeline Modal — driven by workflow definitions */}
      {activeWorkflow && (
        <PipelineModal
          workflow={activeWorkflow}
          topics={TOPIC_SOURCES[activeWorkflow.key] || []}
          onClose={() => setActiveWorkflowKey(null)}
          onComplete={(topic, results) => {
            setSeoArticleStatuses(prev => ({ ...prev, [String(topic.title)]: "Drafting" }));

            // Extract final markdown from pipeline results (images step has the final version with real image paths)
            const imagesResult = results?.["images"] as Record<string, unknown> | undefined;
            const finalMarkdown =
              (imagesResult?.markdown as string) ||
              (results?.["finalize"] as Record<string, unknown>)?.markdown as string ||
              "";

            if (finalMarkdown && topic.title) {
              const writtenAt = new Date().toISOString();
              const title = String(topic.title);

              // Update React state so BlogSection shows the article
              setWrittenArticles(prev => ({
                ...prev,
                [title]: { markdown: finalMarkdown, writtenAt, source: "pipeline" },
              }));

              // Persist to disk with image metadata (fire-and-forget)
              const generatedImages = imagesResult?.generatedImages as Array<Record<string, unknown>> | undefined;
              fetch("/api/blog-articles", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, markdown: finalMarkdown, writtenAt, source: "pipeline", generatedImages }),
              }).catch((err) => console.error("Failed to persist pipeline article:", err));
            }
          }}
        />
      )}

      {/* Human-in-the-Loop Blog Workflow Modal */}
      {workflowModalOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => { if (workflowStatus !== "pushing" && workflowStatus !== "notifying") setWorkflowModalOpen(false); }}>
          <div style={{ background: C.white, borderRadius: 14, width: "100%", maxWidth: 680, maxHeight: "80vh", display: "flex", flexDirection: "column", overflow: "hidden" }} onClick={(e) => e.stopPropagation()}>
            {/* Modal header */}
            <div style={{ padding: "16px 20px", borderBottom: `0.5px solid ${C.grayBorder}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: C.dark }}>Blog Workflow</div>
                <div style={{ fontSize: 11, color: C.gray, marginTop: 2 }}>Select articles, assign writers, then execute.</div>
              </div>
              <button onClick={() => setWorkflowModalOpen(false)} style={{ fontSize: 20, color: C.grayLight, background: "transparent", border: "none", cursor: "pointer", padding: "0 4px" }}>×</button>
            </div>

            {/* Select all bar */}
            <div style={{ padding: "8px 20px", background: C.grayRow, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `0.5px solid ${C.grayBorder}` }}>
              <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 500, color: C.gray, cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={selectedBlogs.size === blogArticles.length}
                  onChange={(e) => {
                    if (e.target.checked) setSelectedBlogs(new Set(blogArticles.map(a => a.title)));
                    else setSelectedBlogs(new Set());
                  }}
                  style={{ accentColor: C.purple500 }}
                />
                Select all ({blogArticles.length})
              </label>
              <div style={{ fontSize: 11, fontWeight: 500, color: C.purple500 }}>{selectedBlogs.size} selected</div>
            </div>

            {/* Article list */}
            <div style={{ flex: 1, overflowY: "auto", padding: "4px 0" }}>
              {blogArticles.map((a) => {
                const isSelected = selectedBlogs.has(a.title);
                const assignee = blogAssignees[a.title] || a.owner;
                const fc = a.funnel === "TOFU" ? { color: C.blue, bg: C.blueBg } : a.funnel === "MOFU" ? { color: C.amber, bg: C.amberBg } : { color: C.teal, bg: C.tealBg };
                return (
                  <div key={a.title} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 20px", borderBottom: `0.5px solid ${C.grayBorder}`, background: isSelected ? C.purple50 : "transparent", transition: "background 0.1s" }}>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={(e) => {
                        const next = new Set(selectedBlogs);
                        if (e.target.checked) next.add(a.title);
                        else next.delete(a.title);
                        setSelectedBlogs(next);
                      }}
                      style={{ accentColor: C.purple500, flexShrink: 0 }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 500, color: C.dark, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.title}</div>
                      <div style={{ fontSize: 10, color: C.gray, marginTop: 1 }}>{a.keyword}</div>
                    </div>
                    <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: fc.bg, color: fc.color, flexShrink: 0 }}>{a.funnel}</span>
                    <select
                      value={assignee}
                      onChange={(e) => setBlogAssignees(prev => ({ ...prev, [a.title]: e.target.value }))}
                      style={{ fontSize: 11, padding: "3px 6px", borderRadius: 5, border: `0.5px solid ${C.grayBorder}`, color: C.dark, background: C.white, cursor: "pointer", fontFamily: "inherit", flexShrink: 0 }}
                    >
                      {TEAM_MEMBERS.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
                    </select>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div style={{ padding: "12px 20px", borderTop: `0.5px solid ${C.grayBorder}`, display: "flex", alignItems: "center", gap: 12 }}>
              {workflowStatus === "idle" && (
                <>
                  <div style={{ flex: 1, fontSize: 11, color: C.gray }}>{selectedBlogs.size} article{selectedBlogs.size !== 1 ? "s" : ""} selected</div>
                  <button
                    disabled={selectedBlogs.size === 0}
                    onClick={async () => {
                      const selected = blogArticles.filter(a => selectedBlogs.has(a.title));
                      setWorkflowStatus("pushing");
                      setWorkflowResults({ notionDone: 0, slackDone: 0, errors: [] });
                      const errors: string[] = [];
                      const notionPages: Record<string, string> = {};

                      for (const article of selected) {
                        try {
                          const res = await fetch("/api/notion-blog", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ article }),
                          });
                          if (!res.ok) throw new Error(`Failed: ${article.title}`);
                          const data = await res.json();
                          notionPages[article.title] = data.pageId;
                          setSeoArticleStatuses(prev => ({ ...prev, [article.title]: "Drafting" }));
                          setWorkflowResults(prev => ({ ...prev, notionDone: prev.notionDone + 1 }));
                        } catch (e) {
                          errors.push((e as Error).message);
                        }
                      }

                      setWorkflowStatus("notifying");
                      const grouped: Record<string, typeof selected> = {};
                      for (const article of selected) {
                        const assignee = blogAssignees[article.title] || article.owner;
                        if (!grouped[assignee]) grouped[assignee] = [];
                        grouped[assignee].push(article);
                      }

                      for (const [assignee, blogs] of Object.entries(grouped)) {
                        try {
                          const payload = blogs.map(b => ({
                            title: b.title,
                            brief: b.brief,
                            keyword: b.keyword,
                            notionPageId: notionPages[b.title] || null,
                          }));
                          const res = await fetch("/api/slack-notify", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ assignee, blogs: payload }),
                          });
                          if (!res.ok) {
                            const data = await res.json();
                            throw new Error(data.error || `Slack failed for ${assignee}`);
                          }
                          setWorkflowResults(prev => ({ ...prev, slackDone: prev.slackDone + 1 }));
                        } catch (e) {
                          errors.push((e as Error).message);
                        }
                      }

                      setWorkflowResults(prev => ({ ...prev, errors }));
                      setWorkflowStatus(errors.length > 0 ? "error" : "done");
                    }}
                    style={{ fontSize: 12, fontWeight: 600, padding: "8px 20px", borderRadius: 8, background: selectedBlogs.size > 0 ? C.purple500 : C.grayRow, color: selectedBlogs.size > 0 ? "white" : C.grayLight, border: "none", cursor: selectedBlogs.size > 0 ? "pointer" : "default", fontFamily: "inherit" }}
                  >
                    Execute Workflow
                  </button>
                </>
              )}
              {workflowStatus === "pushing" && (
                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: C.purple500 }}>Pushing to Notion… {workflowResults.notionDone}/{selectedBlogs.size}</div>
                  <div style={{ flex: 1, height: 4, background: C.grayRow, borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ height: "100%", background: C.purple500, borderRadius: 2, width: `${(workflowResults.notionDone / selectedBlogs.size) * 100}%`, transition: "width 0.3s" }} />
                  </div>
                </div>
              )}
              {workflowStatus === "notifying" && (
                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: C.blue }}>Sending Slack notifications… {workflowResults.slackDone}</div>
                  <div style={{ flex: 1, height: 4, background: C.grayRow, borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ height: "100%", background: C.blue, borderRadius: 2, width: "60%", transition: "width 0.3s" }} />
                  </div>
                </div>
              )}
              {workflowStatus === "done" && (
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: C.teal }}>✓ Workflow complete — {workflowResults.notionDone} pushed to Notion, {workflowResults.slackDone} Slack notification{workflowResults.slackDone !== 1 ? "s" : ""} sent</div>
                  <button onClick={() => { setWorkflowModalOpen(false); setSelectedBlogs(new Set()); setWorkflowStatus("idle"); }} style={{ fontSize: 11, fontWeight: 500, padding: "5px 12px", borderRadius: 6, background: C.tealBg, color: C.teal, border: "none", cursor: "pointer", fontFamily: "inherit" }}>Done</button>
                </div>
              )}
              {workflowStatus === "error" && (
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: C.coral, marginBottom: 4 }}>Completed with errors — {workflowResults.notionDone} pushed, {workflowResults.slackDone} notified</div>
                  {workflowResults.errors.map((e, i) => <div key={i} style={{ fontSize: 10, color: C.coral }}>{e}</div>)}
                  <button onClick={() => setWorkflowStatus("idle")} style={{ fontSize: 11, fontWeight: 500, padding: "5px 12px", borderRadius: 6, background: C.coralBg, color: C.coral, border: "none", cursor: "pointer", fontFamily: "inherit", marginTop: 6 }}>Retry</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
