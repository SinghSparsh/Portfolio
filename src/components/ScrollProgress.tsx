"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

const SECTIONS = [
  { id: "hero", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 80, damping: 30 });
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActive(SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top gradient progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left"
        style={{
          scaleX,
          background: "linear-gradient(90deg, #dc2626, #ef4444, #b91c1c)",
        }}
      />
      {/* Glow under progress bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[8px] z-[59] origin-left blur-sm opacity-50"
        style={{
          scaleX,
          background: "linear-gradient(90deg, #dc2626, #ef4444, #b91c1c)",
        }}
      />

      {/* Side dots navigation */}
      <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-end gap-5">
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="group flex items-center gap-3"
          >
            <span
              className={`text-[10px] tracking-wider uppercase transition-all duration-300 ${
                active === s.id
                  ? "text-primary opacity-100 translate-x-0"
                  : "text-muted-foreground opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
              }`}
            >
              {s.label}
            </span>
            <span className="relative flex items-center justify-center">
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active === s.id
                    ? "w-3 h-3 bg-primary shadow-[0_0_12px_rgba(220,38,38,0.6)]"
                    : "w-1.5 h-1.5 bg-muted-foreground/40 group-hover:bg-muted-foreground"
                }`}
              />
              {active === s.id && (
                <motion.span
                  className="absolute w-6 h-6 rounded-full border border-primary/30"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
              )}
            </span>
          </a>
        ))}
      </div>

    </>
  );
}
