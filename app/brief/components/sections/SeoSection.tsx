"use client";

import { useState } from "react";
import { C } from "../../lib/colors";
import { cycleStatus, getStatusColor, colorMap } from "../../lib/statusUtils";
import { SectionDivider } from "../ui/SectionDivider";
import { SectionBanner } from "../ui/SectionBanner";
import { FilterPillGroup } from "../ui/FilterPillGroup";
import { keywords, landingPages, templates } from "../../data/seo";

const kwStatuses = ["Not started", "In progress", "Published"] as const;
const landingStatArr = ["Not started", "In progress", "Live"] as const;
const templateStatArr = ["Not started", "In progress", "Published"] as const;
const clusterFilters = ["All", "Resource Creation", "Subject-Specific", "Pain Points", "Comparison"];
const kwStatusFilters = ["All", "Not started", "In progress", "Published"];

const diffColor = colorMap({
  Low: { color: C.teal, bg: C.tealBg },
  Med: { color: C.amber, bg: C.amberBg },
  High: { color: C.coral, bg: C.coralBg },
});

const intentColor = colorMap({
  Informational: { color: C.blue, bg: C.blueBg },
  Transactional: { color: C.teal, bg: C.tealBg },
  Navigational: { color: C.purple500, bg: C.purple100 },
});

