"use client";

import { useState, useEffect, useRef } from "react";
import { C } from "../../lib/colors";
import type { WorkflowDef } from "../../lib/workflows";
import { usePipelineRunner } from "../../lib/usePipelineRunner";
import { PipelineSteps } from "./PipelineSteps";
import { ReviewPanel } from "./ReviewPanel";

/** Ticking timer for total pipeline elapsed */
function ElapsedTimer({ startTime }: { startTime: number }) {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - startTime) / 1000)), 1000);
    return () => clearInterval(id);
  }, [startTime]);
  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;
  return (
    <span style={{ fontSize: 9, color: C.gray, fontVariantNumeric: "tabular-nums" }}>
      {mins > 0 ? `${mins}m ${secs}s` : `${secs}s`}
    </span>
  );
}

type PipelineModalProps = {
  workflow: WorkflowDef;
  /** Array of topic items to choose from */
  topics: Record<string, unknown>[];
  /** Called when modal should close */
  onClose: () => void;
  /** Called when pipeline completes successfully (e.g. to update parent state) */
  onComplete?: (topic: Record<string, unknown>, context: Record<string, Record<string, unknown>>) => void;
};

export function PipelineModal({ workflow, topics, onClose, onComplete }: PipelineModalProps) {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const runner = usePipelineRunner(workflow);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Notify parent on completion
  useEffect(() => {
    if (runner.status === "done" && onCompleteRef.current) {
      onCompleteRef.current(runner.context.topic, runner.context.results);
    }
  }, [runner.status, runner.context.topic, runner.context.results]);

  const { labelField, subtitleField, funnelField } = workflow.topicSource;

  // Derive review data from context
  const reviewMarkdown = (runner.context.results["images"]?.markdown as string) || (runner.context.results["finalize"]?.markdown as string) || "";
  const reviewImagePrompts = (runner.context.results["images"]?.imagePrompts as Array<{ caption: string; prompt: string; placement: string }>) || [];
  const reviewGeneratedImages = (runner.context.results["images"]?.generatedImages as Array<{ caption: string; imagePath: string; prompt: string }>) || [];

  // Find the image employee name from workflow
  const imageEmployeeName = workflow.steps.find(s => s.key === "images")?.employeeKey || "Iris";

  function getFunnelColors(funnel: string): { color: string; bg: string } {
    if (funnel === "TOFU") return { color: C.blue, bg: C.blueBg };
    if (funnel === "MOFU") return { color: C.amber, bg: C.amberBg };
    return { color: C.teal, bg: C.tealBg };
  }

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      onClick={() => { if (runner.status !== "running" && !runner.awaitingReview) onClose(); }}
    >
      {/* Shimmer keyframes */}
      <style>{`@keyframes shimmer { 0% { left: -30%; } 100% { left: 100%; } }`}</style>

      <div
        style={{
          background: C.white, borderRadius: 14, width: "100%",
          maxWidth: runner.awaitingReview ? 800 : 640,
          maxHeight: "90vh", display: "flex", flexDirection: "column",
          overflow: "hidden", transition: "max-width 0.3s",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ padding: "16px 20px", borderBottom: `0.5px solid ${C.grayBorder}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: C.dark }}>{workflow.name}</div>
            <div style={{ fontSize: 11, color: C.gray, marginTop: 2 }}>Select a topic, then the pipeline runs autonomously.</div>
          </div>
          <button onClick={onClose} style={{ fontSize: 20, color: C.grayLight, background: "transparent", border: "none", cursor: "pointer", padding: "0 4px" }}>×</button>
        </div>

        {/* Topic Selection + Pipeline Preview (idle state) */}
        {runner.status === "idle" && (
          <>
            <div style={{ flex: 1, overflowY: "auto" }}>
              <div style={{ padding: "10px 20px", background: C.grayRow, borderBottom: `0.5px solid ${C.grayBorder}` }}>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.gray }}>1. Choose a topic</div>
              </div>
              <div style={{ padding: "4px 0" }}>
                {topics.map((topic) => {
                  const label = String(topic[labelField] ?? "");
                  const subtitle = String(topic[subtitleField] ?? "");
                  const funnel = funnelField ? String(topic[funnelField] ?? "") : "";
                  const isSelected = selectedTopic === label;
                  const fc = getFunnelColors(funnel);

                  return (
                    <div
                      key={label}
                      onClick={() => setSelectedTopic(label)}
                      style={{
                        display: "flex", alignItems: "center", gap: 10,
                        padding: "10px 20px", borderBottom: `0.5px solid ${C.grayBorder}`,
                        background: isSelected ? C.tealBg : "transparent",
                        cursor: "pointer", transition: "background 0.1s",
                      }}
                    >
                      <div style={{
                        width: 16, height: 16, borderRadius: "50%",
                        border: `2px solid ${isSelected ? C.teal : C.grayBorder}`,
                        background: isSelected ? C.teal : "transparent",
                        display: "flex", alignItems: "center", justifyContent: "center",
                        flexShrink: 0, transition: "all 0.15s",
                      }}>
                        {isSelected && <div style={{ width: 6, height: 6, borderRadius: "50%", background: C.white }} />}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 500, color: C.dark, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{label}</div>
                        <div style={{ fontSize: 10, color: C.gray, marginTop: 1 }}>{subtitle}</div>
                      </div>
                      {funnel && (
                        <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: fc.bg, color: fc.color, flexShrink: 0 }}>{funnel}</span>
                      )}
                    </div>
                  );
                })}
              </div>

              <div style={{ padding: "10px 20px", background: C.grayRow, borderBottom: `0.5px solid ${C.grayBorder}`, borderTop: `0.5px solid ${C.grayBorder}` }}>
                <div style={{ fontSize: 11, fontWeight: 500, color: C.gray }}>2. Pipeline steps that will run</div>
              </div>
              <PipelineSteps
                steps={workflow.steps}
                currentStep={-1}
                status="idle"
                stepLogs={{}}
                stepStartTimes={{}}
                stepDurations={{}}
                awaitingReview={false}
                mode="preview"
                selectedTopic={selectedTopic}
              />
            </div>
          </>
        )}

        {/* Pipeline Running / Done / Error */}
        {runner.status !== "idle" && (
          <div style={{ flex: 1, overflowY: "auto", padding: "16px 20px" }}>
            {/* Selected topic summary */}
            <div style={{ background: C.grayRow, borderRadius: 8, padding: "10px 14px", marginBottom: 16 }}>
              <div style={{ fontSize: 10, fontWeight: 500, color: C.gray, marginBottom: 2 }}>TOPIC</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.dark }}>{selectedTopic}</div>
              {subtitleField && (
                <div style={{ fontSize: 10, color: C.gray, marginTop: 2 }}>
                  {String(runner.context.topic[subtitleField] ?? "")}
                </div>
              )}
            </div>

            <PipelineSteps
              steps={workflow.steps}
              currentStep={runner.currentStep}
              status={runner.status}
              stepLogs={runner.stepLogs}
              stepStartTimes={runner.stepStartTimes}
              stepDurations={runner.stepDurations}
              awaitingReview={runner.awaitingReview}
              mode="live"
            />

            {/* Review panel */}
            {runner.awaitingReview && reviewMarkdown && (
              <ReviewPanel
                markdown={reviewMarkdown}
                imagePrompts={reviewImagePrompts}
                generatedImages={reviewGeneratedImages}
                imageEmployeeName={imageEmployeeName}
              />
            )}
          </div>
        )}

        {/* Footer */}
        <div style={{ padding: "12px 20px", borderTop: `0.5px solid ${C.grayBorder}`, display: "flex", alignItems: "center", gap: 12 }}>
          {runner.status === "idle" && (
            <>
              <div style={{ flex: 1, fontSize: 11, color: C.gray }}>
                {selectedTopic ? "1 topic selected" : "Select a topic to begin"}
              </div>
              <button
                onClick={() => {
                  const topic = topics.find(t => String(t[labelField]) === selectedTopic);
                  if (topic) runner.start(topic);
                }}
                disabled={!selectedTopic}
                style={{
                  fontSize: 12, fontWeight: 600, padding: "8px 20px", borderRadius: 8,
                  background: selectedTopic ? C.teal : C.grayRow,
                  color: selectedTopic ? "white" : C.grayLight,
                  border: "none",
                  cursor: selectedTopic ? "pointer" : "default",
                  fontFamily: "inherit",
                }}
              >
                Run Pipeline
              </button>
            </>
          )}

          {runner.status === "running" && !runner.awaitingReview && (
            <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.purple500, whiteSpace: "nowrap" }}>
                {runner.currentStep + 1}/{workflow.steps.length}
              </div>
              <div style={{ flex: 1, height: 4, background: C.grayRow, borderRadius: 2, overflow: "hidden" }}>
                <div style={{
                  height: "100%", background: C.purple500, borderRadius: 2,
                  width: `${((runner.currentStep + 1) / workflow.steps.length) * 100}%`,
                  transition: "width 0.5s",
                }} />
              </div>
              {runner.pipelineStartTime > 0 && <ElapsedTimer startTime={runner.pipelineStartTime} />}
            </div>
          )}

          {runner.status === "running" && runner.awaitingReview && (
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.amber }}>Review the article above before publishing</div>
              <div style={{ display: "flex", gap: 8 }}>
                <button
                  onClick={runner.reset}
                  style={{ fontSize: 11, fontWeight: 500, padding: "6px 14px", borderRadius: 6, background: C.grayRow, color: C.gray, border: `0.5px solid ${C.grayBorder}`, cursor: "pointer", fontFamily: "inherit" }}
                >
                  Restart
                </button>
                <button
                  onClick={runner.approve}
                  style={{ fontSize: 11, fontWeight: 600, padding: "6px 14px", borderRadius: 6, background: C.teal, color: "white", border: "none", cursor: "pointer", fontFamily: "inherit" }}
                >
                  Approve & Push to Notion
                </button>
              </div>
            </div>
          )}

          {runner.status === "done" && (
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontSize: 12, fontWeight: 500, color: C.teal }}>✓ Pipeline complete — blog created and pushed to Notion</div>
              <button
                onClick={onClose}
                style={{ fontSize: 11, fontWeight: 500, padding: "5px 12px", borderRadius: 6, background: C.tealBg, color: C.teal, border: "none", cursor: "pointer", fontFamily: "inherit" }}
              >
                Done
              </button>
            </div>
          )}

          {runner.status === "error" && (
            <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 500, color: C.coral }}>
                  Failed at step {runner.currentStep + 1}: {workflow.steps[Math.min(runner.currentStep, workflow.steps.length - 1)].label}
                </div>
                <div style={{ fontSize: 10, color: C.coral, marginTop: 2, opacity: 0.8 }}>{runner.error}</div>
              </div>
              <button
                onClick={runner.reset}
                style={{ fontSize: 11, fontWeight: 500, padding: "5px 12px", borderRadius: 6, background: C.coralBg, color: C.coral, border: "none", cursor: "pointer", fontFamily: "inherit", whiteSpace: "nowrap" }}
              >
                Retry
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
