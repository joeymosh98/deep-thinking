You are executing the **Publish Blog to Webflow** automation. Follow these steps precisely.

## Step 1: Collect Input

Ask the user: "Ready to publish a blog. Paste your article and give me a title. Default author is Joey Moshinsky — let me know if you'd like to change that."

Wait for the user to provide:

| Field | Required | Default | Notes |
|-------|----------|---------|-------|
| Article text | Yes | — | Full blog post content, can include markdown |
| Blog title | Yes | — | Used as CMS name field and to generate slug |
| Author | No | Joey Moshinsky | See Author Reference below |
| Category | No | None | See Category Reference below |
| Layout | No | Layout 1 | Options: Layout 1, Layout 2, Layout 3, Layout 4 |
| Reading time | No | Auto-calculate | `Math.ceil(wordCount / 200) + " min read"` |
| Meta description | No | Auto-generate | Compelling 150-160 char SEO description from article content |
| Sub-text | No | Auto-generate | One-line subtitle/excerpt for blog card |
| FAQ pairs | No | None | Up to 6 Q&A pairs if provided |
| Pull quotes | No | None | Up to 2 highlighted quotes from the article |
| Featured | No | false | Whether to pin as featured post |

## Step 2: Generate the Slug

```
slug = title
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, '')   // remove special chars
  .replace(/\s+/g, '-')            // spaces to hyphens
  .replace(/-+/g, '-')             // collapse multiple hyphens
  .substring(0, 100)               // max length
```

## Step 3: Format Content for Webflow Rich Text

Convert the article text to Webflow-compatible HTML for the `main-content-1` rich text field:

- Markdown headings (`## H2`, `### H3`) → `<h2>`, `<h3>` tags
- Paragraphs → `<p>` tags
- Bold/italic → `<strong>` / `<em>`
- Markdown links `[text](url)` → `<a href="url">text</a>`
- Unordered lists → `<ul><li>` and ordered lists → `<ol><li>`
- Blockquotes → `<blockquote>` tags

If the article is very long (>3000 words), split across `main-content-1`, `main-content-2`, and `main-content-3` at natural section breaks (between H2 headings).

## Step 4: Generate Table of Contents

Scan the article for H2 and H3 headings. Format as plain text:
```
1. First H2 Heading
2. Second H2 Heading
   a. Sub-heading (H3)
3. Third H2 Heading
```

## Step 5: Create CMS Item via Webflow API

Use the Webflow MCP tools to create a collection item.

- **Collection ID:** `648fecd3006ff8478d8a79f6`
- **isDraft:** `false`

**fieldData:**
```
name: {blog title}
slug: {generated slug}
main-content-1: {formatted HTML — primary body}
main-content-2: {overflow content if needed, otherwise omit}
main-content-3: {overflow content if needed, otherwise omit}
select-author: {author ID from reference}
category-2: {category ID from reference, if provided}
reading-time: {e.g. "5 min read"}
meta-description: {SEO meta description}
sub-text: {subtitle/excerpt}
layouts: {layout option ID from reference}
is-featured: {true/false}
question-1 through question-6: {FAQ questions if provided}
answer-1 through answer-6: {FAQ answers if provided}
quote-1-2: {pull quote 1 if provided}
quote-2-2: {pull quote 2 if provided}
table-of-contents: {auto-generated from headings}
category-filter-text: {same as category name, for filtering}
page-index-setting: "971c791a8546dfac4aefcce66a959042"
```

**IMPORTANT:** Save the returned item ID — needed for the publish step.

## Step 6: Publish the CMS Item

After creating the item, use the Webflow MCP tools to publish collection items:

- **Collection ID:** `648fecd3006ff8478d8a79f6`
- **itemIds:** `[{the item ID from Step 5}]`

## Step 7: Publish Site to Staging

Publish to the webflow.io subdomain ONLY — do **NOT** publish to custom domains:

- **Site ID:** `611cb284a5f4f500b86d82e8`
- **publishToWebflowSubdomain:** `true`
- **customDomains:** `[]` ← empty array, NO custom domains

