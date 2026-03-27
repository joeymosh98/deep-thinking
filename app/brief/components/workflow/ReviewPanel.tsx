"use client";

import { C } from "../../lib/colors";
import { MarkdownArticle } from "../ui/MarkdownArticle";

type ReviewPanelProps = {
  markdown: string;
  imagePrompts: Array<{ caption: string; prompt: string; placement: string }>;
  generatedImages: Array<{ caption: string; imagePath: string; prompt: string }>;
  imageEmployeeName: string;
};

export function ReviewPanel({ markdown, imagePrompts, generatedImages, imageEmployeeName }: ReviewPanelProps) {
  return (
    <div style={{ borderTop: `1px solid ${C.grayBorder}`, marginTop: 16 }}>
      <div style={{ padding: "10px 0", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: C.dark }}>Article Preview</div>
        <div style={{ fontSize: 10, color: C.gray }}>
          {markdown.split(/\s+/).length} words | {imagePrompts.length} image{imagePrompts.length !== 1 ? "s" : ""}
        </div>
      </div>
      <div style={{
        maxHeight: 400,
        overflowY: "auto",
        padding: 16,
        background: "#FAFAFA",
        borderRadius: 8,
        border: `0.5px solid ${C.grayBorder}`,
      }}>
        <MarkdownArticle markdown={markdown} />
      </div>

      {generatedImages.length > 0 && (
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: C.gray, marginBottom: 6 }}>
            Generated Images ({imageEmployeeName})
          </div>
          {generatedImages.map((img, i) => (
            <div key={i} style={{
              padding: "8px 12px",
              background: C.purple50,
              borderRadius: 6,
              marginBottom: 6,
              border: `0.5px solid ${C.grayBorder}`,
            }}>
              {img.imagePath ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={img.imagePath} alt={img.caption} style={{ width: "100%", borderRadius: 6, marginBottom: 6 }} />
              ) : (
                <div style={{ fontSize: 10, color: C.coral, marginBottom: 4 }}>Failed to generate</div>
              )}
              <div style={{ fontSize: 11, fontWeight: 500, color: C.purple500 }}>{img.caption}</div>
              <div style={{ fontSize: 10, color: C.gray, marginTop: 2, fontStyle: "italic" }}>{img.prompt}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
