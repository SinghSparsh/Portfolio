"use client";

import { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useRef } from "react";
import {
  FiUser,
  FiBriefcase,
  FiCode,
  FiCpu,
  FiMail,
  FiFileText,
  FiMenu,
  FiX,
} from "react-icons/fi";

const ITEMS = [
  { icon: FiUser, label: "About", href: "#hero" },
  { icon: FiBriefcase, label: "Experience", href: "#experience" },
  { icon: FiCode, label: "Projects", href: "#projects" },
  { icon: FiCpu, label: "Skills", href: "#skills" },
  { icon: FiMail, label: "Contact", href: "#contact" },
  { icon: FiFileText, label: "Resume", href: "/resume.pdf" },
];

/* Desktop dock item with magnify effect */
function DockItem({
  icon: Icon,
  label,
  href,
  mouseX,
}: {
  icon: typeof FiUser;
  label: string;
  href: string;
  mouseX: ReturnType<typeof useMotionValue<number>>;
}) {
  const ref = useRef<HTMLAnchorElement>(null);

  const distance = useTransform(mouseX, (val: number) => {
    const rect = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - rect.x - rect.width / 2;
  });

  const size = useTransform(distance, [-150, 0, 150], [44, 64, 44]);
  const iconSize = useTransform(distance, [-150, 0, 150], [18, 26, 18]);
  const springSize = useSpring(size, { damping: 20, stiffness: 200 });
  const springIcon = useSpring(iconSize, { damping: 20, stiffness: 200 });

  return (
    <motion.a
      ref={ref}
      href={href}
      target={href.endsWith(".pdf") ? "_blank" : undefined}
      className="relative group flex items-center justify-center rounded-2xl bg-card/80 border border-border/50 backdrop-blur-md hover:border-primary/30 transition-colors"
      style={{ width: springSize, height: springSize }}
    >
      <motion.div style={{ width: springIcon, height: springIcon }}>
        <Icon className="w-full h-full text-muted-foreground group-hover:text-primary transition-colors" />
      </motion.div>
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-card border border-border text-xs text-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        {label}
      </div>
    </motion.a>
  );
}

/* Mobile bottom nav */
function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Floating toggle button */}
      <motion.button
        className="fixed bottom-5 right-5 z-50 md:hidden w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg shadow-primary/20"
        onClick={() => setOpen(!open)}
        whileTap={{ scale: 0.9 }}
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {open ? <FiX size={20} /> : <FiMenu size={20} />}
      </motion.button>

      {/* Expanded nav */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed bottom-20 right-5 z-50 md:hidden flex flex-col gap-2"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
          >
            {ITEMS.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.endsWith(".pdf") ? "_blank" : undefined}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-card/95 border border-border/50 backdrop-blur-xl"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <item.icon size={16} className="text-primary" />
                <span className="text-sm text-foreground">{item.label}</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* Desktop dock */
function DesktopDock() {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-end gap-2 px-3 py-2 rounded-2xl bg-background/60 border border-border/40 backdrop-blur-xl shadow-2xl shadow-black/20"
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, type: "spring", damping: 20 }}
    >
      {ITEMS.map((item) => (
        <DockItem key={item.label} {...item} mouseX={mouseX} />
      ))}
    </motion.div>
  );
}

export default function FloatingDock() {
  return (
    <>
      <DesktopDock />
      <MobileNav />
    </>
  );
}
