import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "../constants";

const ROLES = [
  "Full-Stack Web Apps",
  "AI & ML Solutions",
  "Workflow Automations",
  "Safety-First Tech",
];

const CORE_STACK = ["React", "Angular", ".NET", "Python", "AI & ML", "n8n", "Supabase"];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [projectIndex, setProjectIndex] = useState(0);
  const [pauseProjects, setPauseProjects] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (pauseProjects || projects.length <= 1) return;
    const timer = setInterval(() => {
      setProjectIndex((prev) => (prev + 1) % projects.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [pauseProjects]);

  const activeProject = projects[projectIndex] || projects[0];

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center px-6 md:px-12 lg:px-16 pt-28 pb-20 overflow-hidden"
    >
      {/* Ambient background glow + subtle dot grid fading cleanly into black */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#9933ff]/20 blur-[120px]" />
        <div className="absolute top-1/3 -right-24 w-[24rem] h-[24rem] rounded-full bg-[#ec4899]/15 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-[22rem] h-[22rem] rounded-full bg-[#38bdf8]/10 blur-[110px]" />
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 65%, rgba(0,0,0,0) 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.5) 65%, rgba(0,0,0,0) 100%)",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Intro & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          {/* Current status pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm text-xs sm:text-sm text-white-50 mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>Software Developer at Raras Technologies</span>
          </div>

          {/* Main greeting */}
          <h1 className="text-4xl sm:text-6xl xl:text-[64px] font-bold tracking-tight leading-[1.1] text-white">
            Hi, I’m{" "}
            <span className="bg-gradient-to-r from-[#c084fc] via-[#9933ff] to-[#f472b6] bg-clip-text text-transparent">
              Blen Nigussie
            </span>
          </h1>

          {/* Smooth rotating focus line */}
          <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-2xl sm:text-3xl xl:text-4xl font-semibold text-white/90 min-h-[2.6rem] sm:min-h-[3rem]">
            <span>I build</span>
            <span className="relative inline-flex items-center h-[1.35em] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROLES[roleIndex]}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="bg-gradient-to-r from-[#e9d5ff] to-[#7dd3fc] bg-clip-text text-transparent"
                >
                  {ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          {/* Concise bio */}
          <p className="mt-5 text-base sm:text-lg text-[#aaa6c3] max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Turning real-world challenges into fast, reliable web applications,
            ethical AI solutions, and workflow automations.
          </p>

          {/* CTA buttons */}
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5">
            <a
              href="#projects"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#9933ff] to-[#7c3aed] hover:from-[#a855f7] hover:to-[#8b5cf6] text-white font-semibold shadow-[0_0_28px_rgba(153,51,255,0.35)] transition-all text-center"
            >
              View Projects →
            </a>
            <a
              href="/cv.pdf"
              download="Blen_Nigussie_CV.pdf"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-[#c084fc]/35 bg-[#9933ff]/10 hover:bg-[#9933ff]/20 text-[#e9d5ff] hover:text-white font-semibold transition-colors text-center"
            >
              Download CV ↓
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/[0.09] text-white-50 hover:text-white font-semibold transition-colors text-center"
            >
              Get in Touch
            </a>
          </div>

          {/* Core stack chips */}
          <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-2">
            {CORE_STACK.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-full text-xs font-medium border border-white/10 bg-black-100/80 text-white-50/90"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right: Clean developer highlight card (replaces heavy 3D room) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5 w-full max-w-md mx-auto lg:max-w-none"
        >
          <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[#9933ff]/65 via-[#c084fc]/20 to-[#ec4899]/55 shadow-[0_20px_70px_rgba(153,51,255,0.2)]">
            <div className="rounded-2xl bg-gradient-to-br from-[#1b1230]/90 via-[#131022]/90 to-[#181226]/90 backdrop-blur-md overflow-hidden">
              {/* Minimal window header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="text-xs font-mono text-[#839CB5]">
                  blen.profile.js
                </span>
                <span className="w-8" />
              </div>

              {/* Clean code-style snapshot */}
              <div className="p-5 sm:p-6 font-mono text-[13px] sm:text-sm leading-7 text-left overflow-x-auto">
                <p>
                  <span className="text-[#c084fc]">const</span>{" "}
                  <span className="text-[#7dd3fc]">developer</span>{" "}
                  <span className="text-white/60">=</span>{" "}
                  <span className="text-white/80">{"{"}</span>
                </p>
                <p className="pl-4">
                  <span className="text-[#839CB5]">name:</span>{" "}
                  <span className="text-[#86efac]">"Blen Nigussie"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[#839CB5]">role:</span>{" "}
                  <span className="text-[#86efac]">"Full-Stack &amp; AI Dev"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[#839CB5]">company:</span>{" "}
                  <span className="text-[#86efac]">"Raras Technologies"</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[#839CB5]">focus:</span>{" "}
                  <span className="text-white/75">[</span>
                  <span className="text-[#fcd34d]">"Web"</span>,{" "}
                  <span className="text-[#fcd34d]">"AI/ML"</span>,{" "}
                  <span className="text-[#fcd34d]">"Automation"</span>
                  <span className="text-white/75">]</span>,
                </p>
                <p className="pl-4">
                  <span className="text-[#839CB5]">available:</span>{" "}
                  <span className="text-[#f472b6]">true</span>,
                </p>
                <p>
                  <span className="text-white/80">{"};"}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Two crisp highlight links */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div
              onMouseEnter={() => setPauseProjects(true)}
              onMouseLeave={() => setPauseProjects(false)}
              className="group rounded-xl p-[1px] bg-gradient-to-br from-[#9933ff]/45 via-white/10 to-[#7dd3fc]/30 hover:from-[#c084fc]/70 hover:to-[#7dd3fc]/50 transition-all"
            >
              <a
                href={activeProject?.live_link || "#projects"}
                target={activeProject?.live_link ? "_blank" : undefined}
                rel={activeProject?.live_link ? "noopener noreferrer" : undefined}
                className="flex flex-col justify-between h-full rounded-xl bg-gradient-to-br from-[#1b1230]/90 via-[#131022]/90 to-[#181226]/90 backdrop-blur-md p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] uppercase tracking-wider text-[#c084fc] font-semibold">
                    Projects ({projectIndex + 1}/{projects.length})
                  </p>
                  <div className="flex items-center gap-1" onClick={(e) => e.preventDefault()}>
                    {projects.map((p, idx) => (
                      <button
                        key={p.name}
                        type="button"
                        onClick={() => setProjectIndex(idx)}
                        aria-label={`Show project ${p.name}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          idx === projectIndex
                            ? "w-4 bg-[#c084fc]"
                            : "w-1.5 bg-white/25 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="mt-1.5 min-h-[1.5rem] overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={activeProject?.name}
                      initial={{ y: 12, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-sm font-semibold text-white group-hover:text-[#e9d5ff] truncate"
                    >
                      {activeProject?.name} →
                    </motion.p>
                  </AnimatePresence>
                </div>
              </a>
            </div>
            <div className="group rounded-xl p-[1px] bg-gradient-to-br from-[#ec4899]/45 via-white/10 to-[#9933ff]/35 hover:from-[#f472b6]/70 hover:to-[#c084fc]/50 transition-all">
              <a
                href="#certificates"
                className="flex flex-col justify-between h-full rounded-xl bg-gradient-to-br from-[#1b1230]/90 via-[#131022]/90 to-[#181226]/90 backdrop-blur-md p-4"
              >
                <p className="text-[11px] uppercase tracking-wider text-[#f472b6] font-semibold">
                  Hackathon 2026
                </p>
                <p className="mt-1.5 text-sm font-semibold text-white group-hover:text-[#fce7f3] transition-colors truncate">
                  BRUH-Enat Certificate →
                </p>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
