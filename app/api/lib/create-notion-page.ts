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

export async function createNotionPage(options: CreateNotionPageOptions) {
  if (!process.env.NOTION_API_KEY) {
    throw new Error("NOTION_API_KEY not configured. Add it to .env.local");
  }

  const notion = new Client({ auth: process.env.NOTION_API_KEY });

  const properties = {
    ...baseProperties(options.title, options.format),
    ...options.extraProperties,
  };

  const response = await notion.pages.create({
    parent: { database_id: NOTION_DATABASE_ID },
    properties,
    children: options.children,
  } as Parameters<typeof notion.pages.create>[0]);

  return response;
}
