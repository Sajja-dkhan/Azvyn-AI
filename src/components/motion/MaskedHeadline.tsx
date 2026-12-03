"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface HeadlineSegment {
  text: string;
  highlight?: boolean;
}

interface MaskedHeadlineProps {
  lines: HeadlineSegment[][];
  className?: string;
  as?: "h1" | "h2";
}

export function MaskedHeadline({
  lines,
  className,
  as = "h1",
}: MaskedHeadlineProps) {
  const prefersReduced = useReducedMotion();
  const Tag = as;

  return (
    <Tag className={cn(className)}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className="block"
            initial={prefersReduced ? { opacity: 0 } : { y: "105%", opacity: 0 }}
            animate={prefersReduced ? { opacity: 1 } : { y: "0%", opacity: 1 }}
            transition={{
              duration: prefersReduced ? 0.25 : 0.65,
              delay: prefersReduced ? 0 : lineIndex * 0.09,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line.map((seg, segIndex) =>
              seg.highlight ? (
                <span key={segIndex} className="text-gradient-orange">
                  {seg.text}
                </span>
              ) : (
                <React.Fragment key={segIndex}>{seg.text}</React.Fragment>
              )
            )}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
