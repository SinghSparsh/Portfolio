"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { SKILLS } from "@/lib/data";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold mb-2">Tech Stack</h2>
          <p className="text-muted-foreground">Technologies I work with</p>
        </motion.div>

        {/* Icon grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-9 gap-6 mb-16">
          {SKILLS.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                className="skill-icon flex flex-col items-center gap-2.5 group cursor-default"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.04 }}
              >
                <div className="w-14 h-14 rounded-2xl bg-card border border-border flex items-center justify-center group-hover:border-primary/30 transition-all duration-300 group-hover:shadow-[0_0_20px_-5px] group-hover:shadow-primary/30">
                  <Icon
                    size={26}
                    style={{ color: skill.color }}
                    className="transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <span className="text-[11px] text-muted-foreground group-hover:text-foreground transition-colors text-center">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Bento grid highlights */}
        <BentoGrid className="max-w-4xl mx-auto">
          <BentoGridItem
            title="Full-Stack Development"
            description="Building end-to-end applications with React, Next.js, Node.js, and TypeScript. From database to deployment."
            className="md:col-span-2 bg-card border-border hover:border-primary/20"
            header={
              <div className="h-28 rounded-xl bg-gradient-to-br from-primary/20 via-red-900/10 to-transparent flex items-center justify-center">
                <span className="text-4xl">&#9881;&#65039;</span>
              </div>
            }
          />
          <BentoGridItem
            title="AI & Machine Learning"
            description="LLM fine-tuning, RAG pipelines, computer vision with OpenCV and Mediapipe."
            className="bg-card border-border hover:border-primary/20"
            header={
              <div className="h-28 rounded-xl bg-gradient-to-br from-red-500/15 via-red-800/10 to-transparent flex items-center justify-center">
                <span className="text-4xl">&#129302;</span>
              </div>
            }
          />
          <BentoGridItem
            title="Cloud & DevOps"
            description="AWS, Docker, CI/CD pipelines, Redis caching, and scalable distributed systems."
            className="bg-card border-border hover:border-primary/20"
            header={
              <div className="h-28 rounded-xl bg-gradient-to-br from-red-600/20 via-rose-900/10 to-transparent flex items-center justify-center">
                <span className="text-4xl">&#9729;&#65039;</span>
              </div>
            }
          />
          <BentoGridItem
            title="System Architecture"
            description="Microservices, scheduling algorithms, resource allocation, and performance optimization at scale."
            className="md:col-span-2 bg-card border-border hover:border-primary/20"
            header={
              <div className="h-28 rounded-xl bg-gradient-to-br from-red-700/20 via-red-950/10 to-transparent flex items-center justify-center">
                <span className="text-4xl">&#127959;&#65039;</span>
              </div>
            }
          />
        </BentoGrid>
      </div>
    </section>
  );
}
