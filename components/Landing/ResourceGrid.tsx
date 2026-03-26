"use client";

import { motion, Variants } from "framer-motion";
import SectionWrapper from "../shared/SectionWrapper";

/* ------------------------------------------------------------------ */
/*  Resource list with mockup assignments                             */
/* ------------------------------------------------------------------ */

type MockupType =
  | "quiz"
  | "worksheet"
  | "slideshow"
  | "rubric"
  | "creative"
  | "letter";

const resources: { label: string; mockup: MockupType }[] = [
  { label: "Lessons", mockup: "slideshow" },
  { label: "Worksheets", mockup: "worksheet" },
  { label: "Assessments", mockup: "quiz" },
  { label: "Interactive Slideshows", mockup: "slideshow" },
  { label: "Escape Rooms", mockup: "creative" },
  { label: "Rubrics", mockup: "rubric" },
  { label: "Vocabulary Builders", mockup: "worksheet" },
  { label: "Lab Reports", mockup: "worksheet" },
  { label: "Debate Prompts", mockup: "creative" },
  { label: "Creative Writing Scaffolds", mockup: "creative" },
  { label: "IEP Documentation", mockup: "rubric" },
  { label: "Parent Letters", mockup: "letter" },
  { label: "Revision Games", mockup: "creative" },
  { label: "Reading Comprehension", mockup: "quiz" },
];

/* ------------------------------------------------------------------ */
/*  Animation variants                                                */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/*  Shared tiny helpers                                               */
/* ------------------------------------------------------------------ */

const Line = ({
  w = "100%",
  className = "",
}: {
  w?: string;
  className?: string;
}) => (
  <div
    className={`h-[5px] rounded-full bg-[#E0DEEE] ${className}`}
    style={{ width: w }}
  />
);

const PURPLE = "#832EC5";
const LIGHT_PURPLE = "#AB5DDC";
const SUBTLE_BG = "#F4F3FB";

/* ------------------------------------------------------------------ */
/*  1. QuizMockup                                                     */
/*     Numbered questions with radio-button answer options             */
/* ------------------------------------------------------------------ */

