"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";

// Re-mounts on every navigation, so each page settles in with a short upward slide (transform only, text never fades).
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ y: 14 }} animate={{ y: 0 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}
