"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PROJECTS } from "@/lib/data";
import { FiExternalLink, FiGithub } from "react-icons/fi";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <h2 className="text-3xl font-bold mb-2">
            Projects
          </h2>
          <p className="text-muted-foreground">Things I&apos;ve built</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map((project, i) => (
            <motion.a
              key={i}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-card p-6 flex flex-col group hover:shadow-[0_0_40px_-10px_rgba(220,38,38,0.15)] transition-shadow duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              {/* Accent line */}
              <div className="h-[2px] w-10 rounded-full bg-gradient-to-r from-red-700 via-red-500 to-red-400 mb-5 group-hover:w-full transition-all duration-700" />

              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <div className="flex gap-2 shrink-0 ml-2">
                  <FiGithub className="text-muted-foreground/30 group-hover:text-muted-foreground transition-colors" size={15} />
                  <FiExternalLink className="text-muted-foreground/30 group-hover:text-primary transition-colors" size={15} />
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-[10px] rounded-md bg-primary/8 text-primary/80 border border-primary/10 group-hover:border-primary/20 transition-colors"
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
