"use client";

import { motion, Variants } from "framer-motion";
import SectionWrapper from "../shared/SectionWrapper";

const resourceTypes = [
  "Lessons",
  "Worksheets",
  "Assessments",
  "Interactive Slideshows",
  "Escape Rooms",
  "Rubrics",
  "Vocabulary Builders",
  "Lab Reports",
  "Debate Prompts",
  "Creative Writing Scaffolds",
  "IEP Documentation",
  "Parent Letters",
  "Revision Games",
  "Reading Comprehension",
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, rotate: 2 },
  visible: {
    opacity: 1,
    y: 0,
    rotate: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  },
};

const lineWidths = ["100%", "90%", "75%", "85%", "60%"];

function DocumentMockup() {
  return (
    <div className="aspect-[3/4] bg-[#FCF6FE] rounded-lg p-3 flex flex-col">
      <div className="h-3 w-3/4 rounded bg-[#832EC5] mb-2" />
      {lineWidths.map((width, i) => (
        <div
          key={i}
          className="h-2 rounded bg-[#E0DEEE] mb-1.5"
          style={{ width }}
        />
      ))}
      <div className="h-2 w-1/3 rounded bg-[#AB5DDC] mt-auto" />
    </div>
  );
}

export default function ResourceGrid() {
  return (
    <SectionWrapper className="bg-white" id="resources">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-[#1A1A2E] text-center mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        Every resource you can imagine.
      </motion.h2>

      <motion.div
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
      >
        {resourceTypes.map((type) => (
          <motion.div
            key={type}
            variants={cardVariants}
            whileHover={{
              y: -4,
              boxShadow: "0 16px 32px rgba(0,0,0,0.1)",
              borderColor: "#AB5DDC",
            }}
            className="bg-white rounded-xl p-6 border border-[#E0DEEE] shadow-sm cursor-pointer transition-colors"
          >
            <DocumentMockup />
            <p className="text-sm font-medium text-[#1A1A2E] mt-3 text-center">
              {type}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </SectionWrapper>
  );
}
