/**
 * Shared Notion block helpers.
 * Used by all Notion push API routes to avoid duplication.
 */

export const NOTION_DATABASE_ID = process.env.NOTION_DATABASE_ID || "17dbfd2f80ba8015b9b4e50292e25fbe";
export const JOEY_USER_ID = process.env.NOTION_JOEY_USER_ID || "";

export function heading(text: string) {
  return {
    object: "block" as const,
    type: "heading_2" as const,
    heading_2: { rich_text: [{ type: "text" as const, text: { content: text } }] },
  };
}

export function paragraph(text: string) {
  return {
    object: "block" as const,
    type: "paragraph" as const,
    paragraph: { rich_text: [{ type: "text" as const, text: { content: text } }] },
  };
}

export function imageBlock(url: string, caption?: string) {
  return {
    object: "block" as const,
    type: "image" as const,
    image: {
      type: "external" as const,
      external: { url },
      ...(caption
        ? { caption: [{ type: "text" as const, text: { content: caption } }] }
        : {}),
    },
  };
}

/** Build standard Notion properties with optional Creator */
export function baseProperties(title: string, format: string) {
  const properties: Record<string, unknown> = {
    "Post Name": { title: [{ text: { content: title } }] },
    Format: { select: { name: format } },
    Status: { status: { name: "Agreed" } },
  };
  if (JOEY_USER_ID) {
    properties.Creator = { people: [{ id: JOEY_USER_ID }] };
  }
  return properties;
}
