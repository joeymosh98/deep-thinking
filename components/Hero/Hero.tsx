"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import TypewriterQuestion from "./TypewriterQuestion";
import PromptBox from "./PromptBox";
import QuickPills from "./QuickPills";

export default function Hero() {
  const [selectedPills, setSelectedPills] = useState<string[]>([]);

  const handleTogglePill = useCallback((pill: string) => {
    setSelectedPills((prev) =>
      prev.includes(pill) ? prev.filter((p) => p !== pill) : [...prev, pill]
    );
  }, []);

  const handleRemovePill = useCallback((pill: string) => {
    setSelectedPills((prev) => prev.filter((p) => p !== pill));
  }, []);

  return (
    <section className="relative flex flex-col min-h-screen bg-mesh">
      {/* Main content */}
      <div className="flex-1 flex items-center justify-center">
        <div className="max-w-3xl w-full mx-auto px-6 flex flex-col items-center gap-8">
          <TypewriterQuestion />
          <PromptBox selectedPills={selectedPills} onRemovePill={handleRemovePill} />
          <QuickPills selectedPills={selectedPills} onTogglePill={handleTogglePill} />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-sm text-[#5A5A70]">Scroll to explore</span>
        <motion.svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#5A5A70"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <polyline points="6 9 12 15 18 9" />
        </motion.svg>
      </div>
    </section>
  );
}
