"use client";

import { useState, useRef, useCallback } from "react";
import type { WorkflowDef, WorkflowContext, StepResponse } from "./workflows";

export type PipelineStatus = "idle" | "running" | "paused" | "done" | "error";

export type PipelineState = {
  status: PipelineStatus;
  currentStep: number;
  stepLogs: Record<number, string>;
  stepStartTimes: Record<number, number>;
  stepDurations: Record<number, number>;
  error: string | null;
  /** Accumulated context from completed steps */
  context: WorkflowContext;
  /** Whether the pipeline is paused awaiting human review */
  awaitingReview: boolean;
  /** Pipeline-level start time for total elapsed */
  pipelineStartTime: number;
};

const INITIAL_STATE: PipelineState = {
  status: "idle",
  currentStep: -1,
  stepLogs: {},
  stepStartTimes: {},
  stepDurations: {},
  error: null,
  context: { topic: {}, results: {} },
  awaitingReview: false,
  pipelineStartTime: 0,
};

/**
 * Reusable hook that runs any WorkflowDef pipeline.
 *
 * Takes a workflow definition and returns state + controls.
 * The hook handles sequential step execution, timing, error recovery,
 * and pause/resume for human review steps.
 */
export function usePipelineRunner(workflow: WorkflowDef) {
  const [state, setState] = useState<PipelineState>(INITIAL_STATE);
  const abortRef = useRef(false);

  /** Reset pipeline to idle */
  const reset = useCallback(() => {
    abortRef.current = true;
    setState(INITIAL_STATE);
  }, []);

  /** Start the pipeline with a selected topic */
  const start = useCallback(async (topic: Record<string, unknown>) => {
    abortRef.current = false;
    const now = Date.now();
    const context: WorkflowContext = { topic, results: {} };

    setState({
      status: "running",
      currentStep: 0,
      stepLogs: { 0: `Topic: ${topic[workflow.topicSource.labelField] ?? "Selected"}` },
      stepStartTimes: { 0: now },
      stepDurations: { 0: 0 },
      error: null,
      context,
      awaitingReview: false,
      pipelineStartTime: now,
    });

    const steps = workflow.steps;

    for (let i = 1; i < steps.length; i++) {
      if (abortRef.current) return;

      const step = steps[i];

      // Human review step — pause the pipeline
      if (step.pauseAfter && !step.apiRoute) {
        const t = Date.now();
        setState(prev => ({
          ...prev,
          currentStep: i,
          stepLogs: { ...prev.stepLogs, [i]: step.runningMessage },
          stepStartTimes: { ...prev.stepStartTimes, [i]: t },
          awaitingReview: true,
          status: "running",
        }));
        return; // Pipeline pauses here — resumed by approve()
      }

      // Skip steps with no API route (like "topic selected")
      if (!step.apiRoute) {
        setState(prev => ({
          ...prev,
          currentStep: i,
          stepLogs: { ...prev.stepLogs, [i]: step.runningMessage },
          stepDurations: { ...prev.stepDurations, [i]: 0 },
        }));
        continue;
      }

      // Execute the API step
      const stepStart = Date.now();
      setState(prev => ({
        ...prev,
        currentStep: i,
        stepLogs: { ...prev.stepLogs, [i]: step.runningMessage },
        stepStartTimes: { ...prev.stepStartTimes, [i]: stepStart },
      }));

      try {
        const payload = step.buildPayload(context);
        const res = await fetch(step.apiRoute, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          throw new Error((errBody as { error?: string }).error || `${step.label} failed`);
        }

        const response: StepResponse = await res.json();
        const stepResult = step.extractResult(response);

        // Merge result into context
        context.results[step.key] = stepResult;

        const duration = Math.round((Date.now() - stepStart) / 1000);
        setState(prev => ({
          ...prev,
          stepDurations: { ...prev.stepDurations, [i]: duration },
          stepLogs: { ...prev.stepLogs, [i]: response.summary || `${step.label} complete` },
          context: { ...prev.context, results: { ...context.results } },
        }));

        // If this step has pauseAfter, pause for review
        if (step.pauseAfter) {
          setState(prev => ({
            ...prev,
            awaitingReview: true,
          }));
          return;
        }
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Unknown error";
        setState(prev => ({
          ...prev,
          error: msg,
          stepLogs: { ...prev.stepLogs, [i]: msg },
          status: "error",
        }));
        return;
      }
    }

    // All steps complete
    setState(prev => ({
      ...prev,
      currentStep: steps.length - 1,
      status: "done",
    }));
  }, [workflow]);

  /** Approve after human review — continues from the paused step */
  const approve = useCallback(async () => {
    const { context, currentStep } = state;
    setState(prev => ({ ...prev, awaitingReview: false }));

    const steps = workflow.steps;

    // Continue from the step after the review pause
    for (let i = currentStep + 1; i < steps.length; i++) {
      if (abortRef.current) return;

      const step = steps[i];
      if (!step.apiRoute) continue;

      const stepStart = Date.now();
      setState(prev => ({
        ...prev,
        currentStep: i,
        stepLogs: { ...prev.stepLogs, [i]: step.runningMessage },
        stepStartTimes: { ...prev.stepStartTimes, [i]: stepStart },
      }));

      try {
        const payload = step.buildPayload(context);
        const res = await fetch(step.apiRoute, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          const errBody = await res.json().catch(() => ({}));
          throw new Error((errBody as { error?: string }).error || `${step.label} failed`);
        }

        const response: StepResponse = await res.json();
        const stepResult = step.extractResult(response);
        context.results[step.key] = stepResult;

        const duration = Math.round((Date.now() - stepStart) / 1000);
        setState(prev => ({
          ...prev,
          stepDurations: { ...prev.stepDurations, [i]: duration },
          stepLogs: { ...prev.stepLogs, [i]: response.summary || `${step.label} complete` },
          context: { ...prev.context, results: { ...context.results } },
        }));
      } catch (e) {
        const msg = e instanceof Error ? e.message : "Unknown error";
        setState(prev => ({
          ...prev,
          error: msg,
          stepLogs: { ...prev.stepLogs, [i]: msg },
          status: "error",
        }));
        return;
      }
    }

    setState(prev => ({
      ...prev,
      currentStep: steps.length - 1,
      status: "done",
    }));
  }, [state, workflow]);

  return {
    ...state,
    steps: workflow.steps,
    start,
    approve,
    reset,
  };
}
