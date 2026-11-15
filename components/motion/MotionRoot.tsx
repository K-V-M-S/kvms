"use client";

import { MotionConfig } from "motion/react";
import { ScrollProgressProvider } from "@animate-ui/react/primitives/scroll-progress";
import type { ReactNode } from "react";
import { ease, duration } from "@/lib/motion";

/** One place that sets the house defaults and honours the OS motion setting.
 *  `reducedMotion="user"` makes every Motion animation in the tree snap to its
 *  end state for people who ask for less movement. */
export function MotionRoot({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: duration.base, ease: ease.out }}
    >
      <ScrollProgressProvider global transition={{ stiffness: 180, damping: 36 }}>
        {children}
      </ScrollProgressProvider>
    </MotionConfig>
  );
}
