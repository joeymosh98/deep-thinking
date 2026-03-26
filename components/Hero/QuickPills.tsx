"use client";

import { motion, AnimatePresence } from "framer-motion";

interface QuickPillsProps {
  selectedPills: string[];
  onTogglePill: (pill: string) => void;
}

const rows = [
  {
    label: "Choose a resource type",
    pills: [
      "Worksheet",
      "Lesson Plan",
      "Assessment",
      "Slideshow",
      "Escape Room",
      "Revision Activity",
      "Rubric",
      "Vocabulary Builder",
      "Reading Comprehension",
      "Lab Report",
      "Creative Writing Scaffold",
    ],
  },
  {
    label: "Choose a subject",
    pills: [
      "Maths",
      "Science",
      "English",
      "History",
      "Geography",
      "Languages",
      "Art",
      "Music",
      "PE",
      "Technology",
      "Health",
    ],
  },
  {
    label: "Choose a curriculum",
    pills: [
      "Australian Curriculum",
      "US Common Core",
      "UK National Curriculum",
      "IB",
      "Cambridge",
      "Custom",
    ],
  },
];

const CheckIcon = () => (
  <motion.svg
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    exit={{ scale: 0, opacity: 0 }}
    transition={{ duration: 0.15, ease: "easeOut" }}
    className="w-3.5 h-3.5 mr-1 inline-block"
    viewBox="0 0 16 16"
    fill="currentColor"
  >
    <path d="M13.78 4.22a.75.75 0 010 1.06l-7.25 7.25a.75.75 0 01-1.06 0L2.22 9.28a.75.75 0 011.06-1.06L6 10.94l6.72-6.72a.75.75 0 011.06 0z" />
  </motion.svg>
);

export default function QuickPills({ selectedPills, onTogglePill }: QuickPillsProps) {
  return (
    <div className="w-full flex flex-col gap-4">
      {rows.map((row) => (
        <div key={row.label}>
          <p className="text-sm font-medium text-[#5A5A70] mb-2">{row.label}</p>
          <div className="flex flex-wrap gap-2 overflow-x-auto">
            {row.pills.map((pill) => {
              const isSelected = selectedPills.includes(pill);
              return (
                <motion.button
                  key={pill}
                  type="button"
                  onClick={() => onTogglePill(pill)}
                  whileHover={{ y: -2, backgroundColor: isSelected ? "#FCF6FE" : "#F3D5FC" }}
                  whileTap={{ scale: 0.95 }}
                  animate={
                    isSelected
                      ? { scale: [1, 1.08, 1], transition: { duration: 0.2 } }
                      : { scale: 1 }
                  }
                  className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-colors duration-200 whitespace-nowrap focus-visible:ring-2 focus-visible:ring-[#832EC5] focus-visible:ring-offset-2 outline-none ${
                    isSelected
                      ? "bg-[#FCF6FE] border border-[#832EC5] text-[#832EC5]"
                      : "bg-[#F4F3FB] text-[#1A1A2E] border border-transparent"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {isSelected && <CheckIcon />}
                  </AnimatePresence>
                  {pill}
                </motion.button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="mt-1">
        <a
          href="#"
          className="text-sm text-[#832EC5] hover:underline transition-all duration-200 focus-visible:ring-2 focus-visible:ring-[#832EC5] focus-visible:ring-offset-2 outline-none rounded"
        >
          Or start from a template &rarr;
        </a>
      </div>
    </div>
  );
}
