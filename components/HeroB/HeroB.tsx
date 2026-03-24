"use client";

import { motion, type Transition } from "framer-motion";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";

const ease: Transition["ease"] = [0.25, 0.1, 0.25, 1];

const resources = [
  {
    label: "Lesson Slideshow",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="22" height="16" rx="2" />
        <line x1="10" y1="24" x2="18" y2="24" />
        <line x1="14" y1="20" x2="14" y2="24" />
      </svg>
    ),
    description: "Complete slide decks ready to present",
  },
  {
    label: "Worksheet",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 3h12l5 5v17H6V3z" />
        <path d="M18 3v5h5" />
        <line x1="10" y1="13" x2="19" y2="13" />
        <line x1="10" y1="17" x2="17" y2="17" />
        <line x1="10" y1="21" x2="15" y2="21" />
      </svg>
    ),
    description: "Print-ready, differentiated worksheets",
  },
  {
    label: "Unit Plan",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="3" width="20" height="22" rx="2" />
        <line x1="9" y1="8" x2="19" y2="8" />
        <line x1="9" y1="12" x2="19" y2="12" />
        <line x1="9" y1="16" x2="16" y2="16" />
        <line x1="9" y1="20" x2="13" y2="20" />
      </svg>
    ),
    description: "Structured, curriculum-aligned unit plans",
  },
  {
    label: "Quiz",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="14" cy="14" r="11" />
        <path d="M11 10.5a3 3 0 1 1 4.5 2.6c-.8.5-1.5 1.2-1.5 2.4" />
        <circle cx="14" cy="19.5" r="0.5" fill="currentColor" />
      </svg>
    ),
    description: "Auto-levelled quizzes and assessments",
  },
  {
    label: "Activity",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 4l2.5 5 5.5.8-4 3.9.9 5.3-4.9-2.6L9.1 19l.9-5.3-4-3.9 5.5-.8L14 4z" />
      </svg>
    ),
    description: "Escape rooms, games, and hands-on tasks",
  },
  {
    label: "Rubric",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="20" height="20" rx="2" />
        <line x1="4" y1="10" x2="24" y2="10" />
        <line x1="4" y1="16" x2="24" y2="16" />
        <line x1="11" y1="4" x2="11" y2="24" />
        <line x1="18" y1="4" x2="18" y2="24" />
      </svg>
    ),
    description: "Detailed marking rubrics and criteria",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease },
  },
};

const headlineVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

const sublineVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease, delay: 0.15 },
  },
};

export default function HeroB() {
  const [showModal, setShowModal] = useState(false);
  const [selectedResource, setSelectedResource] = useState("");

  const handleClick = (label: string) => {
    setSelectedResource(label);
    setShowModal(true);
  };

  return (
    <section className="relative flex flex-col min-h-screen bg-mesh">
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          className="max-w-5xl w-full mx-auto px-6 flex flex-col items-center"
          initial="hidden"
          animate="visible"
        >
          {/* Headline */}
          <motion.p
            variants={headlineVariants}
            className="text-sm font-semibold uppercase tracking-widest text-[#832EC5] mb-4"
          >
            The AI teaching platform.
          </motion.p>

          <motion.h1
            variants={headlineVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-center text-[#1A1A2E] leading-[1.1] tracking-tight"
          >
            Built for teachers.
            <br />
            <span className="gradient-text">Not adapted from ChatGPT.</span>
          </motion.h1>

          <motion.p
            variants={sublineVariants}
            className="mt-5 text-lg md:text-xl text-[#5A5A70] text-center max-w-2xl"
          >
            Curriculum-aligned lessons, worksheets, quizzes, and more —
            <br className="hidden md:block" />
            generated in under 60 seconds. Pick one and see for yourself.
          </motion.p>

          {/* Resource buttons grid */}
          <motion.div
            className="mt-12 w-full grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl"
            variants={containerVariants}
          >
            {resources.map(({ label, icon, description }) => (
              <motion.button
                key={label}
                variants={cardVariants}
                onClick={() => handleClick(label)}
                whileHover={{
                  y: -6,
                  scale: 1.03,
                  boxShadow: "0 20px 40px rgba(131, 46, 197, 0.15)",
                  borderColor: "#832EC5",
                }}
                whileTap={{ scale: 0.97 }}
                className="group relative flex flex-col items-center text-center px-6 py-7 rounded-2xl bg-white border border-[#E0DEEE] shadow-sm cursor-pointer transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-[#832EC5] focus-visible:ring-offset-2"
              >
                <div className="text-[#832EC5] mb-3 group-hover:scale-110 transition-transform duration-200">
                  {icon}
                </div>
                <span className="text-base font-bold text-[#1A1A2E] group-hover:text-[#832EC5] transition-colors duration-200">
                  {label}
                </span>
                <span className="text-xs text-[#5A5A70] mt-1 leading-snug">
                  {description}
                </span>
              </motion.button>
            ))}
          </motion.div>

          {/* Bottom tagline */}
          <motion.p
            className="mt-10 text-sm text-[#5A5A70]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            Free for every teacher. No credit card needed.
          </motion.p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <span className="text-sm text-[#5A5A70]">See how it works ↓</span>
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

      {/* Sign-up modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white rounded-2xl p-8 max-w-md w-full mx-4 text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-16 h-16 rounded-2xl bg-[#FCF6FE] border border-[#E0DEEE] flex items-center justify-center mx-auto mb-4 text-[#832EC5]">
                {resources.find((r) => r.label === selectedResource)?.icon}
              </div>
              <h2 className="text-2xl font-bold text-[#1A1A2E] mb-2">
                Create your {selectedResource}
              </h2>
              <p className="text-[#5A5A70] mb-6">
                Sign up free and we&apos;ll generate a curriculum-aligned {selectedResource.toLowerCase()} in under 60 seconds.
              </p>
              <button
                type="button"
                className="w-full bg-[#832EC5] text-white rounded-full px-6 py-3.5 font-bold text-lg hover:brightness-110 hover:shadow-lg hover:shadow-[#832EC5]/25 transition-all duration-300"
              >
                Get started free
              </button>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="text-sm text-gray-400 hover:text-gray-600 transition-colors underline"
                >
                  Maybe later
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
