/**
 * Automation Registry
 *
 * Single source of truth for all automations in Mission Control.
 * The automations tab reads from this registry to render cards.
 * Each page section consumes the relevant automation config.
 *
 * Automations with the same `group` are rendered as one card with
 * multiple instances listed inside (e.g. all Push to Notion instances).
 *
 * To add a new automation:
 * 1. Add an entry here
 * 2. Create the API route if needed
 * 3. Use `useNotionPush` hook on the page with the matching storageKey
 */

export type AutomationDef = {
  /** Unique key used for state, localStorage, and management controls */
  key: string;
  /** Display name shown on the automation card */
  name: string;
  /** Group key — automations with the same group are nested under one card */
  group?: string;
  /** Which section tab this automation is used on */
  section: string;
  /** Type of automation */
  type: "notion-push" | "ai-agent" | "webflow-publish";
  /** API route path */
  apiRoute: string;
  /** localStorage key for push state (notion-push type only) */
  storageKey?: string;
  /** Owner responsible for this automation */
  owner: string;
  /** Default status */
  defaultStatus: "Live" | "Paused" | "Testing";
  /** Default priority */
  defaultPriority: "P1" | "P2" | "P3";
  /** Short description for the automation card */
  description: string;
  /** How the automation is triggered */
  trigger: string;
  /** Where data goes */
  destination: string;
  /** What content is written to the page body */
  bodyContent: string;
  /** Notion properties set (notion-push type only) */
  properties?: string[];
  /** AI agent modes (ai-agent type only) */
  modes?: { label: string; desc: string }[];
  /**
   * Page-specific modifications — things this automation does differently
   * from the base pattern. Displayed on the automation card so you can
   * see at a glance what's custom per page.
   */
  modifications: string[];
  /** UI behaviour config */
  ui: {
    /** Show Notion filter pills on the page */
    showFilter: boolean;
    /** Show green pushed styling on items */
    showPushedStyle: boolean;
    /** Label for the push button */
    pushLabel?: string;
  };
};

/** Group metadata for grouped automations */
export type AutomationGroup = {
  key: string;
  name: string;
  type: "notion-push" | "ai-agent" | "webflow-publish";
  description: string;
  /** The shared behaviour across all instances */
  sharedBehaviour: string[];
  /** Individual instances within this group */
  instances: AutomationDef[];
};

