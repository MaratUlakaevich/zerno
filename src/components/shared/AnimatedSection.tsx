"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

type Props = Omit<HTMLMotionProps<"section">, "children"> & {
  children: ReactNode;
  delay?: number;
};

export default function AnimatedSection({
  children,
  delay = 0,
  ...rest
}: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 1, 0.5, 1] }}
      {...rest}
    >
      {children}
    </motion.section>
  );
}
