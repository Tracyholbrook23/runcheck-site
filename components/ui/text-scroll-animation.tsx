"use client";

/*
 * Scroll-assembled text, adapted from reuno-ui's "Text Scroll animation" on 21st.dev.
 * Each letter starts pushed out from the center of its line and tilted back, then
 * slides into place as the scroll progress moves through `range`.
 * Words never break across lines: each word is its own no-wrap group.
 */

import { motion, useTransform, type MotionValue } from "framer-motion";
import type { CSSProperties } from "react";

type CharProps = {
  char: string;
  offset: number;
  progress: MotionValue<number>;
  range: [number, number];
  spread: number;
};

function Char({ char, offset, progress, range, spread }: CharProps) {
  const x = useTransform(progress, range, [offset * spread, 0]);
  const rotateX = useTransform(progress, range, [offset * 50, 0]);
  return (
    <motion.span aria-hidden="true" className="inline-block will-change-transform" style={{ x, rotateX }}>
      {char}
    </motion.span>
  );
}

type ScrollAssembleTextProps = {
  text: string;
  progress: MotionValue<number>;
  /** Scroll progress where the letters start moving and where they land. */
  range: [number, number];
  /** Pixels each letter is pushed out per step from the center. */
  spread?: number;
  as?: "h2" | "p";
  className?: string;
  style?: CSSProperties;
};

export function ScrollAssembleText({ text, progress, range, spread = 50, as = "h2", className, style }: ScrollAssembleTextProps) {
  const Tag = as;
  const words = text.split(" ");
  const total = text.replace(/ /g, "").length;
  const center = (total - 1) / 2;
  const starts = words.map((_, w) => words.slice(0, w).join("").length);
  return (
    <Tag className={className} style={{ perspective: "500px", ...style }} aria-label={text}>
      {words.map((word, w) => (
        <span key={w} className="inline-block whitespace-nowrap">
          {word.split("").map((char, c) => (
            <Char key={c} char={char} offset={starts[w] + c - center} progress={progress} range={range} spread={spread} />
          ))}
          {w < words.length - 1 && <span className="inline-block" style={{ width: "0.28em" }} aria-hidden="true">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
}

export default ScrollAssembleText;
