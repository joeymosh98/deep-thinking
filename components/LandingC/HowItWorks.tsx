"use client";

import { motion, Variants } from "framer-motion";
import SectionWrapper from "../shared/SectionWrapper";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const lineWidths = ["60%", "80%", "45%", "90%", "70%", "55%"];

function ChatBubbleIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="6" y="8" width="36" height="26" rx="6" stroke="currentColor" strokeWidth="2.5" />
      <path d="M16 38L12 34H6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="14" y1="18" x2="26" y2="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="14" y1="24" x2="34" y2="24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M24 4L28 18L42 22L28 26L24 40L20 26L6 22L20 18L24 4Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M38 6L39.5 10L44 11.5L39.5 13L38 17L36.5 13L32 11.5L36.5 10L38 6Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M30.5 8.5L39.5 17.5L17 40H8V31L30.5 8.5Z"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <line x1="26" y1="13" x2="35" y2="22" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

function BuildingLines() {
  return (
    <div className="mt-4 space-y-2">
      {lineWidths.map((width, i) => (
        <motion.div
          key={i}
          className="h-2.5 rounded-full bg-[#F3D5FC]"
          initial={{ width: 0 }}
          whileInView={{ width }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            ease: [0.25, 0.1, 0.25, 1],
            delay: 0.3 + i * 0.12,
          }}
        />
      ))}
    </div>
  );
}

export default function HowItWorks() {
  return (
    <SectionWrapper className="bg-[#F4F3FB]" id="how-it-works">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-[#1A1A2E] text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        From idea to resource in 3 steps.
      </motion.h2>

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {/* Card 1 — Describe it */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
          className="bg-white rounded-2xl p-8 border border-[#E0DEEE] shadow-sm transition-shadow"
        >
          <div className="text-[#832EC5]">
            <ChatBubbleIcon />
          </div>
          <h3 className="text-xl font-bold text-[#1A1A2E] mt-4">Describe it</h3>
          <p className="text-[#5A5A70] mt-2">
            If you can describe it to a colleague, you can describe it to us.
            Topic, year level, resource type — be as specific or open as you like.
          </p>
          <div className="bg-[#F4F3FB] rounded-lg p-3 mt-4">
            <p className="font-mono text-sm text-[#5A5A70]">
              Year 8 Science quiz on photosynthesis, 15 questions, three
              difficulty levels
            </p>
          </div>
        </motion.div>

        {/* Card 2 — Create it */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
          className="bg-white rounded-2xl p-8 border border-[#E0DEEE] shadow-sm transition-shadow"
        >
          <div className="text-[#832EC5]">
            <SparkleIcon />
          </div>
          <h3 className="text-xl font-bold text-[#1A1A2E] mt-4">Create it</h3>
          <p className="text-[#5A5A70] mt-2">
            In about 60 seconds: fully formatted, curriculum-aligned, and
            differentiated. Ready to print or present.
          </p>
          <BuildingLines />
        </motion.div>

        {/* Card 3 — Make it yours */}
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
          className="bg-white rounded-2xl p-8 border border-[#E0DEEE] shadow-sm transition-shadow"
        >
          <div className="text-[#832EC5]">
            <PencilIcon />
          </div>
          <h3 className="text-xl font-bold text-[#1A1A2E] mt-4">
            Make it yours
          </h3>
          <p className="text-[#5A5A70] mt-2">
            Still your resource — just faster. Edit with AI, adjust difficulty,
            tweak the tone. Or just print. It&apos;s ready.
          </p>
        </motion.div>
      </motion.div>
    </SectionWrapper>
  );
}
