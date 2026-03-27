/**
 * Skill Loader — reads markdown skill files from digital-employee-skills/
 * and builds the full identity prompt for each digital employee.
 *
 * Server-only (uses fs/path). Caches results in memory.
 */
import fs from "fs";
import path from "path";

/* ─── Types ─── */

export type EmployeeKey = "nova" | "atlas" | "iris" | "mika" | "zara";

export type SkillFileInfo = {
  relativePath: string;
  displayName: string;
  sizeBytes: number;
  sections: string[];
  isShared: boolean;
};

export type LoadedSkill = {
  key: EmployeeKey;
  displayName: string;
  role: string;
  model: string;
  description: string;
  identity: string;
  files: SkillFileInfo[];
  imageModel?: string;
};

export type SkillManifest = Omit<LoadedSkill, "identity">;

/* ─── Constants ─── */

const SKILLS_DIR = path.resolve(
  process.cwd(),
  "digital-employee-skills"
);

const VALID_KEYS: EmployeeKey[] = ["nova", "atlas", "iris", "mika", "zara"];

/* ─── Frontmatter parser ─── */

interface Frontmatter {
  name: string;
  displayName: string;
  role: string;
  model: string;
  description: string;
  includeShared: string[];
  imageModel?: string;
}

function parseFrontmatter(raw: string): { meta: Frontmatter; content: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return {
      meta: { name: "", displayName: "", role: "", model: "claude-opus-4-6", description: "", includeShared: [] },
      content: raw,
    };
  }

  const yaml = match[1];
  const content = match[2];

  const getString = (key: string): string => {
    // Handle multi-line ">" folded strings
    const foldedMatch = yaml.match(new RegExp(`^${key}:\\s*>\\s*\\n((?:\\s{2,}.+\\n?)+)`, "m"));
    if (foldedMatch) {
      return foldedMatch[1]
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .join(" ");
    }
    // Single-line value
    const lineMatch = yaml.match(new RegExp(`^${key}:\\s*(.+)$`, "m"));
    return lineMatch ? lineMatch[1].trim().replace(/^["']|["']$/g, "") : "";
  };

  const getArray = (key: string): string[] => {
    const blockMatch = yaml.match(new RegExp(`^${key}:\\s*\\n((?:\\s+-\\s+.+\\n?)+)`, "m"));
    if (!blockMatch) return [];
    return blockMatch[1]
      .split("\n")
      .map((l) => l.replace(/^\s+-\s+/, "").trim())
      .filter(Boolean);
  };

  return {
    meta: {
      name: getString("name"),
      displayName: getString("displayName"),
      role: getString("role"),
      model: getString("model") || "claude-opus-4-6",
      description: getString("description"),
      includeShared: getArray("includeShared"),
      imageModel: getString("imageModel") || undefined,
    },
    content,
  };
}

/* ─── File helpers ─── */

function extractSections(markdown: string): string[] {
  const matches = markdown.match(/^##\s+.+$/gm);
  return matches ? matches.map((h) => h.replace(/^##\s+/, "")) : [];
}

function buildFileInfo(
  relativePath: string,
  content: string,
  isShared: boolean
): SkillFileInfo {
  const base = path.basename(relativePath, ".md");
  // Clean display name: remove numeric prefix, convert dashes/underscores to spaces
  const displayName = base
    .replace(/^\d+\.?\s*/, "")
    .replace(/[-_]/g, " ")
    .replace(/^./, (c) => c.toUpperCase());

  return {
    relativePath,
    displayName,
    sizeBytes: Buffer.byteLength(content, "utf-8"),
    sections: extractSections(content),
    isShared,
  };
}

/* ─── Core loader ─── */

export function loadSkill(key: EmployeeKey): LoadedSkill {
  const employeeDir = path.join(SKILLS_DIR, key);
  if (!fs.existsSync(employeeDir)) {
    throw new Error(`Skill folder not found: ${employeeDir}`);
  }

  // 1. Find the primary skill file — either SKILL.md or the first numbered .md file
  const allMdFiles = fs
    .readdirSync(employeeDir)
    .filter((f) => f.endsWith(".md"))
    .sort((a, b) => {
      // SKILL.md always first, then sort by numeric prefix
      if (a === "SKILL.md") return -1;
      if (b === "SKILL.md") return 1;
      const numA = parseInt(a.match(/^(\d+)/)?.[1] || "999", 10);
      const numB = parseInt(b.match(/^(\d+)/)?.[1] || "999", 10);
      return numA - numB;
    });

  if (allMdFiles.length === 0) {
    throw new Error(`No .md files found in ${employeeDir}`);
  }

  // The first file (SKILL.md or lowest-numbered) is the primary — it has the frontmatter
  const primaryFileName = allMdFiles[0];
  const primaryPath = path.join(employeeDir, primaryFileName);
  const primaryRaw = fs.readFileSync(primaryPath, "utf-8");
  const { meta, content: primaryContent } = parseFrontmatter(primaryRaw);

  // 2. Load shared files from _shared/
  const sharedDir = path.join(SKILLS_DIR, "_shared");
  const sharedParts: string[] = [];
  const files: SkillFileInfo[] = [];

  for (const sharedName of meta.includeShared) {
    const sharedPath = path.join(sharedDir, sharedName);
    if (fs.existsSync(sharedPath)) {
      const sharedContent = fs.readFileSync(sharedPath, "utf-8");
      sharedParts.push(sharedContent);
      files.push(buildFileInfo(sharedName, sharedContent, true));
    }
  }

  // 3. Add the primary skill file
  files.push(buildFileInfo(primaryFileName, primaryContent, false));

  // 4. Load remaining files in sort order
  const remainingFiles = allMdFiles.slice(1);
  const remainingParts: string[] = [];
  for (const fileName of remainingFiles) {
    const filePath = path.join(employeeDir, fileName);
    const fileContent = fs.readFileSync(filePath, "utf-8");
    // Strip frontmatter from additional files too
    const { content } = parseFrontmatter(fileContent);
    remainingParts.push(content);
    files.push(buildFileInfo(fileName, content, false));
  }

  // 5. Concatenate: shared refs → primary → remaining files
  const identity = [...sharedParts, primaryContent, ...remainingParts].join(
    "\n\n---\n\n"
  );

  return {
    key,
    displayName: meta.displayName || key.charAt(0).toUpperCase() + key.slice(1),
    role: meta.role,
    model: meta.model,
    description: meta.description,
    identity,
    files,
    imageModel: meta.imageModel,
  };
}

/* ─── Registry (cached) ─── */

let _registry: Record<EmployeeKey, LoadedSkill> | null = null;
let _registryMtimes: Record<string, number> = {};

function getFileMtimes(): Record<string, number> {
  const mtimes: Record<string, number> = {};
  if (!fs.existsSync(SKILLS_DIR)) return mtimes;

  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".")) continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.name.endsWith(".md")) {
        mtimes[full] = fs.statSync(full).mtimeMs;
      }
    }
  };
  walk(SKILLS_DIR);
  return mtimes;
}

