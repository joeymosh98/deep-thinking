"use client";

import { motion } from "framer-motion";

const miniDocRotations = ["-3deg", "1deg", "-2deg", "3deg", "-1deg", "2deg"];
const floatDurations = [3, 3.5, 2.8, 4, 3.2, 3.7];

const MiniDocument = ({
  rotation,
  index,
  isFirst,
}: {
  rotation: string;
  index: number;
  isFirst: boolean;
}) => {
  // Stagger from center outward: center indices animate first
  const center = (miniDocRotations.length - 1) / 2;
  const distFromCenter = Math.abs(index - center);
  const entranceDelay = distFromCenter * 0.12;

  return (
    <motion.div
      className={`w-10 h-14 rounded-lg bg-white/10 border border-white/20 shadow-md flex-shrink-0 overflow-hidden ${
        !isFirst ? "-ml-2" : ""
      }`}
      style={{ transform: `rotate(${rotation})` }}
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: entranceDelay,
        ease: "easeOut",
      }}
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{
          duration: floatDurations[index],
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="h-2 bg-[#832EC5]/60 rounded-t" />
        <div className="p-1 space-y-1">
          <div className="h-0.5 bg-white/20 rounded w-full" />
          <div className="h-0.5 bg-white/20 rounded w-[80%]" />
          <div className="h-0.5 bg-white/20 rounded w-[90%]" />
          <div className="h-0.5 bg-white/20 rounded w-[70%]" />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default function FinalCTA() {
  return (
    <section className="bg-[#38085E] py-24 px-6 text-center relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-[#832EC5]/20 blur-3xl" />
      </div>

      <div className="relative z-10">
        <motion.h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold max-w-4xl mx-auto leading-tight"
          style={{
            background:
              "linear-gradient(90deg, #fff, #FFC700, #B900FF, #832EC5, #fff)",
            backgroundSize: "200% auto",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            color: "transparent",
            animation: "gradient-shimmer 8s linear infinite",
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          What would you teach if creating resources was effortless?
        </motion.h2>

        <motion.p
          className="text-lg text-[#AB5DDC] mt-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          That question isn&apos;t hypothetical anymore.
        </motion.p>

        <motion.p
          className="text-white/60 text-sm mt-2"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
        >
          Join 1,000+ teachers who&apos;ve already found out.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        >
          <button className="group relative mt-8 px-8 py-4 rounded-full bg-white text-[#38085E] font-bold text-lg hover:shadow-lg hover:shadow-white/20 hover:scale-105 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300 overflow-hidden">
            <span className="relative z-10">Start creating for free</span>
            <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[linear-gradient(120deg,transparent_25%,rgba(131,46,197,0.12)_50%,transparent_75%)] bg-[length:200%_100%] animate-[shimmer_1.5s_ease-in-out_infinite]" />
          </button>
        </motion.div>

        <motion.div
          className="mt-12 flex justify-center items-center group"
          whileHover="hovered"
        >
          {miniDocRotations.map((rotation, i) => (
            <motion.div
              key={i}
              variants={{
                hovered: {
                  marginLeft: i === 0 ? 0 : 4,
                  transition: { duration: 0.3, ease: "easeOut" },
                },
              }}
            >
              <MiniDocument rotation={rotation} index={i} isFirst={i === 0} />
            </motion.div>
          ))}
        </motion.div>
      </div>

    </section>
  );
}
