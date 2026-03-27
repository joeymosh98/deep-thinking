"use client";

export const Logo = ({ light = true }: { light?: boolean }) => (
  <div style={{
    position: "absolute", bottom: 8, right: 10, fontSize: 7, fontWeight: 500,
    color: light ? "rgba(255,255,255,0.6)" : "rgba(26,26,46,0.35)", zIndex: 2,
  }}>tutero.ai</div>
);
