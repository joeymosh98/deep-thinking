"use client";

import { useState } from "react";
import { C } from "../../lib/colors";
import { employees } from "../../data/employees";
import { SectionDivider } from "../ui/SectionDivider";
import { BrainMap } from "../ui/BrainMap";
import { useSkillManifest } from "../../lib/useSkillManifest";
import type { Employee, Capability } from "../../lib/types";

function CapabilityCard({ cap }: { cap: Capability }) {
  const isLive = cap.status === "live";
  const hasModes = cap.modes.length > 0;
  const hasRoutes = cap.apiRoutes.length > 0;

  return (
    <div style={{
      background: isLive ? C.white : C.grayRow,
      borderRadius: 8,
      padding: 12,
      border: `0.5px solid ${C.grayBorder}`,
      opacity: isLive ? 1 : 0.7,
    }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
        <div style={{ fontSize: 12, fontWeight: 500, color: C.dark }}>{cap.name}</div>
        <span style={{
          fontSize: 9,
          fontWeight: 500,
          padding: "2px 8px",
          borderRadius: 4,
          background: isLive ? C.tealBg : C.amberBg,
          color: isLive ? C.teal : C.amber,
        }}>
          {isLive ? "Live" : "Coming soon"}
        </span>
      </div>
      <div style={{ fontSize: 11, color: C.gray, lineHeight: 1.5, marginBottom: hasModes || hasRoutes ? 10 : 0 }}>
        {cap.description}
      </div>

      {/* Modes */}
      {hasModes && (
        <div style={{ marginBottom: hasRoutes ? 8 : 0 }}>
          <div style={{ fontSize: 9, fontWeight: 500, color: C.grayLight, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Modes</div>
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {cap.modes.map(m => (
              <div key={m.name} style={{
                background: C.purple50,
                borderRadius: 5,
                padding: "4px 8px",
                border: `0.5px solid ${C.purple100}`,
              }}>
                <div style={{ fontSize: 10, fontWeight: 500, color: C.purple500 }}>{m.name}</div>
                <div style={{ fontSize: 9, color: C.gray, lineHeight: 1.4, marginTop: 1 }}>{m.description}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* API Routes */}
      {hasRoutes && (
        <div>
          <div style={{ fontSize: 9, fontWeight: 500, color: C.grayLight, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 4 }}>Routes</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {cap.apiRoutes.map(r => (
              <div key={r.route} style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                <span style={{ fontSize: 10, fontFamily: "monospace", color: C.purple500 }}>{r.route}</span>
                <span style={{ fontSize: 9, color: C.grayLight }}>— {r.description}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function DigitalEmployeeCard({ emp, skillFiles }: { emp: Employee; skillFiles?: { relativePath: string; displayName: string; sizeBytes: number; sections: string[]; isShared: boolean }[] }) {
  const [showDetails, setShowDetails] = useState(false);
  const hasDetails = emp.model || emp.capabilities?.length || emp.skillKey;

  return (
    <div style={{
      background: C.white,
      borderRadius: 10,
      padding: 16,
      border: `0.5px solid ${C.grayBorder}`,
      display: "flex",
      flexDirection: "column",
      gap: 10,
    }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {emp.avatar ? (
            <img
              src={emp.avatar}
              alt={emp.name}
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                objectFit: "cover",
                flexShrink: 0,
              }}
            />
          ) : (
            <div style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${C.purple500}, ${C.purple400})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: "white", letterSpacing: "-0.02em" }}>
                {emp.name.charAt(0)}
              </span>
            </div>
          )}
          <div>
            <div style={{ fontSize: 14, fontWeight: 500, color: C.dark, letterSpacing: "-0.01em" }}>
              {emp.name}
            </div>
            <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.5 }}>{emp.role}</div>
          </div>
        </div>
        <span style={{
          fontSize: 9,
          fontWeight: 500,
          padding: "2px 8px",
          borderRadius: 4,
          background: C.purple100,
          color: C.purple500,
        }}>
          Digital
        </span>
      </div>

      {/* Bio */}
      {emp.bio && (
        <div style={{ fontSize: 12, color: C.dark, lineHeight: 1.6, fontStyle: "italic" }}>
          {emp.bio}
        </div>
      )}

      {/* Ownership tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
        {emp.ownership.map(area => (
          <span key={area} style={{
            fontSize: 10,
            padding: "2px 8px",
            borderRadius: 4,
            background: C.grayRow,
            color: C.gray,
            border: `0.5px solid ${C.grayBorder}`,
          }}>
            {area}
          </span>
        ))}
      </div>

      {/* Brain Map — always visible for digital employees with skill files */}
      {skillFiles && skillFiles.length > 0 && (
        <div style={{ marginTop: 4 }}>
          <div style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
            Brain — skill files
          </div>
          <BrainMap
            employeeName={emp.name}
            avatar={emp.avatar}
            files={skillFiles}
          />
        </div>
      )}

      {/* Technical Details toggle */}
      {hasDetails && (
        <>
          <button
            onClick={() => setShowDetails(!showDetails)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              padding: 0,
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 10,
              fontWeight: 500,
              color: C.purple500,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginTop: 4,
            }}
          >
            {showDetails ? "▾" : "▸"} Technical Details
          </button>

          {showDetails && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4, paddingTop: 10, borderTop: `0.5px solid ${C.grayBorder}` }}>
              {/* Model */}
              {emp.model && (
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, textTransform: "uppercase", letterSpacing: "0.06em" }}>Model</span>
                  <span style={{ fontSize: 11, color: C.dark, fontFamily: "monospace" }}>{emp.model}</span>
                </div>
              )}

              {/* Capabilities */}
              {emp.capabilities && emp.capabilities.length > 0 && (
                <div>
                  <div style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Capabilities</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    {emp.capabilities.map(cap => (
                      <CapabilityCard key={cap.name} cap={cap} />
                    ))}
                  </div>
                </div>
              )}

              {/* Skill file list */}
              {skillFiles && skillFiles.length > 0 && (
                <div>
                  <div style={{ fontSize: 10, fontWeight: 500, color: C.grayLight, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>Skill Files</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    {skillFiles.map(f => (
                      <div key={f.relativePath} style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "6px 10px",
                        background: f.isShared ? C.grayRow : C.purple50,
                        borderRadius: 6,
                        border: `0.5px solid ${f.isShared ? C.grayBorder : C.purple100}`,
                      }}>
                        <span style={{ fontSize: 10, fontFamily: "monospace", color: f.isShared ? C.gray : C.purple500, fontWeight: 500 }}>
                          {f.relativePath}
                        </span>
                        <span style={{ fontSize: 9, color: C.grayLight }}>
                          {(f.sizeBytes / 1024).toFixed(1)}KB
                        </span>
                        {f.isShared && (
                          <span style={{
                            fontSize: 8,
                            fontWeight: 500,
                            padding: "1px 5px",
                            borderRadius: 3,
                            background: C.amberBg,
                            color: C.amber,
                          }}>
                            shared
                          </span>
                        )}
                        <span style={{ fontSize: 9, color: C.grayLight, marginLeft: "auto" }}>
                          {f.sections.length} sections
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function EmployeesSection() {
  const humanEmployees = employees.filter(e => e.type === "human");
  const digitalEmployees = employees.filter(e => e.type === "digital");
  const { manifests, loading } = useSkillManifest();

  return (
    <div>
      {/* Summary banner */}
      <div style={{
        background: C.purple900,
        borderRadius: 10,
        padding: "14px 18px",
        marginBottom: 20,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div>
          <div style={{ fontSize: 13, fontWeight: 500, color: "white", marginBottom: 4 }}>
            {employees.length} team member{employees.length !== 1 ? "s" : ""}
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span style={{ fontSize: 10, fontWeight: 500, padding: "2px 8px", borderRadius: 4, background: C.tealBg, color: C.teal }}>
              {humanEmployees.length} Human
            </span>
            <span style={{ fontSize: 10, fontWeight: 500, padding: "2px 8px", borderRadius: 4, background: C.purple100, color: C.purple500 }}>
              {digitalEmployees.length} Digital
            </span>
          </div>
        </div>
        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", textAlign: "right", lineHeight: 1.6 }}>
          People and agents<br />powering Mission Control.
        </div>
      </div>

      {/* Human team */}
      <SectionDivider label="Human team" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 20 }}>
        {humanEmployees.map(emp => (
          <div key={emp.name} style={{
            background: C.white,
            borderRadius: 10,
            padding: 16,
            border: `0.5px solid ${C.grayBorder}`,
            display: "flex",
            flexDirection: "column",
            gap: 8,
          }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: C.dark, letterSpacing: "-0.01em" }}>
                {emp.name}
              </div>
              <span style={{
                fontSize: 9,
                fontWeight: 500,
                padding: "2px 8px",
                borderRadius: 4,
                background: C.tealBg,
                color: C.teal,
              }}>
                Human
              </span>
            </div>
            <div style={{ fontSize: 12, color: C.gray, lineHeight: 1.5 }}>{emp.role}</div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
              {emp.ownership.map(area => (
                <span key={area} style={{
                  fontSize: 10,
                  padding: "2px 8px",
                  borderRadius: 4,
                  background: C.purple50,
                  color: C.purple500,
                  border: `0.5px solid ${C.purple100}`,
                }}>
                  {area}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Digital employees */}
      <SectionDivider label="Digital employees" />
      {loading && (
        <div style={{ fontSize: 11, color: C.grayLight, padding: "8px 0" }}>Loading skill manifests...</div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
        {digitalEmployees.map(emp => (
          <DigitalEmployeeCard
            key={emp.name}
            emp={emp}
            skillFiles={emp.skillKey && manifests ? manifests[emp.skillKey]?.files : undefined}
          />
        ))}
      </div>
    </div>
  );
}
