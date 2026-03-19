"use client";

import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (v) =>
      setWidth(Math.round(v * 100))
    );
    return unsubscribe;
  }, [scrollYProgress]);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[100] h-[3px] origin-left"
      style={{
        width: `${width}%`,
        background: "linear-gradient(90deg, #6C63FF, #C084FC)",
      }}
    />
  );
}