function QuizMockup() {
  return (
    <div className="aspect-[3/4] bg-[#FCF6FE] rounded-lg p-3 flex flex-col gap-1.5 overflow-hidden">
      {/* Header bar */}
      <div className="h-3.5 w-3/4 rounded bg-[#832EC5] mb-0.5" />

      {/* Questions */}
      {[1, 2, 3].map((n) => (
        <div key={n} className="flex flex-col gap-1">
          {/* Question line */}
          <div className="flex items-center gap-1">
            <span
              className="text-[7px] font-bold leading-none shrink-0"
              style={{ color: PURPLE }}
            >
              {n}.
            </span>
            <Line w={n === 1 ? "85%" : n === 2 ? "70%" : "78%"} />
          </div>
          {/* Answer options */}
          <div className="flex flex-col gap-[3px] pl-3">
            {["72%", "60%", "50%"].map((w, i) => (
              <div key={i} className="flex items-center gap-1">
                <div
                  className="w-[6px] h-[6px] rounded-full border shrink-0"
                  style={{ borderColor: LIGHT_PURPLE }}
                />
                <Line w={w} className="h-[4px]" />
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Score footer */}
      <div className="mt-auto flex justify-end">
        <div
          className="text-[6px] font-bold px-1.5 py-0.5 rounded"
          style={{ background: SUBTLE_BG, color: PURPLE }}
        >
          Score: __ / 20
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  2. WorksheetMockup                                                */
/*     Name line, question blocks, illustration placeholder           */
/* ------------------------------------------------------------------ */

function WorksheetMockup() {
  return (
    <div className="aspect-[3/4] bg-[#FCF6FE] rounded-lg p-3 flex flex-col gap-1.5 overflow-hidden">
      {/* Header */}
      <div className="h-3.5 w-2/3 rounded bg-[#832EC5]" />

      {/* Name line */}
      <div className="flex items-center gap-1 mt-0.5">
        <span className="text-[6px] font-semibold shrink-0" style={{ color: PURPLE }}>
          Name:
        </span>
        <div className="flex-1 border-b" style={{ borderColor: "#E0DEEE" }} />
      </div>

      {/* Question blocks */}
      <div className="flex flex-col gap-2 mt-1">
        <div className="flex flex-col gap-1">
          <Line w="90%" />
          <Line w="100%" />
          <Line w="65%" />
        </div>
        <div className="flex flex-col gap-1">
          <Line w="80%" />
          <Line w="95%" />
        </div>
      </div>

      {/* Illustration placeholder */}
      <div className="mt-auto flex justify-center">
        <div
          className="w-12 h-10 rounded-md border-2 border-dashed flex items-center justify-center"
          style={{ borderColor: "#E0DEEE" }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            className="opacity-30"
          >
            <line x1="2" y1="2" x2="12" y2="12" stroke="#832EC5" strokeWidth="1.5" />
            <line x1="12" y1="2" x2="2" y2="12" stroke="#832EC5" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  3. SlideshowMockup                                                */
/*     Landscape ratio, title area, bullets, slide counter            */
/* ------------------------------------------------------------------ */

function SlideshowMockup() {
  return (
    <div className="aspect-[3/4] bg-[#FCF6FE] rounded-lg p-2 flex flex-col justify-center overflow-hidden">
      {/* Slide frame — wider than tall */}
      <div
        className="w-full aspect-[16/10] rounded-md flex flex-col p-2.5 relative"
        style={{ background: SUBTLE_BG, border: `1.5px solid #E0DEEE` }}
      >
        {/* Purple accent bar at top */}
        <div
          className="absolute top-0 left-0 right-0 h-[5px] rounded-t-md"
          style={{ background: PURPLE }}
        />

        {/* Title */}
        <div className="h-3 w-3/5 rounded bg-[#832EC5] mt-2 mb-2" />

        {/* Bullet points */}
        <div className="flex flex-col gap-[5px]">
          {["80%", "65%", "72%"].map((w, i) => (
            <div key={i} className="flex items-center gap-1">
              <div
                className="w-[4px] h-[4px] rounded-full shrink-0"
                style={{ background: LIGHT_PURPLE }}
              />
              <Line w={w} className="h-[4px]" />
            </div>
          ))}
        </div>

        {/* Slide counter */}
        <div className="mt-auto flex items-center justify-center gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="rounded-full"
              style={{
                width: i === 0 ? 5 : 4,
                height: i === 0 ? 5 : 4,
                background: i === 0 ? PURPLE : "#E0DEEE",
              }}
            />
          ))}
          <span
            className="text-[5px] ml-1 font-medium"
            style={{ color: LIGHT_PURPLE }}
          >
            1 / 12
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  4. RubricMockup                                                   */
/*     Table grid with colored header row                             */
/* ------------------------------------------------------------------ */

function RubricMockup() {
  const cols = 4;
  const rows = 4;

  return (
    <div className="aspect-[3/4] bg-[#FCF6FE] rounded-lg p-3 flex flex-col gap-1.5 overflow-hidden">
      {/* Title */}
      <div className="h-3 w-1/2 rounded bg-[#832EC5] mb-1" />

      {/* Table */}
      <div
        className="flex-1 rounded-md overflow-hidden border"
        style={{ borderColor: "#E0DEEE" }}
      >
        {/* Header row */}
        <div className="grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
          {Array.from({ length: cols }).map((_, c) => (
            <div
              key={c}
              className="h-4 border-r last:border-r-0"
              style={{
                background: c === 0 ? PURPLE : LIGHT_PURPLE,
                borderColor: "rgba(255,255,255,0.2)",
                opacity: 1 - c * 0.12,
              }}
            />
          ))}
        </div>

        {/* Body rows */}
        {Array.from({ length: rows }).map((_, r) => (
          <div
            key={r}
            className="grid border-t"
            style={{
              gridTemplateColumns: `repeat(${cols}, 1fr)`,
              borderColor: "#E0DEEE",
            }}
          >
            {Array.from({ length: cols }).map((_, c) => (
              <div
                key={c}
                className="h-5 border-r last:border-r-0 p-[3px]"
                style={{
                  borderColor: "#E0DEEE",
                  background: c === 0 ? SUBTLE_BG : "transparent",
                }}
              >
                <div
                  className="h-[3px] rounded-full"
                  style={{
                    width: `${55 + ((r * 3 + c * 7) % 35)}%`,
                    background: "#E0DEEE",
                  }}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  5. CreativeMockup                                                 */
/*     Playful layout with angled blocks, speech bubble, puzzle hint  */
/* ------------------------------------------------------------------ */

function CreativeMockup() {
  return (
    <div className="aspect-[3/4] bg-[#FCF6FE] rounded-lg p-3 flex flex-col overflow-hidden relative">
      {/* Big title block */}
      <div
        className="h-7 w-4/5 rounded-md mb-2"
        style={{ background: PURPLE }}
      />

      {/* Scattered blocks at slight angles */}
      <div className="flex-1 relative">
        {/* Block 1 — tilted card */}
        <div
          className="absolute top-0 left-0 w-10 h-8 rounded-md"
          style={{
            background: SUBTLE_BG,
            border: `1.5px solid ${LIGHT_PURPLE}`,
            transform: "rotate(-3deg)",
          }}
        >
          <div className="p-1.5 flex flex-col gap-[3px]">
            <div className="h-[3px] w-full rounded-full bg-[#E0DEEE]" />
            <div className="h-[3px] w-3/4 rounded-full bg-[#E0DEEE]" />
          </div>
        </div>

        {/* Block 2 — tilted other way */}
        <div
          className="absolute top-1 right-0 w-12 h-7 rounded-md"
          style={{
            background: SUBTLE_BG,
            border: `1.5px solid #E0DEEE`,
            transform: "rotate(2deg)",
          }}
        >
          <div className="p-1.5 flex flex-col gap-[3px]">
            <div className="h-[3px] w-4/5 rounded-full bg-[#E0DEEE]" />
            <div className="h-[3px] w-1/2 rounded-full bg-[#E0DEEE]" />
          </div>
        </div>

        {/* Speech bubble */}
        <div
          className="absolute bottom-3 left-1 w-14 rounded-lg p-1.5 relative"
          style={{
            background: LIGHT_PURPLE,
          }}
        >
          <div className="flex flex-col gap-[3px]">
            <div className="h-[3px] w-full rounded-full bg-white/50" />
            <div className="h-[3px] w-3/5 rounded-full bg-white/50" />
          </div>
          {/* Tail */}
          <div
            className="absolute -bottom-1 left-3 w-0 h-0"
            style={{
              borderLeft: "4px solid transparent",
              borderRight: "4px solid transparent",
              borderTop: `5px solid ${LIGHT_PURPLE}`,
            }}
          />
        </div>

        {/* Puzzle piece hint */}
        <div className="absolute bottom-2 right-1">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M4 8h3a2 2 0 1 1 0-4h0V2h6v2a2 2 0 1 1 0 4h3v6h-2a2 2 0 1 0 0 4v2H8v-2a2 2 0 1 0 0-4H4V8z"
              fill={PURPLE}
              opacity={0.2}
              stroke={PURPLE}
              strokeWidth={0.8}
            />
          </svg>
        </div>
      </div>

      {/* Playful accent dots */}
      <div className="flex gap-1 mt-auto">
        {[PURPLE, LIGHT_PURPLE, "#E0DEEE", PURPLE].map((c, i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: c }}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  6. LetterMockup                                                   */
/*     Formal document: date, salutation, paragraphs, signature       */
/* ------------------------------------------------------------------ */

function LetterMockup() {
  return (
    <div className="aspect-[3/4] bg-[#FCF6FE] rounded-lg p-3 flex flex-col overflow-hidden">
      {/* Date — top right */}
      <div className="flex justify-end mb-3">
        <div className="h-[4px] w-10 rounded-full bg-[#E0DEEE]" />
      </div>

      {/* Salutation */}
      <div className="flex items-center gap-0.5 mb-2">
        <span className="text-[6px] font-medium shrink-0" style={{ color: PURPLE }}>
          Dear Parent/Guardian,
        </span>
      </div>

      {/* Paragraph 1 */}
      <div className="flex flex-col gap-1 mb-2">
        <Line w="100%" />
        <Line w="95%" />
        <Line w="88%" />
        <Line w="70%" />
      </div>

      {/* Paragraph 2 */}
      <div className="flex flex-col gap-1 mb-2">
        <Line w="100%" />
        <Line w="92%" />
        <Line w="60%" />
      </div>

      {/* Signature block */}
      <div className="mt-auto flex flex-col gap-1">
        <span className="text-[5px] font-medium" style={{ color: PURPLE }}>
          Sincerely,
        </span>
        {/* Signature scribble */}
        <svg width="36" height="10" viewBox="0 0 36 10" fill="none">
          <path
            d="M2 7c3-4 6-2 9-5s5 3 8 1 6-2 9 0 5 2 6-1"
            stroke={PURPLE}
            strokeWidth="1"
            strokeLinecap="round"
            opacity={0.4}
          />
        </svg>
        <Line w="40%" className="h-[3px]" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Mockup router                                                     */
/* ------------------------------------------------------------------ */

const mockupComponents: Record<MockupType, React.FC> = {
  quiz: QuizMockup,
  worksheet: WorksheetMockup,
  slideshow: SlideshowMockup,
  rubric: RubricMockup,
  creative: CreativeMockup,
  letter: LetterMockup,
};

/* ------------------------------------------------------------------ */
/*  Main component                                                    */
/* ------------------------------------------------------------------ */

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
        {resources.map(({ label, mockup }) => {
          const Mockup = mockupComponents[mockup];
          return (
            <motion.div
              key={label}
              variants={cardVariants}
              whileHover={{
                y: -4,
                boxShadow: "0 16px 32px rgba(0,0,0,0.1)",
                borderColor: "#AB5DDC",
              }}
              className="bg-white rounded-xl p-6 border border-[#E0DEEE] shadow-sm cursor-pointer transition-colors"
            >
              <Mockup />
              <p className="text-sm font-medium text-[#1A1A2E] mt-3 text-center">
                {label}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </SectionWrapper>
  );
}
