"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PROJECTS } from "@/lib/data";
import { FiExternalLink } from "react-icons/fi";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 relative">
      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-2">Projects</h2>
          <p className="text-muted mb-12">Things I&apos;ve built</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.a
              key={i}
              href={project.link}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-accent/30 transition-all duration-300 flex flex-col"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
            >
              {/* Top accent line */}
              <div className="h-1 w-12 rounded-full bg-gradient-to-r from-accent to-purple-500 mb-5 group-hover:w-20 transition-all duration-300" />

              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold group-hover:text-accent-light transition-colors">
                  {project.title}
                </h3>
                <FiExternalLink
                  className="text-muted/40 group-hover:text-accent-light transition-colors mt-1 shrink-0 ml-2"
                  size={16}
                />
              </div>

              <p className="text-sm text-muted/70 leading-relaxed flex-1 mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-[11px] rounded-md bg-accent/8 text-accent-light border border-accent/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
