import Anthropic from "@anthropic-ai/sdk";
import { getSkillRegistry, type EmployeeKey } from "./skill-loader";
import { extractJson } from "./extract-json";

export type { EmployeeKey } from "./skill-loader";

let _client: Anthropic | null = null;
function getClient(): Anthropic {
  if (!_client) {
    if (!process.env.ANTHROPIC_API_KEY) {
      throw new Error("ANTHROPIC_API_KEY not configured");
    }
    _client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  }
  return _client;
}

/**
 * Call a digital employee with their full identity injected.
 *
 * The employee's complete brain/persona is always prepended to the system prompt,
 * followed by a task-specific block. This guarantees every AI call has the employee's
 * full knowledge, brand rules, and capabilities loaded.
 */
export type CallMeta = {
  employee: string;
  model: string;
  filesLoaded: { path: string; name: string; sizeBytes: number }[];
  totalPromptChars: number;
};

export async function callEmployee(options: {
  employee: EmployeeKey;
  task: string;
  userPrompt: string;
  maxTokens: number;
  context: string;
}): Promise<{ text: string; truncated: boolean; _meta: CallMeta }> {
  const { employee, task, userPrompt, maxTokens, context } = options;
  const registry = getSkillRegistry();
  const skill = registry[employee];
  if (!skill) throw new Error(`Unknown employee: ${employee}`);

  const systemPrompt = `${skill.identity}\n\n---\n\n## CURRENT TASK: ${task}`;

  const message = await getClient().messages.create({
    model: skill.model,
    max_tokens: maxTokens,
    system: systemPrompt,
    messages: [{ role: "user", content: userPrompt }],
  });

  const truncated = message.stop_reason === "max_tokens";
  if (truncated) {
    console.warn(`[${context}] Response truncated (max_tokens hit)`);
  }

  const firstBlock = message.content?.[0];
  const text = firstBlock?.type === "text" ? firstBlock.text : "";
  return {
    text,
    truncated,
    _meta: {
      employee,
      model: skill.model,
      filesLoaded: skill.files.map((f) => ({
        path: f.relativePath,
        name: f.displayName,
        sizeBytes: f.sizeBytes,
      })),
      totalPromptChars: systemPrompt.length,
    },
  };
}

/**
 * Call an employee and parse the response as JSON.
 * Combines callEmployee + extractJson in one step.
 */
export async function callEmployeeJson<T>(options: {
  employee: EmployeeKey;
  task: string;
  userPrompt: string;
  maxTokens: number;
  context: string;
}): Promise<{ data: T; truncated: boolean }> {
  const { text, truncated } = await callEmployee(options);
  const data = extractJson<T>(text, options.context);
  return { data, truncated };
}

/** Check that ANTHROPIC_API_KEY is set. Use at the top of API routes for early 400. */
export function requireApiKey(): void {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new Error("ANTHROPIC_API_KEY not configured");
  }
}
