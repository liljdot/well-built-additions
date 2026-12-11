"use client";

import type { FC, ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "cn";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

export default function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  return (
    <motion.div
      // Tailwind's ! modifier beats framer's inline styles when the OS asks for reduced motion
      className={`motion-reduce:!opacity-100 motion-reduce:!transform-none ${className}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 2, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
const RevealImage: FC<RevealProps> = ({ children, delay = 0, className = "" }) => {

  return (
    <motion.div
      className={cn("absolute inset-0 motion-reduce:!opacity-100 motion-reduce:!transform-none", className)}
      initial={{ opacity: 0, scale: 1.15 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export { RevealImage }
