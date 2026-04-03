"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(true);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { damping: 28, stiffness: 180 });
  const springY = useSpring(cursorY, { damping: 28, stiffness: 180 });

  useEffect(() => {
    // Skip entirely on touch/mobile
    if (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768) {
      return;
    }
    setIsMobile(false);

    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const addHover = () => setHovering(true);
    const removeHover = () => setHovering(false);

    window.addEventListener("mousemove", move, { passive: true });

    const observe = () => {
      document.querySelectorAll("a, button, [role='button']").forEach((el) => {
        el.addEventListener("mouseenter", addHover);
        el.addEventListener("mouseleave", removeHover);
      });
    };
    observe();

    // Re-observe on DOM changes (for dynamically added elements)
    const observer = new MutationObserver(observe);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", move);
      observer.disconnect();
    };
  }, [cursorX, cursorY, visible]);

  if (isMobile || !visible) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] mix-blend-screen"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          willChange: "transform",
        }}
      >
        <motion.div
          className="rounded-full"
          animate={{
            width: hovering ? 56 : 30,
            height: hovering ? 56 : 30,
            opacity: hovering ? 0.2 : 0.12,
          }}
          transition={{ type: "spring", damping: 25, stiffness: 250 }}
          style={{
            background: "radial-gradient(circle, rgba(220,38,38,0.5) 0%, transparent 70%)",
          }}
        />
      </motion.div>

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
          willChange: "transform",
        }}
      >
        <motion.div
          className="rounded-full bg-red-500"
          animate={{
            width: hovering ? 5 : 3,
            height: hovering ? 5 : 3,
          }}
          transition={{ type: "spring", damping: 25, stiffness: 250 }}
        />
      </motion.div>
    </>
  );
}
