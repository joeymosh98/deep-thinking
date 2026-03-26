"use client";

import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { C } from "../../lib/colors";

export function MarkdownArticle({ markdown }: { markdown: string }) {
  return (
    <div style={{ fontSize: 13, color: C.dark, lineHeight: 1.8 }}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 style={{ fontSize: 20, fontWeight: 600, color: C.purple900, marginTop: 0, marginBottom: 12, lineHeight: 1.3 }}>
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 style={{ fontSize: 16, fontWeight: 600, color: C.purple500, marginTop: 24, marginBottom: 8, lineHeight: 1.3, paddingBottom: 4, borderBottom: `1px solid ${C.grayBorder}` }}>
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 style={{ fontSize: 14, fontWeight: 600, color: C.dark, marginTop: 16, marginBottom: 6, lineHeight: 1.4 }}>
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p style={{ margin: "8px 0", lineHeight: 1.8 }}>{children}</p>
          ),
          ul: ({ children }) => (
            <ul style={{ margin: "8px 0", paddingLeft: 20 }}>{children}</ul>
          ),
          ol: ({ children }) => (
            <ol style={{ margin: "8px 0", paddingLeft: 20 }}>{children}</ol>
          ),
          li: ({ children }) => (
            <li style={{ marginBottom: 4, lineHeight: 1.7 }}>{children}</li>
          ),
          blockquote: ({ children }) => (
            <blockquote style={{
              margin: "12px 0",
              paddingLeft: 14,
              borderLeft: `3px solid ${C.purple400}`,
              color: C.gray,
              fontStyle: "italic",
            }}>
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => (
            <a href={href} style={{ color: C.purple500, textDecoration: "underline", fontWeight: 500 }}>
              {children}
            </a>
          ),
          code: ({ children, className }) => {
            const isBlock = className?.startsWith("language-");
            if (isBlock) {
              return (
                <code style={{
                  display: "block",
                  background: C.grayRow,
                  padding: 12,
                  borderRadius: 6,
                  fontSize: 12,
                  fontFamily: "monospace",
                  overflow: "auto",
                  margin: "8px 0",
                }}>
                  {children}
                </code>
              );
            }
            return (
              <code style={{
                background: C.purple50,
                padding: "1px 4px",
                borderRadius: 3,
                fontSize: 12,
                fontFamily: "monospace",
              }}>
                {children}
              </code>
            );
          },
          strong: ({ children }) => (
            <strong style={{ fontWeight: 600, color: C.dark }}>{children}</strong>
          ),
          img: ({ src, alt }) => {
            const description = alt?.replace(/^Image:\s*/, "") || "Image placeholder";

            // Real generated image
            if (src && src !== "image-placeholder") {
              return (
                <div style={{ margin: "16px 0" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={description}
                    style={{
                      width: "100%",
                      borderRadius: 8,
                      border: `0.5px solid ${C.grayBorder}`,
                    }}
                  />
                  <div style={{
                    fontSize: 10,
                    color: C.gray,
                    marginTop: 4,
                    textAlign: "center",
                    fontStyle: "italic",
                  }}>
                    {description}
                  </div>
                </div>
              );
            }

            // Placeholder (not yet generated)
            return (
              <div style={{
                margin: "16px 0",
                padding: "24px 16px",
                borderRadius: 8,
                background: C.purple50,
                border: `1px dashed ${C.purple400}`,
                display: "flex",
                alignItems: "center",
                gap: 10,
                color: C.purple500,
              }}>
                <span style={{ fontSize: 20 }}>&#128247;</span>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 500, color: C.purple400, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 2 }}>
                    Image placeholder
                  </div>
                  <div style={{ fontSize: 12, color: C.purple500, fontWeight: 500 }}>
                    {description}
                  </div>
                </div>
              </div>
            );
          },
          table: ({ children }) => (
            <div style={{ overflowX: "auto", margin: "12px 0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                {children}
              </table>
            </div>
          ),
          th: ({ children }) => (
            <th style={{
              textAlign: "left",
              padding: "6px 10px",
              background: C.purple50,
              borderBottom: `1px solid ${C.grayBorder}`,
              fontWeight: 600,
              fontSize: 11,
              color: C.purple500,
            }}>
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td style={{
              padding: "6px 10px",
              borderBottom: `0.5px solid ${C.grayBorder}`,
              color: C.gray,
            }}>
              {children}
            </td>
          ),
          hr: () => (
            <hr style={{ border: "none", borderTop: `1px solid ${C.grayBorder}`, margin: "20px 0" }} />
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
