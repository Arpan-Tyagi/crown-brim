"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface StaggeredTextProps {
  text: string;
  className?: string;
  delay?: number;
  wordMode?: boolean;
}

export function StaggeredText({ text, className = "", delay = 0, wordMode = false }: StaggeredTextProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  const elements = wordMode ? text.split(" ") : text.split("");

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {elements.map((el, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", rotate: 2 }}
            animate={isInView ? { y: 0, rotate: 0 } : { y: "110%", rotate: 2 }}
            transition={{
              duration: 0.8,
              ease: [0.77, 0, 0.175, 1], // Custom Emilian ease
              delay: delay + i * (wordMode ? 0.05 : 0.02),
            }}
          >
            {el}
            {wordMode && i !== elements.length - 1 && "\u00A0"}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
