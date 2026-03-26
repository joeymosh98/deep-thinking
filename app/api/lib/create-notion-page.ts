import { Client } from "@notionhq/client";
import { NOTION_DATABASE_ID, baseProperties } from "./notion-helpers";

type NotionBlock = ReturnType<typeof import("./notion-helpers").heading>
  | ReturnType<typeof import("./notion-helpers").paragraph>
  | ReturnType<typeof import("./notion-helpers").imageBlock>;

interface CreateNotionPageOptions {
  title: string;
  format: string;
  children: NotionBlock[];
  extraProperties?: Record<string, unknown>;
}

const NOTION_BLOCK_LIMIT = 100;

export async function createNotionPage(options: CreateNotionPageOptions) {
  if (!process.env.NOTION_API_KEY) {
    throw new Error("NOTION_API_KEY not configured. Add it to .env.local");
  }

  const notion = new Client({ auth: process.env.NOTION_API_KEY });

  const properties = {
    ...baseProperties(options.title, options.format),
    ...options.extraProperties,
  };

  // Notion allows max 100 blocks per API call
  const firstBatch = options.children.slice(0, NOTION_BLOCK_LIMIT);

  const response = await notion.pages.create({
    parent: { database_id: NOTION_DATABASE_ID },
    properties,
    children: firstBatch,
  } as Parameters<typeof notion.pages.create>[0]);

  // Append remaining blocks in batches of 100
  for (let i = NOTION_BLOCK_LIMIT; i < options.children.length; i += NOTION_BLOCK_LIMIT) {
    const batch = options.children.slice(i, i + NOTION_BLOCK_LIMIT);
    await notion.blocks.children.append({
      block_id: response.id,
      children: batch as Parameters<typeof notion.blocks.children.append>[0]["children"],
    });
  }

  return response;
}