function isCacheStale(): boolean {
  if (!_registry) return true;
  if (process.env.NODE_ENV !== "development") return false;

  const current = getFileMtimes();
  const currentKeys = Object.keys(current).sort();
  const cachedKeys = Object.keys(_registryMtimes).sort();

  if (currentKeys.length !== cachedKeys.length) return true;
  for (let i = 0; i < currentKeys.length; i++) {
    if (currentKeys[i] !== cachedKeys[i]) return true;
    if (current[currentKeys[i]] !== _registryMtimes[cachedKeys[i]]) return true;
  }
  return false;
}

export function getSkillRegistry(): Record<EmployeeKey, LoadedSkill> {
  if (!isCacheStale() && _registry) return _registry;

  const registry = {} as Record<EmployeeKey, LoadedSkill>;
  for (const key of VALID_KEYS) {
    registry[key] = loadSkill(key);
  }

  _registry = registry;
  _registryMtimes = getFileMtimes();
  return registry;
}

export function getSkillManifest(key: EmployeeKey): SkillManifest {
  const skill = loadSkill(key);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { identity, ...manifest } = skill;
  return manifest;
}

export function getAllManifests(): SkillManifest[] {
  const registry = getSkillRegistry();
  return VALID_KEYS.map((key) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { identity, ...manifest } = registry[key];
    return manifest;
  });
}
