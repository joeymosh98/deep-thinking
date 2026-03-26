"use client";

import { useState, useEffect, useRef } from "react";
import { C } from "../../lib/colors";
import { blogArticles } from "../../data/blog-articles";
import { TEAM_MEMBERS } from "../../data/team";
import { employees } from "../../data/employees";
import { SectionBanner } from "../ui/SectionBanner";
import { MarkdownArticle } from "../ui/MarkdownArticle";

interface WorkflowsSectionProps {
  seoArticleStatuses: Record<string, string>;
  setSeoArticleStatuses: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

/* Agent names derived from employee data so UI updates if names change */
const NOVA = employees.find(e => e.role.includes("Content Editor"))?.name ?? "Nova";
const ATLAS = employees.find(e => e.role.includes("SEO"))?.name ?? "Atlas";
const IRIS = employees.find(e => e.role.includes("Image Prompt"))?.name ?? "Iris";

const AUTO_STEPS = [
  { key: "topic", label: "Topic Selected", agent: "You", icon: "🎯" },
  { key: "seo-review", label: "SEO Review", agent: ATLAS, icon: "🔍" },
  { key: "seo-plan", label: "SEO Plan Updated", agent: ATLAS, icon: "📋" },
  { key: "writing", label: "Blog Written", agent: NOVA, icon: "✍️" },
  { key: "seo-final", label: "SEO Final Review", agent: ATLAS, icon: "🔎" },
  { key: "finalize", label: "Blog Finalized", agent: NOVA, icon: "✅" },
  { key: "images", label: "Images Generated", agent: IRIS, icon: "🖼️" },
  { key: "review", label: "Human Review", agent: "You", icon: "👀" },
  { key: "notion", label: "Pushed to Notion", agent: "System", icon: "📤" },
];

type AutoStatus = "idle" | "running" | "done" | "error";

/** Ticking timer that shows elapsed seconds for the current step */
function ElapsedTimer({ startTime }: { startTime: number }) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - startTime) / 1000)), 1000);
    return () => clearInterval(id);
  }, [startTime]);
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  return <span style={{ fontSize: 9, color: C.gray, fontVariantNumeric: "tabular-nums" }}>{mins > 0 ? `${mins}m ${secs}s` : `${secs}s`}</span>;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function WorkflowsSection({ seoArticleStatuses, setSeoArticleStatuses }: WorkflowsSectionProps) {
  // Human-in-the-loop blog workflow state
  const [workflowModalOpen, setWorkflowModalOpen] = useState(false);
  const [selectedBlogs, setSelectedBlogs] = useState<Set<string>>(new Set());
  const [blogAssignees, setBlogAssignees] = useState<Record<string, string>>({});
  const [workflowStatus, setWorkflowStatus] = useState<"idle" | "pushing" | "notifying" | "done" | "error">("idle");
  const [workflowResults, setWorkflowResults] = useState<{ notionDone: number; slackDone: number; errors: string[] }>({ notionDone: 0, slackDone: 0, errors: [] });

  // Autonomous blog workflow state
  const [autoModalOpen, setAutoModalOpen] = useState(false);
  const [autoSelectedTopic, setAutoSelectedTopic] = useState<string | null>(null);
  const [autoStatus, setAutoStatus] = useState<AutoStatus>("idle");
  const [autoCurrentStep, setAutoCurrentStep] = useState(-1);
  const [autoStepLogs, setAutoStepLogs] = useState<Record<number, string>>({});
  const [autoError, setAutoError] = useState<string | null>(null);

  // Step timing state
  const [stepStartTimes, setStepStartTimes] = useState<Record<number, number>>({});
  const [stepDurations, setStepDurations] = useState<Record<number, number>>({});
  const pipelineStartRef = useRef<number>(0);

  // Human review state
  const [reviewMarkdown, setReviewMarkdown] = useState<string | null>(null);
  const [reviewImagePrompts, setReviewImagePrompts] = useState<Array<{ caption: string; prompt: string; placement: string }>>([]);
  const [reviewGeneratedImages, setReviewGeneratedImages] = useState<Array<{ caption: string; imagePath: string; prompt: string }>>([]);
  const [awaitingReview, setAwaitingReview] = useState(false);

  async function handleApproveAndPush() {
    if (!reviewMarkdown) return;
    setAwaitingReview(false);
    const stepIdx = AUTO_STEPS.findIndex(s => s.key === "notion");
    setAutoCurrentStep(stepIdx);
    setAutoStepLogs(prev => ({ ...prev, [stepIdx]: "Pushing to Notion…" }));

    try {
      const article = blogArticles.find(a => a.title === autoSelectedTopic);
      if (!article) throw new Error("Article not found");

      const notionRes = await fetch("/api/auto-blog/push-notion", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ article, markdown: reviewMarkdown }),
      });
      if (!notionRes.ok) throw new Error("Notion push failed");
      const notionResult = await notionRes.json();
      setAutoStepLogs(prev => ({ ...prev, [stepIdx]: notionResult.summary || "Published to Notion" }));

      setSeoArticleStatuses(prev => ({ ...prev, [article.title]: "Drafting" }));
      setAutoCurrentStep(AUTO_STEPS.length - 1);
      setAutoStatus("done");
    } catch (e) {
      setAutoError((e as Error).message);
      setAutoStepLogs(prev => ({ ...prev, [stepIdx]: (e as Error).message }));
      setAutoStatus("error");
    }
  }

  return (
    <div>
      {/* Keyframes for shimmer animation */}
      <style>{`
        @keyframes shimmer {
          0% { left: -30%; }
          100% { left: 100%; }
        }
      `}</style>
      {/* Banner */}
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
          {/* Autonomous Blog Workflow Card */}
          <div
            onClick={() => { setAutoModalOpen(true); setAutoStatus("idle"); setAutoCurrentStep(-1); setAutoStepLogs({}); setAutoError(null); }}
            style={{ background: C.white, borderRadius: 10, border: `0.5px solid ${C.grayBorder}`, padding: "16px 20px", cursor: "pointer", transition: "all 0.15s" }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: C.tealBg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🤖</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: C.dark }}>Blog Creation Pipeline</div>
                <div style={{ fontSize: 11, color: C.gray, marginTop: 2 }}>Topic → {ATLAS} reviews → {NOVA} writes → {ATLAS} reviews → finalize → images → Notion</div>
              </div>
              <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
                <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.tealBg, color: C.teal }}>{ATLAS}</span>
                <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.purple100, color: C.purple500 }}>{NOVA}</span>
                <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.blueBg, color: C.blue }}>{IRIS}</span>
              </div>
              <div style={{ fontSize: 16, color: C.grayLight }}>→</div>
            </div>
          </div>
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
          {/* Blog Workflow Card */}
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

      {/* Autonomous Blog Workflow Modal */}
      {autoModalOpen && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={() => { if (autoStatus !== "running" && !awaitingReview) setAutoModalOpen(false); }}>
          <div style={{ background: C.white, borderRadius: 14, width: "100%", maxWidth: awaitingReview ? 800 : 640, maxHeight: "90vh", display: "flex", flexDirection: "column", overflow: "hidden", transition: "max-width 0.3s" }} onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div style={{ padding: "16px 20px", borderBottom: `0.5px solid ${C.grayBorder}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: C.dark }}>Blog Creation Pipeline</div>
                <div style={{ fontSize: 11, color: C.gray, marginTop: 2 }}>Select a topic, then the pipeline runs autonomously.</div>
              </div>
              <button onClick={() => setAutoModalOpen(false)} style={{ fontSize: 20, color: C.grayLight, background: "transparent", border: "none", cursor: "pointer", padding: "0 4px" }}>×</button>
            </div>

            {/* Topic Selection + Pipeline Preview */}
            {autoStatus === "idle" && (
              <>
                <div style={{ flex: 1, overflowY: "auto" }}>
                  {/* Topic picker */}
                  <div style={{ padding: "10px 20px", background: C.grayRow, borderBottom: `0.5px solid ${C.grayBorder}` }}>
                    <div style={{ fontSize: 11, fontWeight: 500, color: C.gray }}>1. Choose a blog topic</div>
                  </div>
                  <div style={{ padding: "4px 0" }}>
                    {blogArticles.map((a) => {
                      const isSelected = autoSelectedTopic === a.title;
                      const fc = a.funnel === "TOFU" ? { color: C.blue, bg: C.blueBg } : a.funnel === "MOFU" ? { color: C.amber, bg: C.amberBg } : { color: C.teal, bg: C.tealBg };
                      return (
                        <div
                          key={a.title}
                          onClick={() => setAutoSelectedTopic(a.title)}
                          style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 20px", borderBottom: `0.5px solid ${C.grayBorder}`, background: isSelected ? C.tealBg : "transparent", cursor: "pointer", transition: "background 0.1s" }}
                        >
                          <div style={{ width: 16, height: 16, borderRadius: "50%", border: `2px solid ${isSelected ? C.teal : C.grayBorder}`, background: isSelected ? C.teal : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.15s" }}>
                            {isSelected && <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.white }} />}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 12, fontWeight: 500, color: C.dark, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.title}</div>
                            <div style={{ fontSize: 10, color: C.gray, marginTop: 1 }}>{a.keyword}</div>
                          </div>
                          <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: fc.bg, color: fc.color, flexShrink: 0 }}>{a.funnel}</span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Pipeline preview */}
                  <div style={{ padding: "10px 20px", background: C.grayRow, borderBottom: `0.5px solid ${C.grayBorder}`, borderTop: `0.5px solid ${C.grayBorder}` }}>
                    <div style={{ fontSize: 11, fontWeight: 500, color: C.gray }}>2. Pipeline steps that will run</div>
                  </div>
                  <div style={{ padding: "12px 20px" }}>
                    {AUTO_STEPS.map((step, i) => (
                      <div key={step.key}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0" }}>
                          <div style={{
                            width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 13,
                            background: i === 0 && autoSelectedTopic ? C.tealBg : C.grayRow,
                            border: `1.5px solid ${i === 0 && autoSelectedTopic ? C.teal : C.grayBorder}`,
                          }}>
                            {step.icon}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <span style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{step.label}</span>
                              <span style={{ fontSize: 9, fontWeight: 500, padding: "1px 5px", borderRadius: 3, background: C.grayRow, color: C.gray }}>{step.agent}</span>
                            </div>
                          </div>
                          <span style={{ fontSize: 9, color: C.grayLight, fontWeight: 500 }}>Step {i + 1}</span>
                        </div>
                        {i < AUTO_STEPS.length - 1 && (
                          <div style={{ marginLeft: 13, width: 2, height: 6, background: C.grayBorder }} />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Pipeline Steps View (running / done / error) */}
            {autoStatus !== "idle" && (
              <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
                {/* Selected topic summary */}
                <div style={{ background: C.grayRow, borderRadius: 8, padding: "10px 14px", marginBottom: 16 }}>
                  <div style={{ fontSize: 10, fontWeight: 500, color: C.gray, marginBottom: 2 }}>TOPIC</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{autoSelectedTopic}</div>
                  <div style={{ fontSize: 10, color: C.gray, marginTop: 2 }}>{blogArticles.find(a => a.title === autoSelectedTopic)?.keyword}</div>
                </div>

                {/* Pipeline steps */}
                <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                  {AUTO_STEPS.map((step, i) => {
                    const isComplete = i < autoCurrentStep;
                    const isCurrent = i === autoCurrentStep;
                    const isPending = i > autoCurrentStep;
                    const isError = autoStatus === "error" && isCurrent;

                    return (
                      <div key={step.key}>
                        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0" }}>
                          {/* Step indicator */}
                          <div style={{
                            width: 32, height: 32, borderRadius: "50%", flexShrink: 0,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 14,
                            background: isError ? C.coralBg : isComplete ? C.tealBg : isCurrent ? C.purple50 : C.grayRow,
                            border: `2px solid ${isError ? C.coral : isComplete ? C.teal : isCurrent ? C.purple500 : C.grayBorder}`,
                            transition: "all 0.3s",
                          }}>
                            {isComplete ? "✓" : isError ? "✗" : step.icon}
                          </div>

                          {/* Step content */}
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <div style={{ fontSize: 12, fontWeight: isCurrent || isComplete ? 600 : 400, color: isPending ? C.grayLight : C.dark, transition: "all 0.3s" }}>
                                {step.label}
                              </div>
                              <span style={{ fontSize: 9, fontWeight: 500, padding: "1px 5px", borderRadius: 3, background: isPending ? C.grayRow : C.grayRow, color: isPending ? C.grayLight : C.gray }}>
                                {step.agent}
                              </span>
                            </div>
                            {autoStepLogs[i] && (
                              <div style={{ fontSize: 10, color: isError ? C.coral : C.gray, marginTop: 2, lineHeight: 1.4 }}>{autoStepLogs[i]}</div>
                            )}
                            {isCurrent && autoStatus === "running" && !awaitingReview && (
                              <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 5 }}>
                                <div style={{ width: 100, height: 3, background: C.grayRow, borderRadius: 2, overflow: "hidden", position: "relative" }}>
                                  <div style={{
                                    position: "absolute", height: "100%", background: C.purple500, borderRadius: 2,
                                    width: "30%",
                                    animation: "shimmer 1.8s ease-in-out infinite",
                                  }} />
                                </div>
                                {stepStartTimes[i] && <ElapsedTimer startTime={stepStartTimes[i]} />}
                              </div>
                            )}
                            {isComplete && stepDurations[i] !== undefined && stepDurations[i] > 0 && (
                              <div style={{ fontSize: 9, color: C.grayLight, marginTop: 1 }}>
                                Completed in {stepDurations[i] >= 60 ? `${Math.floor(stepDurations[i] / 60)}m ${stepDurations[i] % 60}s` : `${stepDurations[i]}s`}
                              </div>
                            )}
                          </div>

                          {/* Status badge */}
                          <div style={{ flexShrink: 0 }}>
                            {isComplete && <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.tealBg, color: C.teal }}>Done</span>}
                            {isCurrent && autoStatus === "running" && !awaitingReview && <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.purple100, color: C.purple500 }}>Running</span>}
                            {isCurrent && awaitingReview && <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.amberBg, color: C.amber }}>Waiting</span>}
                            {isError && <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.coralBg, color: C.coral }}>Error</span>}
                          </div>
                        </div>

                        {/* Connector line */}
                        {i < AUTO_STEPS.length - 1 && (
                          <div style={{ marginLeft: 15, width: 2, height: 8, background: isComplete ? C.teal : C.grayBorder, transition: "background 0.3s" }} />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Markdown Preview Panel (visible during human review) */}
                {awaitingReview && reviewMarkdown && (
                  <div style={{ borderTop: `1px solid ${C.grayBorder}`, marginTop: 16 }}>
                    <div style={{ padding: "10px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: C.dark }}>Article Preview</div>
                      <div style={{ fontSize: 10, color: C.gray }}>
                        {reviewMarkdown.split(/\s+/).length} words | {reviewImagePrompts.length} image{reviewImagePrompts.length !== 1 ? "s" : ""}
                      </div>
                    </div>
                    <div style={{
                      maxHeight: 400,
                      overflowY: "auto",
                      padding: 16,
                      background: "#FAFAFA",
                      borderRadius: 8,
                      border: `0.5px solid ${C.grayBorder}`,
                    }}>
                      <MarkdownArticle markdown={reviewMarkdown} />
                    </div>

                    {/* Generated Images Summary */}
                    {reviewGeneratedImages.length > 0 && (
                      <div style={{ marginTop: 12 }}>
                        <div style={{ fontSize: 11, fontWeight: 600, color: C.gray, marginBottom: 6 }}>Generated Images ({IRIS})</div>
                        {reviewGeneratedImages.map((img, i) => (
                          <div key={i} style={{
                            padding: "8px 12px",
                            background: C.purple50,
                            borderRadius: 6,
                            marginBottom: 6,
                            border: `0.5px solid ${C.grayBorder}`,
                          }}>
                            {img.imagePath ? (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img src={img.imagePath} alt={img.caption} style={{ width: "100%", borderRadius: 6, marginBottom: 6 }} />
                            ) : (
                              <div style={{ fontSize: 10, color: C.coral, marginBottom: 4 }}>Failed to generate</div>
                            )}
                            <div style={{ fontSize: 11, fontWeight: 500, color: C.purple500 }}>{img.caption}</div>
                            <div style={{ fontSize: 10, color: C.gray, marginTop: 2, fontStyle: "italic" }}>{img.prompt}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Footer */}
            <div style={{ padding: "12px 20px", borderTop: `0.5px solid ${C.grayBorder}`, display: "flex", alignItems: "center", gap: 12 }}>
              {autoStatus === "idle" && (
                <>
                  <div style={{ flex: 1, fontSize: 11, color: C.gray }}>{autoSelectedTopic ? "1 topic selected" : "Select a topic to begin"}</div>
                  <button
                    onClick={async () => {
                      const now = Date.now();
                      pipelineStartRef.current = now;
                      setAutoStatus("running");
                      setAutoCurrentStep(0);
                      setAutoStepLogs({ 0: `Topic: ${autoSelectedTopic}` });
                      setStepStartTimes({ 0: now });
                      setStepDurations({ 0: 0 });
                      setAwaitingReview(false);
                      setReviewMarkdown(null);
                      setReviewImagePrompts([]);
                      setReviewGeneratedImages([]);

                      /** Helper to start a step with timing */
                      function startStep(idx: number, log: string) {
                        const t = Date.now();
                        setAutoCurrentStep(idx);
                        setAutoStepLogs(prev => ({ ...prev, [idx]: log }));
                        setStepStartTimes(prev => ({ ...prev, [idx]: t }));
                      }
                      /** Helper to finish a step */
                      function finishStep(idx: number, log: string, startT: number) {
                        setStepDurations(prev => ({ ...prev, [idx]: Math.round((Date.now() - startT) / 1000) }));
                        setAutoStepLogs(prev => ({ ...prev, [idx]: log }));
                      }

                      let currentStep = 0;
                      try {
                        const article = blogArticles.find(a => a.title === autoSelectedTopic);
                        if (!article) throw new Error("Article not found");

                        // Step 1: SEO Review
                        currentStep = 1;
                        let stepStart = Date.now();
                        startStep(1, `${ATLAS} is analyzing SEO landscape…`);
                        const seoReviewRes = await fetch("/api/auto-blog/seo-review", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ article }),
                        });
                        if (!seoReviewRes.ok) {
                          const errBody = await seoReviewRes.json().catch(() => ({}));
                          throw new Error(errBody.error || "SEO review failed");
                        }
                        const seoReview = await seoReviewRes.json();
                        finishStep(1, seoReview.summary || "SEO review complete", stepStart);

                        // Step 2: SEO Plan Updated
                        currentStep = 2;
                        stepStart = Date.now();
                        startStep(2, `${ATLAS} is building the optimized content plan…`);
                        const seoPlanRes = await fetch("/api/auto-blog/seo-plan", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ article, seoReview: seoReview.data }),
                        });
                        if (!seoPlanRes.ok) {
                          const errBody = await seoPlanRes.json().catch(() => ({}));
                          throw new Error(errBody.error || "SEO plan update failed");
                        }
                        const seoPlan = await seoPlanRes.json();
                        finishStep(2, seoPlan.summary || "Plan optimized", stepStart);

                        // Step 3: Blog Written by Nova
                        currentStep = 3;
                        stepStart = Date.now();
                        startStep(3, `${NOVA} is writing the full article — this takes a minute…`);
                        const writeRes = await fetch("/api/auto-blog/write", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ article, seoPlan: seoPlan.data }),
                        });
                        if (!writeRes.ok) {
                          const errBody = await writeRes.json().catch(() => ({}));
                          throw new Error(errBody.error || "Blog writing failed");
                        }
                        const writeResult = await writeRes.json();
                        finishStep(3, writeResult.summary || "Draft complete", stepStart);

                        // Step 4: SEO Final Review
                        currentStep = 4;
                        stepStart = Date.now();
                        startStep(4, `${ATLAS} is reviewing the draft for SEO compliance…`);
                        const seoFinalRes = await fetch("/api/auto-blog/seo-final-review", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ article, draft: writeResult.data }),
                        });
                        if (!seoFinalRes.ok) {
                          const errBody = await seoFinalRes.json().catch(() => ({}));
                          throw new Error(errBody.error || "SEO final review failed");
                        }
                        const seoFinal = await seoFinalRes.json();
                        finishStep(4, seoFinal.summary || "Review complete", stepStart);

                        // Step 5: Nova Finalizes
                        currentStep = 5;
                        stepStart = Date.now();
                        startStep(5, `${NOVA} is revising based on SEO feedback…`);
                        const finalizeRes = await fetch("/api/auto-blog/finalize", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ article, draft: writeResult.data, seoFeedback: seoFinal.data }),
                        });
                        if (!finalizeRes.ok) {
                          const errBody = await finalizeRes.json().catch(() => ({}));
                          throw new Error(errBody.error || "Finalization failed");
                        }
                        const finalized = await finalizeRes.json();
                        finishStep(5, finalized.summary || "Article finalized", stepStart);

                        // Step 6: Image Generation
                        currentStep = 6;
                        stepStart = Date.now();
                        startStep(6, `${IRIS} is generating images — this may take a minute…`);
                        const imageRes = await fetch("/api/auto-blog/images", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ article, markdown: finalized.data }),
                        });
                        if (!imageRes.ok) {
                          const errBody = await imageRes.json().catch(() => ({}));
                          throw new Error(errBody.error || "Image generation failed");
                        }
                        const imageResult = await imageRes.json();
                        finishStep(6, imageResult.summary || "Image prompts generated", stepStart);

                        // Step 7: Human Review — pause pipeline
                        currentStep = 7;
                        startStep(7, "Awaiting your review…");
                        setReviewMarkdown(imageResult.data?.markdown || "");
                        setReviewImagePrompts(imageResult.data?.imagePrompts || []);
                        setReviewGeneratedImages(imageResult.data?.generatedImages || []);
                        setAwaitingReview(true);
                        // Pipeline pauses here — Notion push triggered by handleApproveAndPush
                      } catch (e) {
                        setAutoError((e as Error).message);
                        setAutoStepLogs(prev => ({ ...prev, [currentStep]: (e as Error).message }));
                        setAutoStatus("error");
                      }
                    }}
                    disabled={!autoSelectedTopic}
                    style={{ fontSize: 12, fontWeight: 600, padding: "8px 20px", borderRadius: 8, background: autoSelectedTopic ? C.teal : C.grayRow, color: autoSelectedTopic ? "white" : C.grayLight, border: "none", cursor: autoSelectedTopic ? "pointer" : "default", fontFamily: "inherit" }}
                  >
                    Run Pipeline
                  </button>
                </>
              )}
              {autoStatus === "running" && !awaitingReview && (
                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: C.purple500, whiteSpace: "nowrap" }}>
                    {autoCurrentStep + 1}/{AUTO_STEPS.length}
                  </div>
                  <div style={{ flex: 1, height: 4, background: C.grayRow, borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ height: "100%", background: C.purple500, borderRadius: 2, width: `${((autoCurrentStep + 1) / AUTO_STEPS.length) * 100}%`, transition: "width 0.5s" }} />
                  </div>
                  {pipelineStartRef.current > 0 && <ElapsedTimer startTime={pipelineStartRef.current} />}
                </div>
              )}
              {autoStatus === "running" && awaitingReview && (
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: C.amber }}>Review the article above before publishing</div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      onClick={() => { setAwaitingReview(false); setAutoStatus("idle"); setAutoCurrentStep(-1); setAutoStepLogs({}); setReviewMarkdown(null); setReviewImagePrompts([]); setReviewGeneratedImages([]); }}
                      style={{ fontSize: 11, fontWeight: 500, padding: "6px 14px", borderRadius: 6, background: C.grayRow, color: C.gray, border: `0.5px solid ${C.grayBorder}`, cursor: "pointer", fontFamily: "inherit" }}
                    >
                      Restart
                    </button>
                    <button
                      onClick={handleApproveAndPush}
                      style={{ fontSize: 11, fontWeight: 600, padding: "6px 14px", borderRadius: 6, background: C.teal, color: "white", border: "none", cursor: "pointer", fontFamily: "inherit" }}
                    >
                      Approve & Push to Notion
                    </button>
                  </div>
                </div>
              )}
              {autoStatus === "done" && (
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ fontSize: 12, fontWeight: 500, color: C.teal }}>✓ Pipeline complete — blog created and pushed to Notion</div>
                  <button onClick={() => { setAutoModalOpen(false); setAutoSelectedTopic(null); setAutoStatus("idle"); }} style={{ fontSize: 11, fontWeight: 500, padding: "5px 12px", borderRadius: 6, background: C.tealBg, color: C.teal, border: "none", cursor: "pointer", fontFamily: "inherit" }}>Done</button>
                </div>
              )}
              {autoStatus === "error" && (
                <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 500, color: C.coral }}>Failed at step {autoCurrentStep + 1}: {AUTO_STEPS[Math.min(autoCurrentStep, AUTO_STEPS.length - 1)].label}</div>
                    <div style={{ fontSize: 10, color: C.coral, marginTop: 2, opacity: 0.8 }}>{autoError}</div>
                  </div>
                  <button onClick={() => { setAutoStatus("idle"); setAutoCurrentStep(-1); setAutoStepLogs({}); setAutoError(null); setStepStartTimes({}); setStepDurations({}); }} style={{ fontSize: 11, fontWeight: 500, padding: "5px 12px", borderRadius: 6, background: C.coralBg, color: C.coral, border: "none", cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}>Retry</button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Workflow Modal */}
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

                      // Step 1: Push to Notion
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

                      // Step 2: Group by assignee, send Slack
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
