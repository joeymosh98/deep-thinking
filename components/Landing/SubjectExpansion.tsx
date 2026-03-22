"use client";

import { motion } from "framer-motion";

const subjects = [
  "Mathematics",
  "Science",
  "English Language Arts",
  "History & Social Studies",
  "World Languages",
  "Physical Education",
  "Art & Design",
  "Music",
  "Technology",
  "Health",
  "Geography",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const pillVariants = {
  hidden: { opacity: 0.3, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.4,
      delay: i * 0.08,
      ease: "easeOut" as const,
    },
  }),
};

export default function SubjectExpansion() {
  return (
    <section className="bg-[#38085E] py-24 px-6">
      <h2 className="text-3xl md:text-4xl font-bold text-white text-center">
        Now available for every subject.
      </h2>
      <p className="text-lg text-[#AB5DDC] text-center mt-3 mb-12">
        Maths was just the beginning.
      </p>

      <motion.div
        className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        {subjects.map((subject, i) => (
          <motion.span
            key={subject}
            className="px-5 py-2.5 rounded-full text-base font-medium border border-white text-white bg-white/10 transition-all duration-500"
            variants={pillVariants}
            custom={i}
          >
            {subject}
          </motion.span>
        ))}

        <motion.span
          className="px-5 py-2.5 rounded-full text-base font-medium border border-[#832EC5] text-[#832EC5] bg-[#832EC5]/10"
          variants={pillVariants}
          custom={subjects.length}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          + More launching monthly
        </motion.span>
      </motion.div>
    </section>
  );
}
