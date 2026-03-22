'use client';

import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
      style={{
        backgroundColor: scrolled ? 'rgba(255,255,255,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid #E0DEEE' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Wordmark */}
        <a href="/" className="flex items-center gap-0 text-xl font-bold select-none">
          <span className="text-[#1A1A2E]">tutero</span>
          <span className="text-[#832EC5]">.studio</span>
        </a>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <a
            href="#"
            className="text-sm font-medium text-[#5A5A70] hover:text-[#832EC5] transition-colors duration-200"
          >
            Log in
          </a>
          <a
            href="#"
            className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#832EC5] text-white text-sm font-medium hover:brightness-110 hover:shadow-lg hover:shadow-[#832EC5]/25 transition-all duration-300"
          >
            Get started free
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
