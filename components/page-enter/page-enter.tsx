import type { ReactNode } from "react";
import { motion } from "motion/react";

/** A sub-page slides in, so moving deeper reads as moving forward. */
export function PageEnter({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0, transitionEnd: { transform: "none" } }}
      transition={{ duration: 0.26, ease: [0.2, 0.8, 0.2, 1] }}
      className="flex flex-col gap-8"
    >
      {children}
    </motion.div>
  );
}
