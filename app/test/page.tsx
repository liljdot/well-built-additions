"use client"

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Section = {
  id: string;
  title: string;
  body: string;
};

const sections: Section[] = [
  {
    id: "intro",
    title: "Say less.",
    body: "A page that moves one screen at a time.",
  },
  {
    id: "work",
    title: "Built to be read.",
    body: "Each section fills the viewport and snaps into place as you scroll.",
  },
  {
    id: "details",
    title: "Quiet motion.",
    body: "Text eases in once when it enters view. Nothing else moves.",
  },
  {
    id: "contact",
    title: "Start here.",
    body: "hello@example.com",
  },
];

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
};

function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function SnapSections() {
  return (
    <main className="h-screen snap-y snap-mandatory overflow-y-auto scroll-smooth bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 w-full">
      {sections.map((s) => (
        <section
          key={s.id}
          id={s.id}
          className="flex h-screen snap-start items-center border border-red-500 px-6 sm:px-12"
        >
          <div className="max-w-xl text-right">
            <Reveal>
              <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
                {s.title}
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-4 text-base text-neutral-500 sm:text-lg dark:text-neutral-400">
                {s.body}
              </p>
            </Reveal>
          </div>
        </section>
      ))}
    </main>
  );
}
