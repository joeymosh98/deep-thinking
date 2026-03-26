"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

/* ------------------------------------------------------------------ */
/*  Each preview has two modes:                                        */
/*  - animated: builds from scratch (plays on active turn)             */
/*  - static: shows final state instantly (all other times)            */
/* ------------------------------------------------------------------ */

function SlideshowPreview({ animated }: { animated: boolean }) {
  const d = animated ? 0.15 : 0;
  const dur = animated ? 0.35 : 0;
  return (
    <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-b from-[#F4F3FB] to-[#FCF6FE] border border-[#E0DEEE]/60 p-2.5 flex flex-col overflow-hidden">
      <motion.div className="h-2 rounded-sm bg-[#832EC5] mb-2"
        initial={animated ? { width: 0 } : false} animate={{ width: "60%" }}
        transition={{ delay: d, duration: dur, ease }} />
      {["80%", "65%", "72%"].map((w, i) => (
        <motion.div key={i} className="flex items-center gap-1.5 mb-1.5"
          initial={animated ? { opacity: 0, x: -8 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: d + 0.2 + i * 0.1, duration: dur }}>
          <div className="w-1.5 h-1.5 rounded-full bg-[#AB5DDC] shrink-0" />
          <div className="h-1 rounded-full bg-[#E0DEEE]" style={{ width: w }} />
        </motion.div>
      ))}
      <div className="mt-auto flex justify-center gap-1">
        {[0, 1, 2].map(i => (
          <motion.div key={i} className="rounded-full"
            style={{ width: i === 0 ? 5 : 4, height: i === 0 ? 5 : 4, background: i === 0 ? "#832EC5" : "#E0DEEE" }}
            initial={animated ? { scale: 0 } : false} animate={{ scale: 1 }}
            transition={{ delay: d + 0.6 + i * 0.06, duration: 0.15 }} />
        ))}
      </div>
    </div>
  );
}

function WorksheetPreview({ animated }: { animated: boolean }) {
  const d = animated ? 0.15 : 0;
  const dur = animated ? 0.35 : 0;
  return (
    <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-b from-[#FCF6FE] to-white border border-[#E0DEEE]/60 p-2.5 flex flex-col overflow-hidden">
      <motion.div className="h-2 rounded-sm bg-[#832EC5] mb-1.5"
        initial={animated ? { width: 0 } : false} animate={{ width: "66%" }}
        transition={{ delay: d, duration: dur, ease }} />
      <motion.div className="flex items-center gap-1 mb-2"
        initial={animated ? { opacity: 0 } : false} animate={{ opacity: 1 }}
        transition={{ delay: d + 0.2, duration: dur }}>
        <span className="text-[6px] font-semibold text-[#832EC5]">Name:</span>
        <div className="flex-1 border-b border-[#E0DEEE]" />
      </motion.div>
      {["90%", "100%", "65%", "80%"].map((w, i) => (
        <motion.div key={i} className="h-1 rounded-full bg-[#E0DEEE] mb-1"
          initial={animated ? { width: 0 } : false} animate={{ width: w }}
          transition={{ delay: d + 0.3 + i * 0.08, duration: dur, ease }} />
      ))}
    </div>
  );
}

function UnitPlanPreview({ animated }: { animated: boolean }) {
  const d = animated ? 0.15 : 0;
  const dur = animated ? 0.35 : 0;
  return (
    <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-b from-[#FCF6FE] to-white border border-[#E0DEEE]/60 p-2.5 flex flex-col overflow-hidden">
      <motion.div className="h-2 rounded-sm bg-[#832EC5] mb-2"
        initial={animated ? { width: 0 } : false} animate={{ width: "50%" }}
        transition={{ delay: d, duration: dur, ease }} />
      {[1, 2, 3, 4].map(n => (
        <motion.div key={n} className="flex items-center gap-1.5 mb-1.5"
          initial={animated ? { opacity: 0, x: -6 } : false}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: d + 0.15 + n * 0.1, duration: dur }}>
          <div className="w-3.5 h-3.5 rounded border border-[#AB5DDC] flex items-center justify-center shrink-0">
            <span className="text-[6px] font-bold text-[#832EC5]">{n}</span>
          </div>
          <div className="h-1 rounded-full bg-[#E0DEEE] flex-1" />
        </motion.div>
      ))}
    </div>
  );
}

function QuizPreview({ animated }: { animated: boolean }) {
  const d = animated ? 0.15 : 0;
  const dur = animated ? 0.35 : 0;
  return (
    <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-b from-[#FCF6FE] to-white border border-[#E0DEEE]/60 p-2.5 flex flex-col overflow-hidden">
      <motion.div className="h-2 rounded-sm bg-[#832EC5] mb-1.5"
        initial={animated ? { width: 0 } : false} animate={{ width: "75%" }}
        transition={{ delay: d, duration: dur, ease }} />
      {[
        { label: "Mild", color: "bg-green-100 text-green-700" },
        { label: "Medium", color: "bg-yellow-100 text-yellow-700" },
        { label: "Spicy", color: "bg-red-100 text-red-700" },
      ].map((level, i) => (
        <motion.div key={level.label} className="mb-1"
          initial={animated ? { opacity: 0, y: 6 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: d + 0.2 + i * 0.12, duration: dur }}>
          <span className={`text-[6px] px-1.5 py-[1px] rounded font-medium ${level.color}`}>
            {level.label}
          </span>
          <div className="flex gap-1 mt-0.5 pl-1">
            <div className="h-[3px] rounded-full bg-[#E0DEEE] flex-1" />
            <div className="w-1.5 h-1.5 rounded-full border border-gray-300" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function ActivityPreview({ animated }: { animated: boolean }) {
  const d = animated ? 0.15 : 0;
  const dur = animated ? 0.4 : 0;
  return (
    <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-b from-[#FCF6FE] to-white border border-[#E0DEEE]/60 p-2.5 flex flex-col overflow-hidden relative">
      <motion.div className="h-2 rounded-sm bg-[#832EC5] mb-2"
        initial={animated ? { width: 0 } : false} animate={{ width: "80%" }}
        transition={{ delay: d, duration: dur, ease }} />
      {[{ r: "-3deg", l: "4%", t: "4%" }, { r: "2deg", l: "38%", t: "8%" }].map((b, i) => (
        <motion.div key={i}
          className="absolute w-[44%] h-[38%] rounded-lg border border-[#AB5DDC]/60 bg-[#F4F3FB] p-1.5"
          style={{ transform: `rotate(${b.r})`, left: b.l, bottom: b.t }}
          initial={animated ? { opacity: 0, scale: 0.7, y: 10 } : false}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: d + 0.2 + i * 0.18, duration: dur, ease }}>
          <div className="h-[3px] w-full rounded-full bg-[#E0DEEE] mb-1" />
          <div className="h-[3px] w-3/4 rounded-full bg-[#E0DEEE]" />
        </motion.div>
      ))}
    </div>
  );
}

function RubricPreview({ animated }: { animated: boolean }) {
  const d = animated ? 0.15 : 0;
  const dur = animated ? 0.3 : 0;
  return (
    <div className="w-full aspect-[4/3] rounded-xl bg-gradient-to-b from-[#FCF6FE] to-white border border-[#E0DEEE]/60 p-2.5 flex flex-col overflow-hidden">
      <motion.div className="h-2 rounded-sm bg-[#832EC5] mb-2"
        initial={animated ? { width: 0 } : false} animate={{ width: "50%" }}
        transition={{ delay: d, duration: dur, ease }} />
      <div className="flex-1 grid grid-cols-3 grid-rows-3 gap-px rounded-lg overflow-hidden border border-[#E0DEEE]">
        {Array.from({ length: 9 }).map((_, i) => {
          const targetOpacity = i < 3 ? 1 - i * 0.15 : 1;
          return (
            <motion.div key={i}
              className={i < 3 ? "bg-[#832EC5]" : "bg-[#F4F3FB] p-1"}
              initial={animated ? { opacity: 0 } : false}
              animate={{ opacity: targetOpacity }}
              transition={{ delay: d + 0.15 + i * 0.05, duration: dur * 0.8 }}>
              {i >= 3 && <div className="h-[3px] rounded-full bg-[#E0DEEE]" style={{ width: `${50 + (i * 7) % 40}%` }} />}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Resource card data                                                 */
/* ------------------------------------------------------------------ */
const resources = [
  { label: "Lesson Slideshow", Preview: SlideshowPreview, description: "Complete slide decks, ready to present" },
  { label: "Worksheet", Preview: WorksheetPreview, description: "Print-ready & differentiated" },
  { label: "Unit Plan", Preview: UnitPlanPreview, description: "Structured, sequenced & aligned" },
  { label: "Quiz", Preview: QuizPreview, description: "Auto-levelled assessments" },
  { label: "Activity", Preview: ActivityPreview, description: "Escape rooms, games & more" },
  { label: "Rubric", Preview: RubricPreview, description: "Detailed marking criteria" },
];

/* ------------------------------------------------------------------ */
/*  Animation variants                                                 */
/* ------------------------------------------------------------------ */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.25 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease },
  },
};

/* ------------------------------------------------------------------ */
/*  Modal: simple sign-up gate                                         */
/* ------------------------------------------------------------------ */
function ModalContent({
  selectedResource,
  onClose,
}: {
  selectedResource: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 40 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="bg-white rounded-t-3xl sm:rounded-2xl p-6 sm:p-8 max-w-md w-full mx-0 sm:mx-4 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl sm:text-2xl font-bold text-[#1A1A2E] mb-2">
          Create your {selectedResource}
        </h2>
        <p className="text-[#5A5A70] mb-6 text-sm sm:text-base">
          Sign up free and we&apos;ll generate a curriculum-aligned {selectedResource.toLowerCase()} in under 60 seconds.
        </p>
        <button
          type="button"
          className="w-full bg-[#832EC5] text-white rounded-full px-6 py-4 font-bold text-base sm:text-lg hover:brightness-110 hover:shadow-lg hover:shadow-[#832EC5]/25 transition-all duration-300"
        >
          Get started free
        </button>
        <div className="mt-4">
          <button
            type="button"
            onClick={onClose}
            className="text-sm text-gray-400 hover:text-gray-600 transition-colors underline"
          >
            Maybe later
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Hero                                                          */
/* ------------------------------------------------------------------ */
export default function HeroD() {
  const [showModal, setShowModal] = useState(false);
  const [selectedResource, setSelectedResource] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const [cycleKey, setCycleKey] = useState(0);

  // After initial entrance (1.5s), start cycling through cards
  useEffect(() => {
    const startDelay = setTimeout(() => {
      setActiveIndex(0);
      setCycleKey(1);
    }, 2000);
    return () => clearTimeout(startDelay);
  }, []);

  useEffect(() => {
    if (activeIndex < 0) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % resources.length);
      setCycleKey((k) => k + 1);
    }, 3000);
    return () => clearInterval(timer);
  }, [activeIndex >= 0]);

  const handleClick = (label: string) => {
    setSelectedResource(label);
    setShowModal(true);
  };

  return (
    <section className="relative min-h-screen bg-mesh overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-28 md:pt-32 pb-16 md:pb-20">

        {/* ── Copy block ── */}
        <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.5rem] font-bold leading-[1.2] tracking-tight gradient-text pb-1"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
          >
            The AI teaching platform.
          </motion.h1>

          <motion.p
            className="mt-2 text-lg sm:text-xl font-bold text-[#1A1A2E]"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
          >
            Built for teachers. Not adapted from ChatGPT.
          </motion.p>
        </div>

        {/* ── Resource cards grid ── */}
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute -inset-12 bg-[#832EC5]/[0.04] rounded-[2rem] blur-2xl pointer-events-none" />

          <motion.div
            className="relative grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {resources.map(({ label, Preview, description }, i) => {
              const isActive = activeIndex === i;
              return (
                <motion.button
                  key={label}
                  variants={cardVariants}
                  onClick={() => handleClick(label)}
                  animate={isActive ? {
                    y: -8,
                    boxShadow: "0 24px 48px rgba(131, 46, 197, 0.18)",
                    borderColor: "rgba(131, 46, 197, 0.5)",
                    transition: { duration: 0.35, ease: "easeOut" },
                  } : {
                    y: 0,
                    boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
                    borderColor: "rgba(224, 222, 238, 1)",
                    transition: { duration: 0.4, ease: "easeOut" },
                  }}
                  whileHover={{
                    y: -8,
                    boxShadow: "0 24px 48px rgba(131, 46, 197, 0.14)",
                  }}
                  whileTap={{ scale: 0.97 }}
                  className="group flex flex-col items-center text-center p-3.5 sm:p-5 rounded-2xl bg-white/90 backdrop-blur-sm border border-[#E0DEEE] shadow-sm cursor-pointer transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-[#832EC5] focus-visible:ring-offset-2"
                >
                  {/* Preview — re-mounts with fresh animation when this card becomes active */}
                  <div className="w-full mb-3 sm:mb-4">
                    <Preview key={isActive ? cycleKey : "static"} animated={isActive} />
                  </div>

                  <span className={`text-sm sm:text-base font-bold leading-tight transition-colors duration-300 ${isActive ? "text-[#832EC5]" : "text-[#1A1A2E] group-hover:text-[#832EC5]"}`}>
                    {label}
                  </span>
                  <span className="text-[11px] sm:text-xs text-[#5A5A70] mt-1 leading-snug">
                    {description}
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* ── Social proof ── */}
        <motion.div
          className="mt-10 flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
        >
          <div className="flex items-center">
            <div className="flex -space-x-2">
              {["#832EC5", "#AB5DDC", "#38085E", "#6B21A8", "#9333EA"].map((bg, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-[9px] font-bold text-white"
                  style={{ background: bg, zIndex: 5 - i }}
                >
                  {["JM", "SK", "AL", "RT", "NB"][i]}
                </div>
              ))}
            </div>
            <div className="ml-3 flex flex-col items-start">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} width="12" height="12" viewBox="0 0 12 12" fill="#FBBF24">
                    <path d="M6 1l1.5 3.1L11 4.5 8.5 7l.6 3.5L6 8.8 2.9 10.5l.6-3.5L1 4.5l3.5-.4L6 1z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs text-[#5A5A70]">
                Loved by <span className="font-semibold text-[#1A1A2E]">25,000+</span> teachers worldwide
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Config + Preview modal ── */}
      <AnimatePresence>
        {showModal && (
          <ModalContent
            selectedResource={selectedResource}
            onClose={() => setShowModal(false)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
