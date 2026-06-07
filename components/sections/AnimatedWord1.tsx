"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const words = ["Startups", "Enterprises", "Businesses", "Founders"];

export default function AnimatedWord1() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="relative inline-block" style={{ minWidth: 260 }}>
      <AnimatePresence mode="wait">
        <motion.span
          key={words[index]}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="inline-flex items-center justify-center px-5 py-1.5 rounded-2xl"
          style={{
            background: "rgba(37,99,235,0.07)",
            border: "0.5px solid rgba(37,99,235,0.22)",
            color: "#2563eb",
          }}
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}