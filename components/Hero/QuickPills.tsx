"use client";

import { motion } from "framer-motion";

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
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-all duration-200 whitespace-nowrap ${
                    isSelected
                      ? "bg-[#FCF6FE] border border-[#832EC5] text-[#832EC5]"
                      : "bg-[#F4F3FB] text-[#1A1A2E] border border-transparent hover:bg-[#F3D5FC]"
                  }`}
                >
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
          className="text-sm text-[#832EC5] hover:underline transition-all duration-200"
        >
          Or start from a template &rarr;
        </a>
      </div>
    </div>
  );
}
