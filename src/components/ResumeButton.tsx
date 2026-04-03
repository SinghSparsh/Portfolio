"use client";

import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";

export default function ResumeButton() {
  return (
    <motion.a
      href="/resume.pdf"
      download="Sparsh_Singh_Resume.pdf"
      className="fixed top-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-xs font-medium tracking-wide uppercase shadow-lg shadow-primary/20 hover:shadow-primary/40 hover:scale-105 transition-all"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, type: "spring", damping: 20 }}
    >
      <FiDownload size={14} />
      Resume
    </motion.a>
  );
}
