"use client";

import { motion } from "framer-motion";
import SectionWrapper from "../shared/SectionWrapper";

export default function EmpathySection() {
  return (
    <SectionWrapper className="bg-[#FCF6FE]" id="empathy">
      <motion.h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A2E] text-center max-w-4xl mx-auto leading-tight mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        You became a teacher to teach. Not to spend your Sundays making
        worksheets.
      </motion.h2>

      <div className="space-y-8">
        <motion.p
          className="max-w-[680px] mx-auto text-center text-[#5A5A70] text-lg leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
            delay: 0.15,
          }}
        >
          The hours searching for the right resource that doesn&apos;t quite
          exist. The late nights reformatting something that&apos;s close but not
          right. The guilt of knowing your students deserve differentiated
          materials, but there are only so many hours in a day.
        </motion.p>

        <motion.p
          className="max-w-[680px] mx-auto text-center text-[#5A5A70] text-lg leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
            delay: 0.3,
          }}
        >
          You&apos;ve tried the AI tools. Walls of unformatted text.
          You&apos;ve tried the resource banks. Close but never quite right.
        </motion.p>

        <motion.p
          className="max-w-[680px] mx-auto text-center text-[#1A1A2E] text-xl font-medium leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
            delay: 0.45,
          }}
        >
          You shouldn&apos;t have to choose between quality and your sanity.
        </motion.p>
      </div>
    </SectionWrapper>
  );
}
