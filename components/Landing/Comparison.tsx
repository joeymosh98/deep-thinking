"use client";

import { motion } from "framer-motion";

const GenericAIMock = () => (
  <div className="rounded-lg overflow-hidden border border-gray-200">
    <div className="bg-gray-800 h-8 rounded-t-lg flex items-center px-3 gap-1.5">
      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
    </div>
    <div className="bg-gray-50 p-3 space-y-1.5">
      <div className="h-2 bg-gray-200 rounded w-full" />
      <div className="h-2 bg-gray-200 rounded w-[92%]" />
      <div className="h-2 bg-gray-200 rounded w-[87%]" />
      <div className="h-2 bg-gray-200 rounded w-full" />
      <div className="h-2 bg-gray-200 rounded w-[78%]" />
      <div className="h-2 bg-gray-200 rounded w-[95%]" />
      <div className="h-2 bg-gray-200 rounded w-full" />
      <div className="h-2 bg-gray-200 rounded w-[83%]" />
      <div className="h-2 bg-gray-200 rounded w-[91%]" />
      <div className="h-2 bg-gray-200 rounded w-full" />
      <div className="h-2 bg-gray-200 rounded w-[74%]" />
      <div className="h-2 bg-gray-200 rounded w-[88%]" />
    </div>
  </div>
);

const ResourceBankMock = () => (
  <div className="rounded-lg overflow-hidden border border-gray-200">
    <div className="bg-pink-200 h-10 rounded-t flex items-center px-3">
      <div className="h-3 bg-pink-300 rounded w-24" />
    </div>
    <div className="bg-white p-3 space-y-2.5">
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-[60%]" />
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <div className="h-2.5 bg-gray-200 rounded w-full" />
      <p className="text-[10px] text-gray-400 mt-2 text-center">
        Downloaded 2,341 times
      </p>
    </div>
  </div>
);

const TuteroStudioMock = () => (
  <div className="rounded-lg overflow-hidden border border-[#E0DEEE]">
    <div className="bg-[#832EC5] h-10 rounded-t-lg flex items-center px-3">
      <span className="text-white text-xs font-medium">
        Year 8 Science Quiz
      </span>
    </div>
    <div className="bg-white p-3 space-y-3">
      <div>
        <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded inline-block mb-1.5">
          Mild
        </span>
        <div className="space-y-1.5">
          <div className="h-2 bg-gray-200 rounded w-[90%]" />
          <div className="h-2 bg-gray-200 rounded w-[85%]" />
          <div className="h-2 bg-gray-200 rounded w-[78%]" />
        </div>
      </div>
      <div>
        <span className="bg-yellow-100 text-yellow-700 text-xs px-2 py-0.5 rounded inline-block mb-1.5">
          Medium
        </span>
        <div className="space-y-1.5">
          <div className="h-2 bg-gray-200 rounded w-[88%]" />
          <div className="h-2 bg-gray-200 rounded w-[92%]" />
          <div className="h-2 bg-gray-200 rounded w-[70%]" />
        </div>
      </div>
      <div>
        <span className="bg-red-100 text-red-700 text-xs px-2 py-0.5 rounded inline-block mb-1.5">
          Spicy
        </span>
        <div className="space-y-1.5">
          <div className="h-2 bg-gray-200 rounded w-[82%]" />
          <div className="h-2 bg-gray-200 rounded w-[75%]" />
          <div className="h-2 bg-gray-200 rounded w-[90%]" />
        </div>
      </div>
      <div className="pt-1">
        <span className="bg-[#F3D5FC] text-[#832EC5] text-xs px-2 py-0.5 rounded">
          Australian Curriculum
        </span>
      </div>
    </div>
  </div>
);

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
    transition: { duration: 0.7, delay: 0.5, ease: "easeOut" as const },
  },
};

export default function Comparison() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto bg-white">
      <p className="text-sm font-medium text-[#5A5A70] text-center uppercase tracking-wider mb-4">
        See the difference.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {/* Generic AI */}
        <motion.div
          className="rounded-2xl p-6 border border-[#E0DEEE] bg-white opacity-80"
          variants={cardVariants}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <GenericAIMock />
          <p className="font-bold text-[#1A1A2E] mt-4">Generic AI</p>
          <p className="text-sm text-[#5A5A70] mt-1">
            Raw text. No formatting. No curriculum alignment. You&apos;re on
            your own.
          </p>
        </motion.div>

        {/* Resource Banks */}
        <motion.div
          className="rounded-2xl p-6 border border-[#E0DEEE] bg-white opacity-80"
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

        {/* Tutero Studio */}
        <motion.div
          className="rounded-2xl p-6 border-2 border-[#832EC5] bg-white shadow-lg shadow-[#832EC5]/10 relative"
          variants={tuteroVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="absolute -top-3 -right-3 text-2xl">✨</span>
          <TuteroStudioMock />
          <p className="font-bold text-[#1A1A2E] mt-4">Tutero Studio</p>
          <p className="text-sm text-[#5A5A70] mt-1">
            Exactly what you need. Curriculum-aligned. Differentiated.
            Beautiful.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
