import React from "react";
import { motion } from "framer-motion";
import { technologies } from "../constants";

const Tech = () => {
  return (
    <section
      id="tech"
      className="relative px-6 md:px-12 lg:px-16 py-12 md:py-16 scroll-mt-10 overflow-hidden"
    >
      {/* Subtle matching ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-12 left-1/3 w-[26rem] h-[26rem] rounded-full bg-[#38bdf8]/10 blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 w-[26rem] h-[26rem] rounded-full bg-[#9933ff]/14 blur-[130px]" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm text-xs sm:text-sm text-white-50 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7dd3fc]" />
            <span>Tools I Work With</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Tech{" "}
            <span className="bg-gradient-to-r from-[#c084fc] via-[#9933ff] to-[#7dd3fc] bg-clip-text text-transparent">
              Stack
            </span>
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {technologies.map((technology, index) => (
            <motion.div
              key={technology.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.03, 0.35) }}
              className="group rounded-2xl p-[1px] bg-gradient-to-br from-[#9933ff]/35 via-white/10 to-[#ec4899]/25 hover:from-[#c084fc]/70 hover:to-[#7dd3fc]/60 hover:shadow-[0_12px_32px_rgba(153,51,255,0.2)] transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#1b1230]/90 via-[#131022]/90 to-[#181226]/90 backdrop-blur-md p-5 flex flex-col items-center justify-center gap-3">
                <div className="w-12 h-12 flex items-center justify-center">
                  <img
                    src={technology.icon}
                    alt={technology.name}
                    className="w-11 h-11 object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <span className="text-sm font-medium text-white-50 group-hover:text-white text-center transition-colors">
                  {technology.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tech;
