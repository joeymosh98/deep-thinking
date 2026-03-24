"use client";

import { motion } from "framer-motion";
import SectionWrapper from "../shared/SectionWrapper";

export default function EmpathySection() {
  return (
    <SectionWrapper className="bg-[#FCF6FE]" id="empathy">
      <motion.h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#1A1A2E] text-center max-w-5xl mx-auto leading-tight mb-8"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        You became a teacher to teach.
        <br />
        Not to spend Sunday making worksheets.
      </motion.h2>

      <div className="max-w-2xl mx-auto space-y-6">
        <motion.p
          className="text-center text-[#5A5A70] text-lg leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
        >
          The hours searching for a resource that doesn&apos;t quite exist.
          The late nights reformatting something that&apos;s close but not quite right.
          Your students deserve differentiated materials —
          but there are only so many hours in a day.
        </motion.p>

        <motion.p
          className="text-center text-[#832EC5] text-xl font-medium leading-relaxed"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
        >
          So we built something that actually works.
        </motion.p>
      </div>
    </SectionWrapper>
  );
}
