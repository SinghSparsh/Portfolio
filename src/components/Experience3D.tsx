"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Stars,
  Float,
  Text,
  ScrollControls,
  useScroll,
  Scroll,
  MeshDistortMaterial,
  MeshWobbleMaterial,
} from "@react-three/drei";
import { useRef, useMemo, Suspense } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import {
  FiGithub,
  FiLinkedin,
  FiMail,
  FiExternalLink,
  FiBriefcase,
} from "react-icons/fi";
import { PERSONAL, EXPERIENCE, PROJECTS, SKILLS } from "@/lib/data";

/* ============================================================
   3D SCENE — all 3D objects, driven by scroll
   ============================================================ */
function Scene() {
  const scroll = useScroll();
  const groupRef = useRef<THREE.Group>(null);
  const starsRef = useRef<THREE.Points>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const icoRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Floating particles around the scene
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 80; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 40,
          (Math.random() - 0.5) * 10,
        ] as [number, number, number],
        scale: Math.random() * 0.05 + 0.02,
      });
    }
    return temp;
  }, []);

  useFrame((state, delta) => {
    const offset = scroll.offset; // 0 to 1

    // Rotate stars based on scroll
    if (starsRef.current) {
      starsRef.current.rotation.y += delta * 0.02;
      starsRef.current.rotation.x = offset * 0.5;
    }

    // Main sphere — hero section accent
    if (sphereRef.current) {
      sphereRef.current.rotation.x += delta * 0.2;
      sphereRef.current.rotation.y += delta * 0.3;
      sphereRef.current.position.y = -offset * 30 + 0;
      sphereRef.current.position.x = Math.sin(offset * Math.PI * 2) * 3;
    }

    // Torus — experience section
    if (torusRef.current) {
      torusRef.current.rotation.x += delta * 0.15;
      torusRef.current.rotation.z += delta * 0.1;
      torusRef.current.position.y = -offset * 30 + (-8);
    }

    // Icosahedron — projects section
    if (icoRef.current) {
      icoRef.current.rotation.y += delta * 0.25;
      icoRef.current.rotation.z += delta * 0.1;
      icoRef.current.position.y = -offset * 30 + (-18);
    }

    // Ring — skills section
    if (ringRef.current) {
      ringRef.current.rotation.x += delta * 0.2;
      ringRef.current.rotation.y += delta * 0.15;
      ringRef.current.position.y = -offset * 30 + (-28);
    }

    // Camera follows scroll
    state.camera.position.y = -offset * 30;
    state.camera.position.z = 5 + Math.sin(offset * Math.PI) * 1;
  });

  return (
    <>
      {/* Stars background */}
      <Stars
        ref={starsRef as any}
        radius={50}
        depth={80}
        count={3000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />

      {/* Ambient lighting */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.4} color="#6366f1" />
      <pointLight position={[-5, -5, 5]} intensity={0.3} color="#a78bfa" />
      <pointLight position={[0, -20, 3]} intensity={0.3} color="#818cf8" />

      {/* Section 1: Hero — Distorted Sphere */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <mesh ref={sphereRef} position={[3.5, 0, -2]} scale={1.8}>
          <icosahedronGeometry args={[1, 8]} />
          <MeshDistortMaterial
            color="#6366f1"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
            transparent
            opacity={0.35}
          />
        </mesh>
      </Float>

      {/* Section 2: Experience — Torus */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
        <mesh ref={torusRef} position={[-3.5, -8, -1]} scale={1.2}>
          <torusGeometry args={[1, 0.3, 32, 64]} />
          <MeshWobbleMaterial
            color="#818cf8"
            factor={0.3}
            speed={1}
            roughness={0.3}
            metalness={0.7}
            transparent
            opacity={0.3}
          />
        </mesh>
      </Float>

      {/* Section 3: Projects — Icosahedron */}
      <Float speed={1.8} rotationIntensity={0.4} floatIntensity={1.2}>
        <mesh ref={icoRef} position={[4, -18, -1.5]} scale={1.5}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial
            color="#a78bfa"
            wireframe
            transparent
            opacity={0.4}
          />
        </mesh>
      </Float>

      {/* Section 4: Skills — Ring */}
      <Float speed={2} rotationIntensity={0.6} floatIntensity={0.5}>
        <mesh ref={ringRef} position={[-3, -28, -1]} scale={1.3}>
          <torusKnotGeometry args={[0.8, 0.25, 128, 16]} />
          <MeshDistortMaterial
            color="#6366f1"
            distort={0.2}
            speed={1.5}
            roughness={0.2}
            metalness={0.9}
            transparent
            opacity={0.25}
          />
        </mesh>
      </Float>

      {/* Floating particles */}
      {particles.map((p, i) => (
        <Float key={i} speed={1 + Math.random()} floatIntensity={0.5}>
          <mesh position={p.position} scale={p.scale}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial
              color="#6366f1"
              emissive="#6366f1"
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

/* ============================================================
   HTML SECTIONS — overlaid on the 3D scene via scroll
   ============================================================ */
function HtmlContent() {
  return (
    <Scroll html style={{ width: "100%" }}>
      {/* ===== HERO (Page 0) ===== */}
      <section className="h-screen w-full flex items-center">
        <div className="max-w-3xl mx-auto px-8 w-full">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            {/* Status */}
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-xs text-white/60 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Available for opportunities
            </span>

            <p className="text-indigo-400 text-sm font-medium tracking-wider uppercase mb-3">
              Hey, I&apos;m
            </p>

            <h1 className="text-6xl md:text-8xl font-bold leading-[0.95] gradient-text mb-4">
              {PERSONAL.name}
            </h1>

            <h2 className="text-xl text-white/50 font-light mb-6">
              {PERSONAL.title}
            </h2>

            <p className="text-white/70 max-w-md leading-relaxed mb-8 text-sm md:text-base">
              {PERSONAL.bio}
            </p>

            <div className="flex gap-3">
              <a
                href={PERSONAL.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-400 transition-colors"
              >
                <FiGithub size={18} />
                GitHub
              </a>
              <a
                href={PERSONAL.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition-colors"
              >
                <FiLinkedin size={18} />
                LinkedIn
              </a>
              <a
                href={`mailto:${PERSONAL.email}`}
                className="flex items-center justify-center w-12 h-12 rounded-xl border border-white/20 text-white/60 hover:text-white hover:bg-white/10 transition-all"
              >
                <FiMail size={18} />
              </a>
            </div>
          </motion.div>

          {/* Scroll hint */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30">
            <span className="text-[10px] tracking-[0.3em] uppercase">
              Scroll to explore
            </span>
            <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
              <div className="w-1 h-2 rounded-full bg-white/40 animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* ===== EXPERIENCE (Page 1) ===== */}
      <section className="h-screen w-full flex items-center">
        <div className="max-w-4xl mx-auto px-8 w-full">
          <h2 className="text-3xl font-bold text-white mb-10">Experience</h2>

          <div className="space-y-8">
            {EXPERIENCE.map((exp, i) => (
              <div
                key={i}
                className="relative pl-8 border-l border-indigo-500/30"
              >
                <div className="absolute left-0 top-1 w-3 h-3 rounded-full bg-indigo-500 -translate-x-[7px]" />

                <div className="p-5 rounded-xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                        <FiBriefcase className="text-indigo-400" size={16} />
                        {exp.role}
                      </h3>
                      <p className="text-indigo-400 text-sm">{exp.company}</p>
                    </div>
                    <p className="text-white/40 text-sm mt-1 sm:mt-0">
                      {exp.period}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {exp.highlights.slice(0, 3).map((h, j) => (
                      <li
                        key={j}
                        className="text-sm text-white/60 leading-relaxed pl-3 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-1 before:h-1 before:rounded-full before:bg-indigo-500/50"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== PROJECTS (Page 2) ===== */}
      <section className="h-screen w-full flex items-center">
        <div className="max-w-5xl mx-auto px-8 w-full">
          <h2 className="text-3xl font-bold text-white mb-10">Projects</h2>

          <div className="grid md:grid-cols-3 gap-5">
            {PROJECTS.map((project, i) => (
              <div
                key={i}
                className="group p-5 rounded-xl bg-white/[0.03] border border-white/[0.06] backdrop-blur-sm hover:border-indigo-500/30 hover:bg-white/[0.05] transition-all duration-300"
              >
                <div className="h-[2px] w-8 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 mb-4 group-hover:w-full transition-all duration-700" />

                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-base font-semibold text-white group-hover:text-indigo-300 transition-colors">
                    {project.title}
                  </h3>
                  <FiExternalLink
                    className="text-white/20 group-hover:text-indigo-400 transition-colors shrink-0 ml-2"
                    size={14}
                  />
                </div>

                <p className="text-sm text-white/50 leading-relaxed mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[10px] rounded bg-indigo-500/10 text-indigo-300/70 border border-indigo-500/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SKILLS (Page 3) ===== */}
      <section className="h-screen w-full flex items-center">
        <div className="max-w-4xl mx-auto px-8 w-full">
          <h2 className="text-3xl font-bold text-white mb-10">Tech Stack</h2>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-5">
            {SKILLS.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="flex flex-col items-center gap-2 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center group-hover:border-indigo-500/30 group-hover:bg-white/[0.08] group-hover:shadow-[0_0_20px_-5px_rgba(99,102,241,0.3)] transition-all duration-300">
                    <Icon
                      size={26}
                      style={{ color: skill.color }}
                      className="group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <span className="text-[10px] text-white/40 group-hover:text-white/80 transition-colors">
                    {skill.name}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-6 mt-16">
            {[
              { val: "2+", label: "Years Exp" },
              { val: "4+", label: "Projects" },
              { val: "96%", label: "Accuracy" },
              { val: "99%", label: "Uptime" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl font-bold gradient-text">{s.val}</div>
                <p className="text-xs text-white/40 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CONTACT (Page 4) ===== */}
      <section className="h-screen w-full flex items-center">
        <div className="max-w-2xl mx-auto px-8 w-full text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Let&apos;s Build Something
          </h2>
          <p className="text-white/50 mb-10">
            I&apos;m open to new opportunities. Say hello and let&apos;s
            create something amazing together.
          </p>

          <a
            href={`mailto:${PERSONAL.email}`}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-indigo-500 text-white font-medium hover:bg-indigo-400 hover:shadow-[0_0_40px_-8px_rgba(99,102,241,0.5)] transition-all"
          >
            <FiMail size={18} />
            Say Hello
          </a>

          <div className="flex justify-center gap-5 mt-8">
            {[
              { icon: FiGithub, href: PERSONAL.github },
              { icon: FiLinkedin, href: PERSONAL.linkedin },
              { icon: FiMail, href: `mailto:${PERSONAL.email}` },
            ].map((item, i) => (
              <a
                key={i}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  item.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-white/40 hover:text-indigo-400 hover:border-indigo-500/30 transition-all"
              >
                <item.icon size={18} />
              </a>
            ))}
          </div>

          <p className="text-[11px] text-white/20 mt-20">
            Built by {PERSONAL.name} &middot; Next.js + Three.js + Framer
            Motion
          </p>
        </div>
      </section>
    </Scroll>
  );
}

/* ============================================================
   MAIN COMPONENT — Canvas + ScrollControls + HTML
   ============================================================ */
export default function Experience3D() {
  return (
    <div className="h-screen w-full fixed inset-0 bg-[#030712]">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: false }}
        style={{ background: "#030712" }}
      >
        <Suspense fallback={null}>
          <ScrollControls pages={5} damping={0.15}>
            <Scene />
            <HtmlContent />
          </ScrollControls>
        </Suspense>
      </Canvas>
    </div>
  );
}
