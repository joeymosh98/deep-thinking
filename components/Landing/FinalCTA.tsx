"use client";

import { motion } from "framer-motion";

const miniDocRotations = ["-3deg", "1deg", "-2deg", "3deg", "-1deg", "2deg"];

const MiniDocument = ({
  rotation,
  isFirst,
}: {
  rotation: string;
  isFirst: boolean;
}) => (
  <div
    className={`w-10 h-14 rounded-lg bg-white/10 border border-white/20 shadow-md flex-shrink-0 overflow-hidden ${
      !isFirst ? "-ml-2" : ""
    }`}
    style={{ transform: `rotate(${rotation})` }}
  >
    <div className="h-2 bg-[#832EC5]/60 rounded-t" />
    <div className="p-1 space-y-1">
      <div className="h-0.5 bg-white/20 rounded w-full" />
      <div className="h-0.5 bg-white/20 rounded w-[80%]" />
      <div className="h-0.5 bg-white/20 rounded w-[90%]" />
      <div className="h-0.5 bg-white/20 rounded w-[70%]" />
    </div>
  </div>
);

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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
        >
          <button className="mt-8 px-8 py-4 rounded-full bg-white text-[#38085E] font-bold text-lg hover:shadow-lg hover:shadow-white/20 transition-all duration-300">
            Start creating for free
          </button>
        </motion.div>

        <div className="mt-12 flex justify-center items-center">
          {miniDocRotations.map((rotation, i) => (
            <MiniDocument key={i} rotation={rotation} isFirst={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
