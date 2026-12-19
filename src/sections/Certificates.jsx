import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { certificates } from "../constants";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "certificate", label: "Certificates" },
  { key: "hackathon", label: "Hackathons" },
];

const AwardIcon = ({ isHackathon }) =>
  isHackathon ? (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-6 text-[#f472b6]"
    >
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
      <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
      <path d="M4 22h16" />
      <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
      <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
      <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
    </svg>
  ) : (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-6 h-6 text-[#c084fc]"
    >
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );

const Certificates = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [previewItem, setPreviewItem] = useState(null);

  const filteredCertificates =
    activeFilter === "all"
      ? certificates
      : certificates.filter((item) => item.type === activeFilter);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setPreviewItem(null);
    };
    if (previewItem) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewItem]);

  return (
    <section
      id="certificates"
      className="relative px-6 md:px-12 lg:px-16 py-12 md:py-16 scroll-mt-10 overflow-hidden"
    >
      {/* Subtle matching ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-16 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#ec4899]/12 blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 w-[26rem] h-[26rem] rounded-full bg-[#9933ff]/12 blur-[130px]" />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm text-xs sm:text-sm text-white-50 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#f472b6]" />
            <span>Learning &amp; Achievements</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Certificates &amp;{" "}
            <span className="bg-gradient-to-r from-[#c084fc] via-[#9933ff] to-[#f472b6] bg-clip-text text-transparent">
              Hackathons
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-4 text-base sm:text-lg max-w-3xl leading-relaxed text-[#aaa6c3]"
        >
          Courses, certifications, and hackathon awards highlighting what I have
          learned and built along the way.
        </motion.p>

        {/* Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {FILTERS.map((filter) => {
            const count =
              filter.key === "all"
                ? certificates.length
                : certificates.filter((item) => item.type === filter.key).length;
            const isActive = activeFilter === filter.key;

            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-[#9933ff] to-[#7c3aed] text-white shadow-[0_0_24px_rgba(153,51,255,0.35)]"
                    : "border border-white/10 bg-[#181228]/80 text-white-50 hover:border-[#c084fc]/40 hover:text-white"
                }`}
              >
                {filter.label}
                {certificates.length > 0 && (
                  <span className="ml-1.5 opacity-85">({count})</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Cards or Empty State */}
        {filteredCertificates.length === 0 ? (
          <div className="mt-8 rounded-2xl p-[1px] bg-gradient-to-br from-[#9933ff]/30 via-white/10 to-[#ec4899]/25">
            <div className="rounded-2xl bg-gradient-to-br from-[#1b1230]/85 via-[#131022]/85 to-[#181226]/85 backdrop-blur-md p-8 sm:p-12 text-center">
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#9933ff]/20 border border-[#c084fc]/25 flex items-center justify-center">
                  <AwardIcon isHackathon={false} />
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#ec4899]/20 border border-[#f472b6]/25 flex items-center justify-center">
                  <AwardIcon isHackathon={true} />
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-white">
                {activeFilter === "hackathon"
                  ? "No hackathon certificates added yet"
                  : activeFilter === "certificate"
                  ? "No certificates added yet"
                  : "Certificates & hackathon awards coming soon"}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#aaa6c3] max-w-lg mx-auto">
                Add new entries in{" "}
                <code className="text-white-50">src/constants/index.js</code> under{" "}
                <code className="text-white-50">certificates</code> and place images in{" "}
                <code className="text-white-50">public/images/certificates/</code>.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCertificates.map((item, index) => {
              const isHackathon = item.type === "hackathon";
              return (
                <motion.article
                  key={`${activeFilter}-${item.title}-${index}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className={`group rounded-2xl p-[1px] bg-gradient-to-br ${
                    isHackathon
                      ? "from-[#ec4899]/55 via-white/10 to-[#9933ff]/45"
                      : "from-[#9933ff]/55 via-white/10 to-[#7dd3fc]/40"
                  } hover:shadow-[0_16px_42px_rgba(153,51,255,0.22)] transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className="flex flex-col h-full rounded-2xl bg-gradient-to-br from-[#1b1230]/90 via-[#131022]/90 to-[#181226]/90 backdrop-blur-md overflow-hidden">
                    {item.image ? (
                      <button
                        type="button"
                        onClick={() => setPreviewItem(item)}
                        className="w-full h-44 bg-[#120d1f] overflow-hidden cursor-zoom-in border-b border-white/10"
                        aria-label={`Preview ${item.title}`}
                      >
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
                        />
                      </button>
                    ) : (
                      <div className="w-full h-24 px-5 flex items-center justify-between bg-gradient-to-br from-[#231542] to-[#131022] border-b border-white/10">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                            isHackathon ? "bg-[#ec4899]/20" : "bg-[#9933ff]/20"
                          }`}
                        >
                          <AwardIcon isHackathon={isHackathon} />
                        </div>
                        <span
                          className={`text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                            isHackathon
                              ? "bg-[#ec4899]/20 text-[#f9a8d4]"
                              : "bg-[#9933ff]/20 text-[#d8b4fe]"
                          }`}
                        >
                          {isHackathon ? "Hackathon" : "Certificate"}
                        </span>
                      </div>
                    )}

                    <div className="p-4 flex-1 flex flex-col">
                      {item.image && (
                        <span
                          className={`w-fit mb-2 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                            isHackathon
                              ? "bg-[#ec4899]/15 border-[#f472b6]/30 text-[#f9a8d4]"
                              : "bg-[#9933ff]/15 border-[#c084fc]/30 text-[#d8b4fe]"
                          }`}
                        >
                          {isHackathon ? "Hackathon" : "Certificate"}
                        </span>
                      )}

                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug group-hover:text-[#e9d5ff] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-[#839CB5]">
                        {item.issuer}
                        {item.date ? ` · ${item.date}` : ""}
                      </p>

                      {item.description && (
                        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#aaa6c3] line-clamp-3">
                          {item.description}
                        </p>
                      )}

                      {item.skills && item.skills.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {item.skills.map((skill) => (
                            <span
                              key={skill}
                              className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-white-50"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}

                      {item.credentialUrl && (
                        <div className="mt-auto pt-3.5">
                          <a
                            href={item.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c084fc] hover:text-white transition-colors"
                          >
                            View Credential →
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Image Lightbox */}
      {previewItem && previewItem.image && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
          onClick={() => setPreviewItem(null)}
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
        >
          <div
            className="relative max-w-4xl w-full rounded-2xl p-[1px] bg-gradient-to-br from-[#9933ff]/60 via-white/15 to-[#ec4899]/50 shadow-[0_24px_80px_rgba(153,51,255,0.28)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rounded-2xl bg-gradient-to-br from-[#1b1230] via-[#131022] to-[#181226] p-3 sm:p-4">
              <div className="flex items-center justify-between gap-4 pb-3 px-1">
                <p className="text-sm sm:text-base font-semibold text-white truncate">
                  {previewItem.title}
                </p>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close preview"
                  className="w-8 h-8 rounded-lg border border-white/15 bg-white/[0.04] text-white-50 hover:text-white hover:bg-white/10 flex items-center justify-center flex-shrink-0 cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <img
                src={previewItem.image}
                alt={previewItem.title}
                className="w-full max-h-[75vh] object-contain rounded-lg bg-[#0d0a17]"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
