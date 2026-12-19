import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { github, video } from "../assets";
import { projects } from "../constants";

const CARD_ACCENTS = [
  "from-[#9933ff]/55 via-white/10 to-[#ec4899]/45",
  "from-[#7dd3fc]/45 via-white/10 to-[#9933ff]/50",
  "from-[#c084fc]/50 via-white/10 to-[#7dd3fc]/40",
  "from-[#ec4899]/45 via-white/10 to-[#9933ff]/50",
];

const ExternalLinkIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4 text-white"
  >
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const ProjectCard = ({
  index,
  name,
  description,
  tags,
  image,
  live_link,
  source_code_link,
  video_link,
  details,
  onOpenDetails,
}) => {
  const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className={`group flex flex-col h-full rounded-2xl p-[1px] bg-gradient-to-br ${accent} hover:shadow-[0_16px_45px_rgba(153,51,255,0.22)] transition-all duration-300 hover:-translate-y-1`}
    >
      <div className="flex flex-col h-full rounded-2xl bg-gradient-to-br from-[#1b1230]/90 via-[#131022]/90 to-[#181226]/90 backdrop-blur-md p-3.5">
        <div className="relative w-full aspect-[16/10] overflow-hidden rounded-lg border border-white/10 bg-[#120d1f]">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />

          {(live_link || source_code_link || video_link) && (
            <div className="absolute top-2 right-2 flex items-center gap-1.5">
              {live_link && (
                <a
                  href={live_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${name} live app`}
                  title="Live Demo"
                  className="w-7 h-7 rounded-full bg-[#130d24]/85 border border-white/20 hover:bg-[#9933ff] flex justify-center items-center transition-colors backdrop-blur-sm"
                >
                  <ExternalLinkIcon />
                </a>
              )}
              {source_code_link && (
                <a
                  href={source_code_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${name} source code`}
                  title="Source Code"
                  className="w-7 h-7 rounded-full bg-[#130d24]/85 border border-white/20 hover:bg-[#9933ff] flex justify-center items-center transition-colors backdrop-blur-sm"
                >
                  <img
                    src={github}
                    alt="source code"
                    className="w-3.5 h-3.5 object-contain"
                  />
                </a>
              )}
              {video_link && (
                <a
                  href={video_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${name} demo video`}
                  title="Demo Video"
                  className="w-7 h-7 rounded-full bg-[#130d24]/85 border border-white/20 hover:bg-[#9933ff] flex justify-center items-center transition-colors backdrop-blur-sm"
                >
                  <img
                    src={video}
                    alt="demo video"
                    className="w-3.5 h-3.5 object-contain"
                  />
                </a>
              )}
            </div>
          )}
        </div>

        <div className="mt-3 flex-1 flex flex-col">
          <h3 className="text-white font-bold text-[15px] leading-snug line-clamp-2 group-hover:text-[#e9d5ff] transition-colors">
            {name}
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[#aaa6c3] line-clamp-2">
            {description}
          </p>

          <div className="mt-auto pt-3 flex flex-col gap-2.5">
            <div className="flex flex-wrap gap-1">
              {tags.map((tag) => (
                <span
                  key={`${name}-${tag.name}`}
                  className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/[0.06] border border-white/10"
                >
                  <span className={tag.color}>#{tag.name}</span>
                </span>
              ))}
            </div>

            {(details || live_link) && (
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                {details ? (
                  <button
                    type="button"
                    onClick={onOpenDetails}
                    className="text-[11px] font-medium text-[#e9d5ff] hover:text-white underline underline-offset-4 cursor-pointer"
                  >
                    Features
                  </button>
                ) : (
                  <span />
                )}
                {live_link && (
                  <a
                    href={live_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-gradient-to-r from-[#9933ff] to-[#7c3aed] hover:from-[#a855f7] hover:to-[#8b5cf6] text-white shadow-[0_0_14px_rgba(153,51,255,0.3)] transition-all"
                  >
                    Live App →
                  </a>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};

const Works = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative px-6 md:px-12 lg:px-16 py-12 md:py-16 scroll-mt-10 overflow-hidden"
    >
      {/* Subtle matching ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-16 right-1/4 w-[28rem] h-[28rem] rounded-full bg-[#ec4899]/10 blur-[130px]" />
        <div className="absolute bottom-10 left-1/4 w-[26rem] h-[26rem] rounded-full bg-[#9933ff]/12 blur-[130px]" />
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
            <span className="w-1.5 h-1.5 rounded-full bg-[#f472b6]" />
            <span>My Work</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Featured{" "}
            <span className="bg-gradient-to-r from-[#c084fc] via-[#9933ff] to-[#f472b6] bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-4 text-base sm:text-lg max-w-3xl leading-relaxed text-[#aaa6c3]"
        >
          Real-world applications showcasing my experience across full-stack
          development, safety-focused technology, and modern web frameworks.
        </motion.p>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project, index) => (
            <ProjectCard
              key={`project-${project.name}`}
              index={index}
              {...project}
              onOpenDetails={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.name}
        >
          <div
            className="w-full max-w-2xl rounded-2xl p-[1px] bg-gradient-to-br from-[#9933ff]/60 via-white/15 to-[#ec4899]/50 shadow-[0_24px_80px_rgba(153,51,255,0.28)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[85vh] overflow-y-auto rounded-2xl bg-gradient-to-br from-[#1b1230] via-[#131022] to-[#181226] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {selectedProject.name}
                  </h3>
                  {selectedProject.live_link && (
                    <a
                      href={selectedProject.live_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-[#c084fc] hover:text-white transition-colors"
                    >
                      {selectedProject.live_link}
                      <ExternalLinkIcon />
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-lg border border-white/15 bg-white/[0.04] text-white-50 hover:text-white hover:bg-white/10 flex items-center justify-center flex-shrink-0 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-6">
                {selectedProject.details.map((section) => (
                  <div
                    key={section.heading}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5"
                  >
                    <h4 className="text-base sm:text-lg font-semibold text-[#e9d5ff] mb-3">
                      {section.heading}
                    </h4>
                    <ul className="space-y-2 text-sm sm:text-[15px] text-[#aaa6c3] leading-relaxed">
                      {section.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#f472b6] flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Works;
