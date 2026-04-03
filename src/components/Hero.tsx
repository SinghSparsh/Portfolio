"use client";

import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";
import { PERSONAL } from "@/lib/data";
import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { SparklesCore } from "@/components/ui/sparkles";
import Globe from "./Globe";

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Spotlight */}
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#dc2626" />

      {/* Dot grid bg */}
      <div className="absolute inset-0 dot-grid opacity-20" />

      {/* Globe */}
      <motion.div
        className="absolute top-1/2 right-[10%] -translate-y-1/2 hidden lg:block"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 0.7, scale: 1 }}
        transition={{ delay: 0.3, duration: 1.5 }}
      >
        <Globe />
      </motion.div>

      <div className="relative max-w-6xl mx-auto px-6 w-full pt-24 z-10">
        {/* Status badge */}
        <motion.div
          className="flex items-center gap-2 mb-6"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <span className="relative flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-card/50 backdrop-blur-sm text-xs text-muted-foreground">
            <span className="relative w-2 h-2 rounded-full bg-emerald-500 status-pulse" />
            Available for opportunities
          </span>
        </motion.div>

        <motion.p
          className="text-primary text-sm font-medium tracking-wider uppercase mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Hey, I&apos;m
        </motion.p>

        <motion.h1
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="gradient-text">{PERSONAL.name}</span>
        </motion.h1>

        {/* Sparkles under name — hidden on mobile for perf */}
        <div className="relative h-6 w-full max-w-md hidden md:block">
          <SparklesCore
            background="transparent"
            minSize={0.4}
            maxSize={1}
            particleDensity={60}
            className="w-full h-full"
            particleColor="#dc2626"
          />
          <div className="absolute inset-0 bg-background [mask-image:radial-gradient(300px_40px_at_top,transparent_20%,white)]" />
        </div>

        <motion.h2
          className="text-lg md:text-xl text-muted-foreground mt-2 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {PERSONAL.title} &middot;{" "}
          <span className="text-accent-light">Building at scale</span>
        </motion.h2>

        <div className="max-w-lg">
          <TextGenerateEffect
            words={PERSONAL.bio}
            className="mt-4 !text-sm md:!text-base !font-normal !leading-relaxed !text-foreground"
            duration={0.3}
          />
        </div>

        {/* CTA buttons */}
        <motion.div
          className="flex flex-wrap gap-3 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <a
            href={PERSONAL.github}
            target="_blank"
            rel="noopener noreferrer"
            className="animated-underline flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-white font-medium hover:shadow-[0_0_30px_rgba(220,38,38,0.3)] transition-shadow"
          >
            <FiGithub size={18} />
            GitHub
          </a>
          <a
            href={PERSONAL.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-xl border border-primary/40 text-white hover:border-primary hover:bg-primary/10 transition-all"
          >
            <FiLinkedin size={18} />
            LinkedIn
          </a>
          <a
            href={`mailto:${PERSONAL.email}`}
            className="flex items-center justify-center w-12 h-12 rounded-xl border border-primary/40 text-white hover:text-primary hover:border-primary transition-all"
          >
            <FiMail size={18} />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#experience"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/40 hover:text-primary transition-colors z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <FiArrowDown size={20} />
      </motion.a>
    </section>
  );
}