Staging URL: `https://tutero.webflow.io/blog/{slug}`

## Step 8: Send Slack Notification

Send a message to the **#schools-marketing-team** channel.

- **Slack Channel ID:** `C0ANJ7GM6HK`

Use the Slack MCP tools (if available) or the project's existing Slack API route at `/api/slack-notify` to send the message. If using the Slack API directly via `fetch`, use the `SLACK_BOT_TOKEN` environment variable.

**Message format:**
```
📝 *New Blog Published to Staging*

*Title:* {blog title}
*Author:* {author name}
*Category:* {category name or "Uncategorised"}

*Summary:* {2-3 sentence summary of the article}

*Staging URL:* https://tutero.webflow.io/blog/{slug}

⚠️ _Remember to add images in the Webflow CMS editor before pushing live._
```

## Step 9: Confirm to User

Report back with:
```
✅ Created blog post: "{title}"
📊 Reading time: {reading time}
🔗 Staging: https://tutero.webflow.io/blog/{slug}
💬 Notification sent to #schools-marketing-team

⚠️ Don't forget to add images in the Webflow CMS editor.
When you're happy, I can push it live to tutero.com — just say the word.
```

---

## Error Handling

- **CMS item creation fails:** Log the error, do NOT proceed to publish. Tell the user what went wrong.
- **Publish fails:** The CMS item exists but isn't published. Tell the user to try publishing manually in Webflow.
- **Slack fails:** The blog is live on staging — tell the user the staging URL directly and note that Slack notification failed.
- **Duplicate slug:** If the API returns a slug conflict, append `-2` (or increment) and retry once.

---

## Reference Data

### Authors

| Name | CMS Item ID |
|------|-------------|
| Joey Moshinsky (DEFAULT) | `648fecd4006ff8478d8a8bb7` |
| Team Tutero | `648fecd4006ff8478d8a8bb2` |
| Sugam Paudyal | `69c35929d02708ae4bc8292b` |
| Sam Dawkins | `68fef73f9afd2f449307d627` |
| JC Alarcon | `6805b23126cb673fc6dd0709` |
| Nathan Carruthers | `670cc13b0ba578ce6fcafd93` |
| Samuel Holston | `660b7b092289a18ea44a7104` |
| Nikhil Kasana | `65f94373f4add725aa7701a8` |
| Kelly Baildon | `65f7a22eade737a64bd3dd86` |
| Samantha Davies | `65f7a20002aea38a081ffc6b` |
| Bea Jorda | `648fecd4006ff8478d8a8bb9` |
| Matthew Bassat | `648fecd4006ff8478d8a8bb3` |
| Lakshmi Kola | `648fecd4006ff8478d8a8bb4` |
| Zorita Sormann | `648fecd4006ff8478d8a8bb5` |
| Eniola Adeyemi | `648fecd4006ff8478d8a8bb6` |
| Neha Sharma | `648fecd4006ff8478d8a83b0` |
| Faith Woon | `648fecd4006ff8478d8a8bb8` |

### Categories

| Name | CMS Item ID |
|------|-------------|
| Tips for Parents | `648fecd3006ff8478d8a7d68` |
| Tips for Teachers | `64cb74f83c7c4a123aab9017` |
| ATAR Guide for Students | `648fecd3006ff8478d8a7d80` |

### Layout Options

| Layout | Option ID |
|--------|-----------|
| Layout 1 (DEFAULT) | `2b6f33523965eba0c17998e6a5b3d50d` |
| Layout 2 | `6bda92c9f5e448973bb249fc889a7b89` |
| Layout 3 | `3832018ac1ef4f120caf0b4369888061` |
| Layout 4 | `ce989f9a2b0a8c8fa17fccc59737d9ad` |

### Page Index Setting

| Setting | Option ID |
|---------|-----------|
| index | `971c791a8546dfac4aefcce66a959042` |
| noindex | `b80e0ddcb910553b03a6199660b8e0e7` |
