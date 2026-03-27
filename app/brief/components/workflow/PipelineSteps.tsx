"use client";

import { useState, useEffect } from "react";
import { C } from "../../lib/colors";
import type { WorkflowStep } from "../../lib/workflows";
import type { PipelineStatus } from "../../lib/usePipelineRunner";

/** Ticking timer that shows elapsed seconds for the current step */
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

type PipelineStepsProps = {
  steps: WorkflowStep[];
  currentStep: number;
  status: PipelineStatus;
  stepLogs: Record<number, string>;
  stepStartTimes: Record<number, number>;
  stepDurations: Record<number, number>;
  awaitingReview: boolean;
  /** "idle" mode shows a preview; "running" mode shows live progress */
  mode: "preview" | "live";
  selectedTopic?: string | null;
};

export function PipelineSteps({
  steps, currentStep, status, stepLogs, stepStartTimes, stepDurations,
  awaitingReview, mode, selectedTopic,
}: PipelineStepsProps) {
  if (mode === "preview") {
    return (
      <div style={{ padding: "12px 20px" }}>
        {steps.map((step, i) => (
          <div key={step.key}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "7px 0" }}>
              <div style={{
                width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13,
                background: i === 0 && selectedTopic ? C.tealBg : C.grayRow,
                border: `1.5px solid ${i === 0 && selectedTopic ? C.teal : C.grayBorder}`,
              }}>
                {step.icon}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{step.label}</span>
                  <span style={{ fontSize: 9, fontWeight: 500, padding: "1px 5px", borderRadius: 3, background: C.grayRow, color: C.gray }}>{step.employeeKey}</span>
                </div>
              </div>
              <span style={{ fontSize: 9, color: C.grayLight, fontWeight: 500 }}>Step {i + 1}</span>
            </div>
            {i < steps.length - 1 && (
              <div style={{ marginLeft: 13, width: 2, height: 6, background: C.grayBorder }} />
            )}
          </div>
        ))}
      </div>
    );
  }

  // Live mode
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      {steps.map((step, i) => {
        const isComplete = i < currentStep;
        const isCurrent = i === currentStep;
        const isPending = i > currentStep;
        const isError = status === "error" && isCurrent;

        return (
          <div key={step.key}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0" }}>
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

              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{
                    fontSize: 12,
                    fontWeight: isCurrent || isComplete ? 600 : 400,
                    color: isPending ? C.grayLight : C.dark,
                    transition: "all 0.3s",
                  }}>
                    {step.label}
                  </div>
                  <span style={{
                    fontSize: 9, fontWeight: 500, padding: "1px 5px", borderRadius: 3,
                    background: C.grayRow,
                    color: isPending ? C.grayLight : C.gray,
                  }}>
                    {step.employeeKey}
                  </span>
                </div>
                {stepLogs[i] && (
                  <div style={{ fontSize: 10, color: isError ? C.coral : C.gray, marginTop: 2, lineHeight: 1.4 }}>
                    {stepLogs[i]}
                  </div>
                )}
                {isCurrent && status === "running" && !awaitingReview && (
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

              <div style={{ flexShrink: 0 }}>
                {isComplete && <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.tealBg, color: C.teal }}>Done</span>}
                {isCurrent && status === "running" && !awaitingReview && <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.purple100, color: C.purple500 }}>Running</span>}
                {isCurrent && awaitingReview && <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.amberBg, color: C.amber }}>Waiting</span>}
                {isError && <span style={{ fontSize: 9, fontWeight: 500, padding: "2px 6px", borderRadius: 3, background: C.coralBg, color: C.coral }}>Error</span>}
              </div>
            </div>

            {i < steps.length - 1 && (
              <div style={{ marginLeft: 15, width: 2, height: 8, background: isComplete ? C.teal : C.grayBorder, transition: "background 0.3s" }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
