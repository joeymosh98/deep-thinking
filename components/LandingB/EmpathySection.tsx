"use client";

import { motion } from "framer-motion";
import SectionWrapper from "../shared/SectionWrapper";

export default function EmpathySection() {
  return (
    <SectionWrapper className="bg-[#FCF6FE]" id="empathy">
      <motion.h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A2E] text-center max-w-5xl mx-auto leading-tight mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        You became a teacher to teach.
        <br />
        Not to spend Sunday making worksheets.
      </motion.h2>

      <div className="space-y-8">
        <motion.p
          className="max-w-[680px] mx-auto text-center text-[#832EC5] text-xl font-medium leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            ease: [0.25, 0.1, 0.25, 1],
            delay: 0.3,
          }}
        >
          So we built something that actually works.
        </motion.p>
      </div>
    </SectionWrapper>
  );
}
