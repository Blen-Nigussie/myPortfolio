import React from "react";
import { motion } from "framer-motion";
import { services } from "../constants";
import ServiceCard from "./ServiceCard";

const About = () => {
  return (
    <section
      id="about"
      className="relative px-6 md:px-12 lg:px-16 py-12 md:py-16 scroll-mt-10 overflow-hidden"
    >
      {/* Subtle matching ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-10 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#9933ff]/14 blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 w-[24rem] h-[24rem] rounded-full bg-[#ec4899]/10 blur-[120px]" />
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
            <span className="w-1.5 h-1.5 rounded-full bg-[#c084fc]" />
            <span>Introduction</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Over
            <span className="bg-gradient-to-r from-[#c084fc] via-[#9933ff] to-[#f472b6] bg-clip-text text-transparent">
              view
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-5 text-base sm:text-lg max-w-3xl leading-relaxed text-[#aaa6c3]"
        >
          Full-stack and AI developer crafting fast, scalable web applications
          and intelligent solutions using{" "}
          <span className="text-white-50 font-medium">React</span>,{" "}
          <span className="text-white-50 font-medium">Angular</span>,{" "}
          <span className="text-white-50 font-medium">TypeScript</span>,{" "}
          <span className="text-white-50 font-medium">Node.js</span>,{" "}
          <span className="text-white-50 font-medium">.NET</span>,{" "}
          <span className="text-white-50 font-medium">Python</span>, and{" "}
          <span className="text-white-50 font-medium">Machine Learning</span>. I
          also build workflow automations with{" "}
          <span className="text-white-50 font-medium">n8n</span> to turn complex
          ideas into practical, reliable products.
        </motion.p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <ServiceCard key={service.title} index={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
