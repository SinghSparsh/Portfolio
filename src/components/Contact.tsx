"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PERSONAL } from "@/lib/data";
import { FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-t from-accent/[0.03] to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-2">Get In Touch</h2>
          <p className="text-muted mb-10">
            I&apos;m currently open to new opportunities. Whether you have a
            question or just want to say hi, my inbox is always open.
          </p>

          <motion.a
            href={`mailto:${PERSONAL.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent text-white font-medium hover:bg-accent-light transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <FiMail size={18} />
            Say Hello
          </motion.a>

          <div className="flex items-center justify-center gap-6 mt-10">
            {[
              {
                icon: FiGithub,
                href: PERSONAL.github,
                label: "GitHub",
              },
              {
                icon: FiLinkedin,
                href: PERSONAL.linkedin,
                label: "LinkedIn",
              },
              {
                icon: FiMail,
                href: `mailto:${PERSONAL.email}`,
                label: "Email",
              },
              {
                icon: FiPhone,
                href: `tel:${PERSONAL.phone}`,
                label: "Phone",
              },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-muted hover:text-accent-light hover:border-accent/30 transition-all"
                whileHover={{ y: -4 }}
              >
                <item.icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Footer */}
        <div className="mt-20 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted/50">
            Built by Sparsh Singh with Next.js, Tailwind CSS & Framer Motion
          </p>
        </div>
      </div>
    </section>
  );
}
