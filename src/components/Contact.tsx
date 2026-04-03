"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { PERSONAL } from "@/lib/data";
import { FiGithub, FiLinkedin, FiMail, FiPhone } from "react-icons/fi";
import { SparklesCore } from "@/components/ui/sparkles";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold mb-2">Get In Touch</h2>
          <p className="text-muted-foreground mb-10">
            I&apos;m currently open to new opportunities. Whether you have a
            question or just want to say hi, my inbox is always open.
          </p>

          {/* CTA */}
          <a
            href={`mailto:${PERSONAL.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-white font-medium hover:shadow-[0_0_40px_-8px_rgba(220,38,38,0.5)] transition-all hover:scale-105"
          >
            <FiMail size={18} />
            Say Hello
          </a>

          {/* Social links */}
          <div className="flex items-center justify-center gap-6 mt-10">
            {[
              { icon: FiGithub, href: PERSONAL.github, label: "GitHub" },
              { icon: FiLinkedin, href: PERSONAL.linkedin, label: "LinkedIn" },
              { icon: FiMail, href: `mailto:${PERSONAL.email}`, label: "Email" },
              { icon: FiPhone, href: `tel:${PERSONAL.phone}`, label: "Phone" },
            ].map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="w-12 h-12 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
                whileHover={{ y: -4 }}
              >
                <item.icon size={20} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Sparkles divider */}
        <div className="relative h-10 w-full max-w-md mx-auto mt-16">
          <SparklesCore
            background="transparent"
            minSize={0.3}
            maxSize={0.8}
            particleDensity={50}
            className="w-full h-full"
            particleColor="#dc2626"
          />
        </div>

        {/* Footer */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground/50">
            Built by Sparsh Singh with Next.js, Tailwind CSS, Framer Motion &
            Aceternity UI
          </p>
        </div>
      </div>
    </section>
  );
}
