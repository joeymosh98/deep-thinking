"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SocialProofBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const threshold = window.innerHeight;
      setVisible(scrollY > threshold);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -40, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="fixed top-[60px] left-0 right-0 z-40 bg-[#38085E]/95 backdrop-blur-md py-2 px-6"
        >
          {/* Desktop */}
          <div className="hidden md:flex items-center justify-center gap-4 text-white text-sm">
            <span>Joined by 1,000+ teachers across the US &amp; Australia</span>
            <span className="opacity-50">&middot;</span>
            <span className="text-yellow-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
            <span className="opacity-50">&middot;</span>
            <span>93% create their first resource in under 2 minutes</span>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center justify-center gap-3 text-white text-xs">
            <span>1,000+ teachers</span>
            <span className="text-yellow-400">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