export const automations: AutomationDef[] = [
  // ── Push to Notion (grouped) ──
  {
    key: "push-to-notion",
    name: "Organic Social",
    group: "push-to-notion",
    section: "social",
    type: "notion-push",
    apiRoute: "/api/notion",
    storageKey: "pushedToNotion",
    owner: "Joey",
    defaultStatus: "Live",
    defaultPriority: "P1",
    description: "Pushes video concepts to Notion with hook, brief, goal, and details.",
    trigger: 'Click "Push to Notion" on any expanded video card',
    destination: "Notion \u2192 Posting Schedule database",
    bodyContent: "Hook, Full Brief, Goal, Details",
    properties: ["Post Name", "Format: Short-Form Video", "Status: Agreed", "Creator: Joey", "Posting Date (auto)"],
    modifications: [],
    ui: { showFilter: true, showPushedStyle: true, pushLabel: "Push to Notion" },
  },
  {
    key: "push-to-notion-ad",
    name: "Ad Creative",
    group: "push-to-notion",
    section: "ads",
    type: "notion-push",
    apiRoute: "/api/notion-ad",
    storageKey: "pushedAdsToNotion",
    owner: "Joey",
    defaultStatus: "Live",
    defaultPriority: "P1",
    description: "Pushes ad creatives to Notion with headline, concept, meta copy, and all properties.",
    trigger: 'Click "Push to Notion" on any expanded ad card',
    destination: "Notion \u2192 Posting Schedule database",
    bodyContent: "Headline, Subtitle, Concept, Visual Direction, CTA, Tags, Meta Copy (2 options)",
    properties: ["Post Name", "Format: Static Ad", "Status: Agreed", "Creator: Joey"],
    modifications: [
      "Writes Meta Ad Copy \u2014 Option 1 & Option 2 as separate sections",
      "Includes visual direction as text",
      "Title format: \"Ad {number} \u2014 {name}\"",
    ],
    ui: { showFilter: true, showPushedStyle: true, pushLabel: "Push to Notion" },
  },
  {
    key: "push-to-notion-reddit",
    name: "Reddit Strategy",
    group: "push-to-notion",
    section: "reddit",
    type: "notion-push",
    apiRoute: "/api/notion-reddit",
    storageKey: "pushedRedditToNotion",
    owner: "Jedrek",
    defaultStatus: "Live",
    defaultPriority: "P2",
    description: "Pushes Reddit strategies to Notion with subreddit, approach, risk, and owner.",
    trigger: 'Click "Push to Notion" on any expanded strategy card',
    destination: "Notion \u2192 Posting Schedule database",
    bodyContent: "Subreddit, Approach, Risk Level, Owner",
    properties: ["Post Name: Reddit \u2014 {title}", "Format: Reddit Post", "Status: Agreed", "Creator: Joey"],
    modifications: [
      "Manual approval required before execution",
      "Risk level included in page body",
    ],
    ui: { showFilter: true, showPushedStyle: true, pushLabel: "Push to Notion" },
  },
  {
    key: "push-to-notion-blog",
    name: "Blog Article",
    group: "push-to-notion",
    section: "blog",
    type: "notion-push",
    apiRoute: "/api/notion-blog",
    storageKey: "pushedBlogToNotion",
    owner: "Joey",
    defaultStatus: "Live",
    defaultPriority: "P1",
    description: "Pushes blog articles to Notion with writing brief, outline, SEO notes, and all properties.",
    trigger: 'Click "Push to Notion" on any expanded article card',
    destination: "Notion \u2192 Posting Schedule database",
    bodyContent: "Writing Brief, Article Outline, Target Keyword, Funnel Stage, Word Count, SEO Notes, CTA",
    properties: ["Post Name", "Format: Blog", "Status: Agreed", "Creator: Joey"],
    modifications: [
      "Includes detailed writing brief and SEO notes",
      "Word count varies by funnel stage",
    ],
    ui: { showFilter: true, showPushedStyle: true, pushLabel: "Push to Notion" },
  },

  // ── Publish Blog to Webflow ──
  {
    key: "publish-blog-webflow",
    name: "Publish Blog to Webflow",
    section: "blog",
    type: "webflow-publish",
    apiRoute: "/publish-blog",
    owner: "Joey",
    defaultStatus: "Live",
    defaultPriority: "P1",
    description:
      "Takes a finished blog article, formats it for the Tutero Webflow CMS, creates the CMS item, publishes to the webflow.io staging subdomain, and sends a Slack notification with the staging URL.",
    trigger: "Run /publish-blog in Claude Code",
    destination: "Webflow CMS \u2192 Blog: Articles collection \u2192 tutero.webflow.io staging",
    bodyContent: "Title, HTML content (up to 3 rich text fields), TOC, meta description, sub-text, FAQs (up to 6), pull quotes (up to 2)",
    properties: [
      "Author (17 options)",
      "Category: Tips for Parents / Teachers / ATAR Guide",
      "Layout: 1\u20134",
      "Reading time (auto)",
      "Page index: index/noindex",
      "Featured flag",
    ],
    modifications: [
      "Markdown \u2192 Webflow HTML conversion",
      "Auto-generates TOC from H2/H3 headings",
      "Splits long articles (>3000 words) across 3 content fields",
      "Publishes to staging only \u2014 never to custom domains",
      "Slack notification to #schools-marketing-team on publish",
    ],
    ui: { showFilter: false, showPushedStyle: false },
  },

];

/** Group automations by their `group` key. Ungrouped ones get their own group. */
export function getGroupedAutomations(): AutomationGroup[] {
  const groups: AutomationGroup[] = [];
  const grouped = new Map<string, AutomationDef[]>();
  const ungrouped: AutomationDef[] = [];

  for (const a of automations) {
    if (a.group) {
      const list = grouped.get(a.group) || [];
      list.push(a);
      grouped.set(a.group, list);
    } else {
      ungrouped.push(a);
    }
  }

  // Push to Notion group
  const notionInstances = grouped.get("push-to-notion");
  if (notionInstances) {
    groups.push({
      key: "push-to-notion",
      name: "Push to Notion",
      type: "notion-push",
      description:
        "Pushes content from any Mission Control page to the Posting Schedule database in Notion. Each instance adapts to the content type \u2014 setting the right Format, properties, and page body. Push state is persisted to localStorage to prevent duplicates.",
      sharedBehaviour: [
        "Creates a page in the Posting Schedule database",
        "Sets Post Name, Format, Status: Agreed, Creator: Joey",
        "Writes structured body content (headings + paragraphs)",
        "Push state persisted to localStorage \u2014 survives refresh",
        "Green styling + \u2713 Notion badge on pushed items",
        "Filter pills: All / Pushed / Not pushed",
      ],
      instances: notionInstances,
    });
  }

  // Ungrouped automations as single-instance groups
  for (const a of ungrouped) {
    groups.push({
      key: a.key,
      name: a.name,
      type: a.type,
      description: a.description,
      sharedBehaviour: [],
      instances: [a],
    });
  }

  return groups;
}

/** Look up an automation by key */
export function getAutomation(key: string): AutomationDef | undefined {
  return automations.find((a) => a.key === key);
}

/** Get all automations for a given section */
export function getAutomationsForSection(section: string): AutomationDef[] {
  return automations.filter((a) => a.section === section);
}
