"use client";

import { ReactNode } from "react";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
}

export default function SectionWrapper({
  children,
  className = "",
  id,
  dark = false,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={`
        ${dark ? "bg-[#38085E] text-white" : ""}
        ${className}
      `}
    >
      <div className="max-w-7xl mx-auto px-6 py-24">
        {children}
      </div>
    </section>
  );
}
