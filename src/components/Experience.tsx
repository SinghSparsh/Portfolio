"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { EXPERIENCE } from "@/lib/data";
import { Timeline } from "@/components/ui/timeline";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const data = EXPERIENCE.map((exp) => ({
    title: exp.period.split(" – ")[0],
    content: (
      <div className="mb-8">
        <div className="mb-4">
          <h3 className="text-xl font-semibold text-foreground">{exp.role}</h3>
          <p className="text-primary text-sm font-medium">{exp.company}</p>
          <p className="text-muted-foreground text-xs mt-1">
            {exp.period} &middot; {exp.location}
          </p>
        </div>

        <ul className="space-y-3">
          {exp.highlights.map((h, j) => (
            <li
              key={j}
              className="text-sm text-muted-foreground leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary/40"
            >
              {h}
            </li>
          ))}
        </ul>
      </div>
    ),
  }));

  return (
    <section id="experience" className="py-16 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-4 md:px-10"
        >
          <h2 className="text-3xl font-bold mb-2">Experience</h2>
          <p className="text-muted-foreground">Where I&apos;ve worked</p>
        </motion.div>

        <Timeline data={data} />
      </div>
    </section>
  );
}
