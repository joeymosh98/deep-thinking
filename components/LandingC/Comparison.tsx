"use client";

import { motion } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Generic AI – deliberately ugly ChatGPT-style mock                 */
/* ------------------------------------------------------------------ */
const GenericAIMock = () => (
  <div className="rounded-lg overflow-hidden border border-gray-200 opacity-70">
    <div className="bg-gray-800 h-8 rounded-t-lg flex items-center px-3 gap-1.5">
      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
    </div>
    <div className="bg-gray-50 p-2.5 space-y-[3px]">
      {/* Raw code-fence indicator */}
      <p className="text-[7px] text-gray-400 font-mono leading-none mb-0.5">
        {"```"}
      </p>
      {/* Dense, uniform, crammed lines – no headers, no structure */}
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-full" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-[96%]" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-full" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-[93%]" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-full" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-[97%]" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-full" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-[91%]" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-full" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-[88%]" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-full" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-[94%]" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-full" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-[90%]" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-full" />
      <div className="h-1.5 bg-gray-200/80 rounded-sm w-[85%]" />
      <p className="text-[7px] text-gray-400 font-mono leading-none mt-0.5">
        {"```"}
      </p>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Resource Bank – mediocre, dated, one-size-fits-all                */
/* ------------------------------------------------------------------ */
const ResourceBankMock = () => (
  <div className="rounded-lg overflow-hidden border border-gray-200 opacity-75 relative">
    {/* Clip-art-ish dated gradient header */}
    <div className="h-10 rounded-t bg-gradient-to-r from-pink-300 via-pink-200 to-teal-200 flex items-center px-3 justify-between">
      <div className="h-3 bg-white/50 rounded w-20" />
      <span className="text-[8px] font-bold text-pink-600 bg-white/60 px-1.5 py-0.5 rounded">
        $3.50
      </span>
    </div>
    <div className="bg-white p-3 space-y-2">
      {/* Uniform, one-size-fits-all content */}
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-[60%]" />
      <div className="mt-1 h-px bg-gray-100" />
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-[45%]" />
      <p className="text-[8px] text-gray-400 mt-1.5 text-center">
        ⭐ Downloaded 2,341 times
      </p>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Tutero AI – convincing mini-document mockup                   */
/* ------------------------------------------------------------------ */
const QuestionLine = ({ num }: { num: number }) => (
  <div className="flex items-center gap-1 py-[1px]">
    <span className="text-[6px] text-gray-500 font-medium w-2.5 shrink-0">
      {num}.
    </span>
    <div className="h-[3px] bg-gray-200 rounded-sm flex-1" />
    {/* Radio-button answer indicators */}
    <div className="flex gap-[2px] shrink-0">
      <div className="w-1.5 h-1.5 rounded-full border border-gray-300" />
      <div className="w-1.5 h-1.5 rounded-full border border-gray-300" />
      <div className="w-1.5 h-1.5 rounded-full border border-gray-300" />
    </div>
  </div>
);

const TuteroAIMock = () => (
  <div className="rounded-lg overflow-hidden shadow-md shadow-gray-300/50">
    {/* Purple header bar */}
    <div className="bg-[#832EC5] h-9 flex items-center px-2.5 gap-2">
      {/* School logo placeholder */}
      <div className="w-5 h-5 rounded-full bg-white/90 flex items-center justify-center shrink-0">
        <span className="text-[6px] font-bold text-[#832EC5] leading-none">
          TS
        </span>
      </div>
      <span className="text-white text-[8px] font-semibold tracking-wide">
        Year 8 Science Quiz
      </span>
    </div>

    {/* Document body */}
    <div className="bg-white p-2.5 space-y-2">
      {/* Name / Date line */}
      <div className="flex gap-3 text-[6px] text-gray-400 pb-1 border-b border-gray-100">
        <span>
          Name: <span className="inline-block w-12 border-b border-gray-300" />
        </span>
        <span>
          Date: <span className="inline-block w-10 border-b border-gray-300" />
        </span>
      </div>

      {/* Mild section */}
      <div>
        <span className="bg-green-100 text-green-700 text-[7px] px-1.5 py-[1px] rounded inline-block mb-1 font-medium">
          Mild
        </span>
        <div className="space-y-[2px]">
          <QuestionLine num={1} />
          <QuestionLine num={2} />
          <QuestionLine num={3} />
        </div>
      </div>

      {/* Medium section */}
      <div>
        <span className="bg-yellow-100 text-yellow-700 text-[7px] px-1.5 py-[1px] rounded inline-block mb-1 font-medium">
          Medium
        </span>
        <div className="space-y-[2px]">
          <QuestionLine num={4} />
          <QuestionLine num={5} />
          <QuestionLine num={6} />
        </div>
      </div>

      {/* Spicy section */}
      <div>
        <span className="bg-red-100 text-red-700 text-[7px] px-1.5 py-[1px] rounded inline-block mb-1 font-medium">
          Spicy 🌶
        </span>
        <div className="space-y-[2px]">
          <QuestionLine num={7} />
          <QuestionLine num={8} />
          <QuestionLine num={9} />
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-1.5 border-t border-gray-100">
        <span className="bg-[#F3D5FC] text-[#832EC5] text-[7px] px-1.5 py-[1px] rounded font-medium">
          Australian Curriculum
        </span>
        <span className="text-[6px] text-gray-300">Page 1 of 2</span>
      </div>
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  Animation variants                                                */
/* ------------------------------------------------------------------ */
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.2, ease: "easeOut" as const },
  }),
};

const tuteroVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, delay: 0.6, ease: "easeOut" as const },
  },
};

/* Glow-pulse keyframes applied via a wrapper div */
const glowVariants = {
  hidden: { boxShadow: "0 0 0 0 rgba(131,46,197,0)" },
  visible: {
    boxShadow: [
      "0 0 0 0 rgba(131,46,197,0)",
      "0 0 24px 4px rgba(131,46,197,0.35)",
      "0 0 0 0 rgba(131,46,197,0)",
    ],
    transition: {
      duration: 1.4,
      delay: 0.8,
      ease: "easeInOut" as const,
    },
  },
};

/* ------------------------------------------------------------------ */
/*  Main component                                                    */
/* ------------------------------------------------------------------ */
export default function Comparison() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto bg-white">
      <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] text-center mb-3">
        Built for the way you actually teach.
      </h2>
      <p className="text-[#5A5A70] text-center mb-12 max-w-xl mx-auto">
        You&apos;ve tried the alternatives. Here&apos;s why teachers switch.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {/* Generic AI */}
        <motion.div
          className="rounded-2xl p-6 border border-[#E0DEEE] bg-white"
          variants={cardVariants}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <GenericAIMock />
          <p className="font-bold text-[#1A1A2E] mt-4">Generic AI</p>
          <p className="text-sm text-[#5A5A70] mt-1">
            Raw text. No formatting. No curriculum alignment.
            You&apos;re on your own.
          </p>
        </motion.div>

        {/* Resource Banks */}
        <motion.div
          className="rounded-2xl p-6 border border-[#E0DEEE] bg-white"
          variants={cardVariants}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <ResourceBankMock />
          <p className="font-bold text-[#1A1A2E] mt-4">Resource Banks</p>
          <p className="text-sm text-[#5A5A70] mt-1">
            Someone else&apos;s idea of what your class needs.
          </p>
        </motion.div>

        {/* Tutero AI */}
        <motion.div
          className="rounded-2xl border-2 border-[#832EC5] bg-white relative"
          variants={glowVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            className="p-6"
            variants={tuteroVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <TuteroAIMock />
            <p className="font-bold text-[#1A1A2E] mt-4">Tutero AI</p>
            <p className="text-sm text-[#5A5A70] mt-1">
              Your ideas, your students, your standards.
              We just make it faster.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
