"use client";

import { motion } from "framer-motion";

const CheckIcon = () => (
  <svg
    className="w-5 h-5 text-[#832EC5] flex-shrink-0 mt-0.5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: "easeOut" as const },
  }),
};

export default function Pricing() {
  return (
    <section className="py-24 px-6 bg-[#FCF6FE]">
      <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] text-center mb-4">
        Free for every teacher. Seriously.
      </h2>
      <p className="text-[#5A5A70] text-center mb-16">
        No credit card. No catch. Start free, upgrade when you&apos;re ready.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-start">
        {/* FREE */}
        <motion.div
          className="border border-[#E0DEEE] rounded-2xl p-8 bg-white relative hover:-translate-y-1 transition-transform duration-300"
          variants={cardVariants}
          custom={0}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className="text-2xl font-bold text-[#1A1A2E]">Free</p>
          <p className="mt-2">
            <span className="text-4xl font-bold text-[#832EC5]">$0</span>
            <span className="text-base text-[#5A5A70]">/mo</span>
          </p>
          <div className="h-px bg-[#E0DEEE] my-6" />
          <ul className="space-y-3">
            {[
              "Create resources for any subject",
              "AI generation & editing",
              "Print, download, share",
              "Everything you need to teach",
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <CheckIcon />
                <span className="text-[#5A5A70] text-sm">{feature}</span>
              </li>
            ))}
          </ul>
          <button className="w-full py-3 rounded-full bg-[#832EC5] text-white font-medium hover:brightness-110 transition-all duration-300 mt-6">
            Start creating — it&apos;s free
          </button>
        </motion.div>

        {/* EDUCATOR */}
        <motion.div
          className="border-2 border-[#832EC5] rounded-2xl p-8 bg-white shadow-lg shadow-[#832EC5]/10 relative md:scale-105 md:z-10 hover:-translate-y-1 transition-transform duration-300"
          variants={cardVariants}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#F3D5FC] text-[#832EC5] text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
            Most Popular
          </span>
          <p className="text-2xl font-bold text-[#1A1A2E]">Educator</p>
          <p className="mt-2">
            <span className="text-4xl font-bold text-[#832EC5]">$8</span>
            <span className="text-base text-[#5A5A70]">/mo</span>
          </p>
          <div className="h-px bg-[#E0DEEE] my-6" />
          <ul className="space-y-3">
            {[
              "Everything in Free, plus:",
              "Diagnostic assessments",
              "Student analytics",
              "Advanced differentiation",
              "Priority generation",
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <CheckIcon />
                <span className="text-[#5A5A70] text-sm">{feature}</span>
              </li>
            ))}
          </ul>
          <button className="w-full py-3 rounded-full border border-[#832EC5] text-[#832EC5] font-medium hover:bg-[#FCF6FE] transition-all duration-300 mt-6">
            Start free trial
          </button>
        </motion.div>

        {/* SCHOOLS */}
        <motion.div
          className="relative hover:-translate-y-1 transition-transform duration-300"
          variants={cardVariants}
          custom={2}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="bg-gradient-to-r from-[#FFC700] via-[#B900FF] to-[#832EC5] p-px rounded-2xl">
            <div className="bg-white rounded-[15px] p-8">
              <p className="text-2xl font-bold text-[#1A1A2E]">
                Schools &amp; Districts
              </p>
              <p className="mt-2">
                <span className="text-4xl font-bold text-[#1A1A2E]">
                  Custom
                </span>
              </p>
              <div className="h-px bg-[#E0DEEE] my-6" />
              <ul className="space-y-3">
                {[
                  "Everything in Educator, plus:",
                  "Centralised management",
                  "Curriculum mapping",
                  "Department analytics",
                  "Dedicated support",
                ].map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <CheckIcon />
                    <span className="text-[#5A5A70] text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-full border border-[#832EC5] text-[#832EC5] font-medium hover:bg-[#FCF6FE] transition-all duration-300 mt-6">
                Talk to us
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