export function SeoSection() {
  const [seoClusterFilter, setSeoClusterFilter] = useState("All");
  const [seoStatusFilter, setSeoStatusFilter] = useState("All");
  const [seoKeywordStatuses, setSeoKeywordStatuses] = useState<Record<string, string>>({});
  const [seoLandingStatuses, setSeoLandingStatuses] = useState<Record<string, string>>({});
  const [seoTemplateStatuses, setSeoTemplateStatuses] = useState<Record<string, string>>({});

  const filteredKeywords = keywords.filter((kw) => {
    const clusterMatch = seoClusterFilter === "All" || kw.cluster === seoClusterFilter;
    const status = seoKeywordStatuses[kw.keyword] || "Not started";
    const statusMatch = seoStatusFilter === "All" || status === seoStatusFilter;
    return clusterMatch && statusMatch;
  });

  return (
    <div>
      {/* SEO overview banner */}
      <SectionBanner
        label="SEO strategy"
        title="Own the searches teachers already make."
        description="Keyword research, subject landing pages, and template gallery — the technical foundation that drives organic discovery."
        stats={[
          { label: "Target keywords", value: "28" },
          { label: "Subject pages", value: "10" },
          { label: "Template gallery", value: "12" },
        ]}
      />

      {/* Keyword Clusters */}
      <SectionDivider label="Keyword clusters" />
      <FilterPillGroup label="Cluster" options={clusterFilters} value={seoClusterFilter} onChange={setSeoClusterFilter} />
      <div style={{ marginTop: 4, marginBottom: 16 }}>
        <FilterPillGroup label="Status" options={kwStatusFilters} value={seoStatusFilter} onChange={setSeoStatusFilter} />
      </div>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.grayBorder}` }}>
              {["Keyword", "Vol", "Intent", "Diff", "Status", "Target"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "8px 6px", fontSize: 10, fontWeight: 500, color: C.purple500, letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredKeywords.map((kw, i) => {
              const st = seoKeywordStatuses[kw.keyword] || "Not started";
              const sc = getStatusColor(st);
              const dc = diffColor(kw.difficulty);
              const ic = intentColor(kw.intent);
              return (
                <tr key={i} style={{ borderBottom: `0.5px solid ${C.grayBorder}`, background: i % 2 === 0 ? "transparent" : C.grayRow }}>
                  <td style={{ padding: "7px 6px", fontWeight: 500, color: C.dark, maxWidth: 220 }}>{kw.keyword}</td>
                  <td style={{ padding: "7px 6px", color: C.gray, fontFamily: "monospace", fontSize: 10 }}>{kw.volume}</td>
                  <td style={{ padding: "7px 6px" }}><span style={{ fontSize: 10, fontWeight: 500, padding: "2px 7px", borderRadius: 4, background: ic.bg, color: ic.color }}>{kw.intent}</span></td>
                  <td style={{ padding: "7px 6px" }}><span style={{ fontSize: 10, fontWeight: 500, padding: "2px 7px", borderRadius: 4, background: dc.bg, color: dc.color }}>{kw.difficulty}</span></td>
                  <td style={{ padding: "7px 6px" }}>
                    <button onClick={() => cycleStatus(kw.keyword, st, [...kwStatuses], setSeoKeywordStatuses)} style={{ fontSize: 10, fontWeight: 500, padding: "2px 7px", borderRadius: 4, background: sc.bg, color: sc.color, border: "none", cursor: "pointer" }}>{st}</button>
                  </td>
                  <td style={{ padding: "7px 6px", color: C.gray, fontSize: 10 }}>{kw.target}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div style={{ fontSize: 10, color: C.grayLight, marginTop: 8 }}>Showing {filteredKeywords.length} of {keywords.length} keywords. Click status to cycle.</div>

      {/* Subject Landing Pages */}
      <SectionDivider label="Subject landing pages" />
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.grayBorder}` }}>
              {["Subject", "URL Path", "Status", "Target Keywords"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "8px 6px", fontSize: 10, fontWeight: 500, color: C.purple500, letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {landingPages.map((lp, i) => {
              const st = seoLandingStatuses[lp.subject] || "Not started";
              const sc = getStatusColor(st);
              return (
                <tr key={i} style={{ borderBottom: `0.5px solid ${C.grayBorder}`, background: i % 2 === 0 ? "transparent" : C.grayRow }}>
                  <td style={{ padding: "7px 6px", fontWeight: 500, color: C.dark }}>{lp.subject}</td>
                  <td style={{ padding: "7px 6px", color: C.purple500, fontSize: 11, fontFamily: "monospace" }}>{lp.path}</td>
                  <td style={{ padding: "7px 6px" }}>
                    <button onClick={() => cycleStatus(lp.subject, st, [...landingStatArr], setSeoLandingStatuses)} style={{ fontSize: 10, fontWeight: 500, padding: "2px 7px", borderRadius: 4, background: sc.bg, color: sc.color, border: "none", cursor: "pointer" }}>{st}</button>
                  </td>
                  <td style={{ padding: "7px 6px", color: C.gray, fontSize: 10 }}>{lp.keywords}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* E. Template Gallery */}
      <SectionDivider label="Template gallery — public-facing examples" />
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11 }}>
          <thead>
            <tr style={{ borderBottom: `1px solid ${C.grayBorder}` }}>
              {["Template", "Subject", "Type", "Target Search", "Status"].map((h) => (
                <th key={h} style={{ textAlign: "left", padding: "8px 6px", fontSize: 10, fontWeight: 500, color: C.purple500, letterSpacing: "0.05em", textTransform: "uppercase" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {templates.map((t, i) => {
              const st = seoTemplateStatuses[t.name] || "Not started";
              const sc = getStatusColor(st);
              return (
                <tr key={i} style={{ borderBottom: `0.5px solid ${C.grayBorder}`, background: i % 2 === 0 ? "transparent" : C.grayRow }}>
                  <td style={{ padding: "7px 6px", fontWeight: 500, color: C.dark }}>{t.name}</td>
                  <td style={{ padding: "7px 6px", color: C.gray, fontSize: 10 }}>{t.subject}</td>
                  <td style={{ padding: "7px 6px" }}><span style={{ fontSize: 10, fontWeight: 500, padding: "2px 7px", borderRadius: 4, background: C.purple100, color: C.purple500 }}>{t.type}</span></td>
                  <td style={{ padding: "7px 6px", color: C.gray, fontSize: 10, fontStyle: "italic" }}>{t.search}</td>
                  <td style={{ padding: "7px 6px" }}>
                    <button onClick={() => cycleStatus(t.name, st, [...templateStatArr], setSeoTemplateStatuses)} style={{ fontSize: 10, fontWeight: 500, padding: "2px 7px", borderRadius: 4, background: sc.bg, color: sc.color, border: "none", cursor: "pointer" }}>{st}</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
