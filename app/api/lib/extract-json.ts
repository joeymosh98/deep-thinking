/**
 * Robust JSON extraction from LLM responses.
 * Handles code fences, trailing text after JSON, nested braces,
 * and attempts repair on truncated responses.
 */
export function extractJson<T = Record<string, unknown>>(text: string, context?: string): T {
  // Strip markdown code fences if present
  const cleaned = text.replace(/```(?:json)?\s*/gi, "").replace(/```\s*/g, "");

  // Try to find a balanced JSON object by tracking brace depth
  const start = cleaned.indexOf("{");
  if (start === -1) {
    console.error(`[extractJson] No '{' found${context ? ` (${context})` : ""}. First 500 chars:`, cleaned.substring(0, 500));
    throw new Error("No JSON object found in response");
  }

  let depth = 0;
  let inString = false;
  let escape = false;
  let end = -1;

  for (let i = start; i < cleaned.length; i++) {
    const ch = cleaned[i];

    if (escape) {
      escape = false;
      continue;
    }

    if (ch === "\\") {
      if (inString) {
        escape = true;
      }
      continue;
    }

    if (ch === '"') {
      inString = !inString;
      continue;
    }

    if (inString) continue;

    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }

  if (end !== -1) {
    // Normal balanced case
    const jsonStr = cleaned.substring(start, end + 1);
    try {
      return JSON.parse(jsonStr) as T;
    } catch (e) {
      console.error(`[extractJson] JSON.parse failed${context ? ` (${context})` : ""}:`, (e as Error).message);
      console.error(`[extractJson] Extracted string (first 500 chars):`, jsonStr.substring(0, 500));
      throw new Error("Failed to parse JSON from response");
    }
  }

  // Unbalanced — likely truncated response. Attempt repair.
  console.warn(`[extractJson] Unbalanced braces (depth=${depth})${context ? ` (${context})` : ""}. Attempting truncation repair…`);

  let repaired = cleaned.substring(start);

  // If we're inside a string, close it
  if (inString) {
    repaired += '"';
  }

  // Strip trailing partial key/value pairs by finding the last complete value.
  // Use a wide window (2000 chars) since Zara's render specs can be very large.
  const lastComplete = repaired.lastIndexOf(",");
  const lastBrace = Math.max(repaired.lastIndexOf("}"), repaired.lastIndexOf("]"));
  if (lastComplete > lastBrace && lastComplete > repaired.length - 2000) {
    repaired = repaired.substring(0, lastComplete);
  }

  // Secondary cleanup: if the last properly-closed structure is further back,
  // trim to that point to avoid dangling partial values after the comma trim
  const lastProperClose = Math.max(
    repaired.lastIndexOf('"}'),
    repaired.lastIndexOf('"]'),
    repaired.lastIndexOf("}}"),
    repaired.lastIndexOf("]}"),
  );
  if (lastProperClose > repaired.length * 0.8 && lastProperClose > lastBrace) {
    repaired = repaired.substring(0, lastProperClose + 1);
  }

  // Count open brackets/braces that need closing
  let openBraces = 0;
  let openBrackets = 0;
  let inStr = false;
  let esc = false;
  for (let i = 0; i < repaired.length; i++) {
    const ch = repaired[i];
    if (esc) { esc = false; continue; }
    if (ch === "\\" && inStr) { esc = true; continue; }
    if (ch === '"') { inStr = !inStr; continue; }
    if (inStr) continue;
    if (ch === "{") openBraces++;
    else if (ch === "}") openBraces--;
    else if (ch === "[") openBrackets++;
    else if (ch === "]") openBrackets--;
  }

  // Close open brackets then braces
  for (let i = 0; i < openBrackets; i++) repaired += "]";
  for (let i = 0; i < openBraces; i++) repaired += "}";

  try {
    const result = JSON.parse(repaired) as T;
    console.warn(`[extractJson] Truncation repair succeeded${context ? ` (${context})` : ""}`);
    return result;
  } catch (e) {
    console.error(`[extractJson] Repair failed${context ? ` (${context})` : ""}:`, (e as Error).message);
    console.error(`[extractJson] Last 300 chars of repaired:`, repaired.substring(repaired.length - 300));
    throw new Error("Unbalanced JSON in response (truncated, repair failed)");
  }
}
