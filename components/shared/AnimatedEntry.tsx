"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

interface AnimatedEntryProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
}

export default function AnimatedEntry({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: AnimatedEntryProps) {
  const initialOffset = {
    up: { opacity: 0, y: 24 },
    left: { opacity: 0, x: -30 },
    right: { opacity: 0, x: 30 },
  };

  const animateTo = {
    up: { opacity: 1, y: 0 },
    left: { opacity: 1, x: 0 },
    right: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      className={className}
      initial={initialOffset[direction]}
      whileInView={animateTo[direction]}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
