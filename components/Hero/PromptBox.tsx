"use client";

import { useState, useEffect, useRef, useCallback } from "react";

const placeholders = [
  "e.g. Year 8 Science quiz on photosynthesis, 3 difficulty levels...",
  "e.g. A fun fractions worksheet for my Year 3s...",
  "e.g. Debate prompts for a Year 10 History class on the Cold War...",
  "e.g. Parent letter explaining our new homework policy...",
  "e.g. An escape room activity for revision week...",
];

interface PromptBoxProps {
  selectedPills: string[];
  onRemovePill: (pill: string) => void;
}

export default function PromptBox({ selectedPills, onRemovePill }: PromptBoxProps) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [placeholderVisible, setPlaceholderVisible] = useState(true);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Rotate placeholders
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderVisible(false);
      setTimeout(() => {
        setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
        setPlaceholderVisible(true);
      }, 400);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Auto-resize textarea
  const resizeTextarea = useCallback(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = `${ta.scrollHeight}px`;
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    resizeTextarea();
  };

  const hasText = value.trim().length > 0;

  return (
    <div
      className="relative w-full rounded-2xl bg-white p-4 transition-all duration-300"
      style={{
        border: `1px solid ${focused ? "#AB5DDC" : "#E0DEEE"}`,
        boxShadow: focused
          ? "0 0 20px rgba(171, 93, 220, 0.2)"
          : "0 1px 3px rgba(0, 0, 0, 0.05)",
      }}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      {/* Selected pills */}
      {selectedPills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {selectedPills.map((pill) => (
            <span
              key={pill}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FCF6FE] border border-[#832EC5] text-[#832EC5] text-sm font-medium"
            >
              {pill}
              <button
                type="button"
                onClick={() => onRemovePill(pill)}
                className="ml-0.5 hover:text-[#38085E] transition-colors leading-none text-base"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
      )}

      {/* Textarea area with overlay placeholder */}
      <div className="relative pr-14">
        {/* Overlay placeholder */}
        {!hasText && (
          <div
            className="absolute inset-0 pointer-events-none flex items-start text-lg italic text-[#5A5A70] transition-opacity duration-400"
            style={{ opacity: placeholderVisible ? 0.7 : 0 }}
          >
            {placeholders[placeholderIndex]}
          </div>
        )}

        <textarea
          ref={textareaRef}
          value={value}
          onChange={handleChange}
          rows={1}
          className="w-full resize-none border-none outline-none text-[#1A1A2E] text-lg bg-transparent relative z-10"
        />
      </div>

      {/* Send button */}
      <button
        type="button"
        className={`absolute bottom-4 right-4 w-12 h-12 rounded-full bg-[#832EC5] flex items-center justify-center text-white transition-all duration-200 hover:scale-105 hover:shadow-lg ${
          hasText ? "pulse-glow" : ""
        }`}
        style={
          hasText
            ? {}
            : { opacity: 0.7 }
        }
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      </button>
    </div>
  );
}
