"use client";

import { motion } from "framer-motion";

const ease = [0.25, 0.1, 0.25, 1] as const;

/* ------------------------------------------------------------------ */
/*  Animated resource "assembling" — the output IS the hero            */
/* ------------------------------------------------------------------ */
function AnimatedResource() {
  return (
    <motion.div
      className="w-full max-w-md mx-auto"
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease, delay: 0.4 }}
    >
      <div className="rounded-2xl overflow-hidden shadow-2xl shadow-[#832EC5]/15 border border-[#E0DEEE] bg-white">
        {/* Purple header bar */}
        <motion.div
          className="bg-[#832EC5] px-5 py-3 flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.4 }}
        >
          <div className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center shrink-0">
            <span className="text-[9px] font-bold text-[#832EC5] leading-none">TA</span>
          </div>
          <motion.span
            className="text-white text-sm font-semibold tracking-wide"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 0.4 }}
          >
            Year 8 Science — Photosynthesis Quiz
          </motion.span>
        </motion.div>

        {/* Document body */}
        <div className="p-5 space-y-4">
          {/* Name / Date line */}
          <motion.div
            className="flex gap-4 text-[10px] text-gray-400 pb-2 border-b border-gray-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.3 }}
          >
            <span>Name: <span className="inline-block w-20 border-b border-gray-300" /></span>
            <span>Date: <span className="inline-block w-16 border-b border-gray-300" /></span>
          </motion.div>

          {/* Mild section */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.4, ease }}
          >
            <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded font-medium">
              Mild
            </span>
            <div className="mt-2 space-y-1.5">
              {[1, 2, 3].map((n) => (
                <motion.div
                  key={n}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.1 + n * 0.1, duration: 0.3 }}
                >
                  <span className="text-[9px] text-gray-500 font-medium w-3 shrink-0">{n}.</span>
                  <div className="h-[5px] bg-gray-100 rounded-full flex-1" style={{ width: `${75 + n * 5}%` }} />
                  <div className="flex gap-[3px]">
                    <div className="w-2 h-2 rounded-full border border-gray-300" />
                    <div className="w-2 h-2 rounded-full border border-gray-300" />
                    <div className="w-2 h-2 rounded-full border border-gray-300" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Medium section */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.4, ease }}
          >
            <span className="bg-yellow-100 text-yellow-700 text-[10px] px-2 py-0.5 rounded font-medium">
              Medium
            </span>
            <div className="mt-2 space-y-1.5">
              {[4, 5, 6].map((n) => (
                <motion.div
                  key={n}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.6 + (n - 3) * 0.1, duration: 0.3 }}
                >
                  <span className="text-[9px] text-gray-500 font-medium w-3 shrink-0">{n}.</span>
                  <div className="h-[5px] bg-gray-100 rounded-full flex-1" style={{ width: `${70 + n * 3}%` }} />
                  <div className="flex gap-[3px]">
                    <div className="w-2 h-2 rounded-full border border-gray-300" />
                    <div className="w-2 h-2 rounded-full border border-gray-300" />
                    <div className="w-2 h-2 rounded-full border border-gray-300" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Spicy section */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.1, duration: 0.4, ease }}
          >
            <span className="bg-red-100 text-red-700 text-[10px] px-2 py-0.5 rounded font-medium">
              Spicy
            </span>
            <div className="mt-2 space-y-1.5">
              {[7, 8, 9].map((n) => (
                <motion.div
                  key={n}
                  className="flex items-center gap-2"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 2.1 + (n - 6) * 0.1, duration: 0.3 }}
                >
                  <span className="text-[9px] text-gray-500 font-medium w-3 shrink-0">{n}.</span>
                  <div className="h-[5px] bg-gray-100 rounded-full flex-1" style={{ width: `${65 + n * 3}%` }} />
                  <div className="flex gap-[3px]">
                    <div className="w-2 h-2 rounded-full border border-gray-300" />
                    <div className="w-2 h-2 rounded-full border border-gray-300" />
                    <div className="w-2 h-2 rounded-full border border-gray-300" />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Footer */}
          <motion.div
            className="flex items-center justify-between pt-3 border-t border-gray-100"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6, duration: 0.4 }}
          >
            <span className="bg-[#F3D5FC] text-[#832EC5] text-[9px] px-2 py-0.5 rounded font-medium">
              Australian Curriculum
            </span>
            <span className="text-[9px] text-gray-300">Page 1 of 2</span>
          </motion.div>
        </div>
      </div>

      {/* "Created in 47 seconds" badge */}
      <motion.div
        className="flex justify-center mt-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.9, duration: 0.5, ease }}
      >
        <span className="inline-flex items-center gap-2 text-sm text-[#832EC5] font-medium bg-[#FCF6FE] border border-[#E0DEEE] rounded-full px-4 py-1.5">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#832EC5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="8" cy="8" r="6.5" />
            <polyline points="8 4.5 8 8 10.5 9.5" />
          </svg>
          Created in 47 seconds
        </span>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Hero                                                          */
/* ------------------------------------------------------------------ */
export default function HeroC() {
  return (
    <section className="relative min-h-screen bg-mesh overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-10rem)]">
          {/* Left — Copy */}
          <div className="flex flex-col items-start">
            <motion.p
              className="text-sm font-semibold uppercase tracking-widest text-[#832EC5] mb-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
            >
              The AI teaching platform.
            </motion.p>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-[#1A1A2E] leading-[1.08] tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease, delay: 0.1 }}
            >
              Create anything.
              <br />
              <span className="gradient-text">Teach everything.</span>
            </motion.h1>

            <motion.p
              className="mt-6 text-lg text-[#5A5A70] leading-relaxed max-w-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.2 }}
            >
              Lessons, worksheets, quizzes, activities — curriculum-aligned, differentiated, and ready to use. Describe what you need. Get it in under a minute.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease, delay: 0.35 }}
            >
              <a
                href="#"
                className="inline-flex items-center px-7 py-3.5 rounded-full bg-[#832EC5] text-white font-bold text-base hover:brightness-110 hover:shadow-lg hover:shadow-[#832EC5]/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
              >
                Start creating — it&apos;s free
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center text-sm font-medium text-[#5A5A70] hover:text-[#832EC5] transition-colors duration-200 gap-1"
              >
                See how it works
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="3" y1="8" x2="13" y2="8" />
                  <polyline points="9 4 13 8 9 12" />
                </svg>
              </a>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#5A5A70]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <span className="flex items-center gap-1.5">
                <span className="text-yellow-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                from 1,000+ teachers
              </span>
              <span className="hidden sm:inline opacity-30">|</span>
              <span>US &amp; Australia</span>
              <span className="hidden sm:inline opacity-30">|</span>
              <span>Common Core &amp; ACARA aligned</span>
            </motion.div>
          </div>

          {/* Right — Animated resource output */}
          <div className="flex justify-center lg:justify-end">
            <AnimatedResource />
          </div>
        </div>
      </div>
    </section>
  );
}
