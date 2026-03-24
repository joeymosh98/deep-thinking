"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

const placeholders = [
  "e.g. Year 8 Science quiz on photosynthesis, 3 difficulty levels...",
  "e.g. A fun fractions worksheet for my Year 3s...",
  "e.g. Debate prompts for a Year 10 History class on the Cold War...",
  "e.g. Parent letter explaining our new homework policy...",
  "e.g. An escape room activity for revision week...",
];

// Categories for building the preview sentence
const resourceTypes = ["Worksheet", "Quiz", "Lesson Plan", "Assessment", "Activity", "Game", "Slide Deck"];
const subjects = ["Maths", "Science", "English", "History", "Geography", "Art", "Music", "PE", "Computing"];
const curriculumKeywords = ["Australian Curriculum", "Victorian Curriculum", "NSW Syllabus", "ACARA", "IB", "Common Core"];

function categorizePill(pill: string): "type" | "subject" | "curriculum" | "other" {
  if (resourceTypes.some((r) => pill.toLowerCase().includes(r.toLowerCase()))) return "type";
  if (subjects.some((s) => pill.toLowerCase().includes(s.toLowerCase()))) return "subject";
  if (curriculumKeywords.some((c) => pill.toLowerCase().includes(c.toLowerCase()))) return "curriculum";
  return "other";
}

interface PromptBoxProps {
  selectedPills: string[];
  onRemovePill: (pill: string) => void;
}

export default function PromptBox({ selectedPills, onRemovePill }: PromptBoxProps) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [shimmer, setShimmer] = useState(false);
  const [showShortcutHint, setShowShortcutHint] = useState(true);
  const [isMac, setIsMac] = useState(true);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Detect Mac vs non-Mac
  useEffect(() => {
    setIsMac(navigator.platform?.toUpperCase().includes("MAC") ?? navigator.userAgent?.includes("Mac"));
  }, []);

  // Rotate placeholders
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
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

  // Build preview sentence from selected pills
  const previewSentence = useMemo(() => {
    if (selectedPills.length === 0) return "";

    const categorized: Record<string, string[]> = { type: [], subject: [], curriculum: [], other: [] };
    selectedPills.forEach((pill) => {
      categorized[categorizePill(pill)].push(pill);
    });

    const parts: string[] = ["Create"];

    if (categorized.type.length > 0) {
      parts.push(`a ${categorized.type.join(" & ")}`);
    } else {
      parts.push("a resource");
    }

    if (categorized.subject.length > 0) {
      parts.push(`for ${categorized.subject.join(", ")}`);
    }

    if (categorized.curriculum.length > 0) {
      parts.push(`aligned to ${categorized.curriculum.join(", ")}`);
    }

    if (categorized.other.length > 0) {
      parts.push(`with ${categorized.other.join(", ")}`);
    }

    return parts.join(" ");
  }, [selectedPills]);

  // Submit flow
  const handleSubmit = useCallback(() => {
    if (submitting) return;
    setSubmitting(true);
    setShimmer(true);

    setTimeout(() => {
      setShimmer(false);
      setShowModal(true);
    }, 1500);
  }, [submitting]);

  const dismissModal = () => {
    setShowModal(false);
    setSubmitting(false);
  };

  // Keyboard shortcut
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleFocus = () => {
    setFocused(true);
    setShowShortcutHint(false);
  };

  const hasText = value.trim().length > 0;

  return (
    <>
      <div
        className={`relative w-full rounded-2xl bg-white p-4 transition-all duration-300 ${shimmer ? "rainbow-border" : ""}`}
        style={{
          border: shimmer ? undefined : `1px solid ${focused ? "#AB5DDC" : "#E0DEEE"}`,
          borderWidth: shimmer ? "2px" : "1px",
          borderStyle: "solid",
          boxShadow: focused
            ? "0 0 20px rgba(171, 93, 220, 0.2)"
            : "0 1px 3px rgba(0, 0, 0, 0.05)",
        }}
        onFocus={handleFocus}
        onBlur={() => setFocused(false)}
      >
        {/* Selected pills */}
        {selectedPills.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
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

        {/* Live preview sentence */}
        <AnimatePresence>
          {previewSentence && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="text-sm italic text-gray-400 mb-2 overflow-hidden"
            >
              {previewSentence}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Textarea area with overlay placeholder */}
        <div className="relative pr-14">
          {/* Animated overlay placeholder using Framer Motion */}
          {!hasText && (
            <div className="absolute inset-0 pointer-events-none flex items-start">
              <AnimatePresence mode="wait">
                <motion.span
                  key={placeholderIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-lg italic text-[#5A5A70]"
                >
                  {placeholders[placeholderIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          )}

          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            rows={1}
            className="w-full resize-none border-none outline-none text-[#1A1A2E] text-lg bg-transparent relative z-10"
          />
        </div>

        {/* Send button + shortcut hint */}
        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          {/* Shortcut hint */}
          <AnimatePresence>
            {showShortcutHint && (
              <motion.span
                initial={{ opacity: 0.6 }}
                animate={{ opacity: 0.6 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-xs text-gray-400 select-none whitespace-nowrap"
              >
                {isMac ? "⌘ Enter" : "Ctrl Enter"}
              </motion.span>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className={`w-12 h-12 rounded-full bg-[#832EC5] flex items-center justify-center text-white transition-all duration-200 hover:scale-105 hover:shadow-lg ${
              hasText && !submitting ? "pulse-glow" : ""
            }`}
            style={hasText || submitting ? {} : { opacity: 0.7 }}
          >
            {submitting ? (
              <svg
                className="animate-spin"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" strokeOpacity="0.3" />
                <path d="M12 2a10 10 0 0 1 10 10" />
              </svg>
            ) : (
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
            )}
          </button>
        </div>
      </div>

      {/* Sign-up modal overlay */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={dismissModal}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-[#1A1A2E] mb-2">
                Create your free account to bring this to life
              </h2>
              <p className="text-[#5A5A70] mb-6">
                Sign up and start creating classroom-ready resources in seconds.
              </p>
              <button
                type="button"
                className="bg-[#832EC5] text-white rounded-full px-6 py-3 font-medium hover:opacity-90 transition-opacity"
              >
                Sign up free
              </button>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={dismissModal}
                  className="text-sm text-gray-400 hover:text-gray-600 transition-colors underline"
                >
                  Maybe later
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
