"use client";

import { useState, useCallback } from "react";
import { motion, type Transition } from "framer-motion";
import TypewriterQuestion from "./TypewriterQuestion";
import PromptBox from "./PromptBox";
import QuickPills from "./QuickPills";

const ease: Transition["ease"] = [0.25, 0.1, 0.25, 1];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const typewriterVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" as const },
  },
};

const promptBoxVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease },
  },
};

const quickPillsVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease },
  },
};

const scrollIndicatorVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" as const, delay: 2 },
  },
};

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
        <motion.div
          className="max-w-4xl w-full mx-auto px-6 flex flex-col items-center gap-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={typewriterVariants}>
            <TypewriterQuestion />
          </motion.div>
          <motion.div className="w-full" variants={promptBoxVariants}>
            <PromptBox selectedPills={selectedPills} onRemovePill={handleRemovePill} />
          </motion.div>
          <motion.div variants={quickPillsVariants}>
            <QuickPills selectedPills={selectedPills} onTogglePill={handleTogglePill} />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        variants={scrollIndicatorVariants}
        initial="hidden"
        animate="visible"
      >
        <span className="text-sm text-[#5A5A70]">See what teachers are creating ↓</span>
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
      </motion.div>
    </section>
  );
}
