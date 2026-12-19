import React from "react";
import { motion } from "framer-motion";
import { expCards, studyCards } from "../constants";

const CARD_ACCENTS = [
  "from-[#9933ff]/55 via-white/10 to-[#ec4899]/45",
  "from-[#7dd3fc]/45 via-white/10 to-[#9933ff]/50",
  "from-[#c084fc]/50 via-white/10 to-[#7dd3fc]/40",
];

const ExperienceTimeline = ({ cards, showCurrentBadge = false }) => (
  <div className="mt-14 flex flex-col gap-10 md:gap-12">
    {cards.map((card, index) => {
      const accent = CARD_ACCENTS[index % CARD_ACCENTS.length];
      const isCurrent = card.date.toLowerCase().includes("present");

      return (
        <motion.div
          key={`${card.company}-${card.title}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, delay: index * 0.08 }}
          className="flex flex-col md:flex-row gap-6 md:gap-8 items-stretch"
        >
          {/* Left summary card */}
          <div className="w-full md:w-[36%] flex">
            <div
              className={`w-full rounded-2xl p-[1px] bg-gradient-to-br ${accent} hover:shadow-[0_14px_40px_rgba(153,51,255,0.2)] transition-all duration-300`}
            >
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#1b1230]/90 via-[#131022]/90 to-[#181226]/90 backdrop-blur-md p-6 flex flex-col justify-center gap-6">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-medium text-[#c084fc] uppercase tracking-wider">
                      {card.company}
                    </span>
                    {showCurrentBadge && index === 0 && isCurrent && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-400/25">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        Current
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-xl md:text-2xl text-white leading-snug">
                    {card.title}
                  </h3>
                  {card.content && (
                    <p className="mt-2 text-sm text-[#aaa6c3]">
                      {card.content}
                    </p>
                  )}
                </div>

                {card.badges?.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                    {card.badges.map((badge) => (
                      <div
                        key={badge.label}
                        className="flex items-center gap-2 pr-3 pl-1.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/10"
                      >
                        <img
                          src={badge.src}
                          alt={badge.label}
                          className="w-8 h-8 object-contain"
                        />
                        <span className="text-xs font-medium text-[#e9d5ff]">
                          {badge.label}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <img
                    src={card.imgPath}
                    alt={`${card.company} logo`}
                    className={
                      card.lightLogo
                        ? "h-12 md:h-14 w-auto max-w-[180px] object-contain self-start bg-white rounded-lg px-2.5 py-1.5 shadow-sm"
                        : "w-12 h-12 md:w-14 md:h-14 object-contain"
                    }
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right timeline + details */}
          <div className="w-full md:w-[64%] flex items-stretch gap-4 md:gap-5">
            {/* Timeline column: logo cleanly above vertical line */}
            <div className="flex flex-col items-center flex-shrink-0">
              <div
                className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center border border-[#c084fc]/35 shadow-[0_0_20px_rgba(153,51,255,0.2)] overflow-hidden z-10 flex-shrink-0 ${
                  card.lightLogo
                    ? "bg-white p-2"
                    : "bg-gradient-to-br from-[#23163f] to-[#141024] p-2.5"
                }`}
              >
                <img
                  src={card.logoPath}
                  alt={`${card.company} icon`}
                  className="w-full h-full object-contain"
                />
              </div>
              {index < cards.length - 1 ? (
                <div className="w-0.5 flex-1 min-h-[2rem] mt-2.5 bg-gradient-to-b from-[#c084fc] via-[#7dd3fc]/70 to-[#9933ff]/30 rounded-full" />
              ) : (
                <div className="w-0.5 flex-1 min-h-[1rem] mt-2.5 bg-gradient-to-b from-[#c084fc]/60 to-transparent rounded-full" />
              )}
            </div>

            {/* Details glass panel */}
            <div className="flex-1 rounded-2xl p-[1px] bg-gradient-to-br from-white/15 via-white/[0.06] to-[#9933ff]/25">
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#1b1230]/80 via-[#131022]/80 to-[#181226]/80 backdrop-blur-md p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-medium bg-[#9933ff]/15 border border-[#c084fc]/30 text-[#e9d5ff]">
                    🗓️ {card.date}
                  </span>
                  <span className="text-[#839CB5] italic text-sm font-medium">
                    {card.company}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#aaa6c3]">
                  {card.responsibilities.map((responsibility, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#c084fc] flex-shrink-0" />
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>

                {card.courses?.length > 0 && (
                  <div className="mt-5 pt-4 border-t border-white/10">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#839CB5] mb-2.5">
                      Courses &amp; Focus Areas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {card.courses.map((course) => (
                        <span
                          key={course}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-white/[0.05] border border-[#c084fc]/25 text-[#e9d5ff]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      );
    })}
  </div>
);

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative px-6 md:px-12 lg:px-16 py-12 md:py-16 scroll-mt-10 overflow-hidden"
    >
      {/* Subtle matching ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute top-20 left-0 w-[26rem] h-[26rem] rounded-full bg-[#9933ff]/12 blur-[130px]" />
        <div className="absolute bottom-10 right-0 w-[24rem] h-[24rem] rounded-full bg-[#38bdf8]/10 blur-[120px]" />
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
            <span>What I Have Done So Far</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Work{" "}
            <span className="bg-gradient-to-r from-[#c084fc] via-[#9933ff] to-[#f472b6] bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
        </motion.div>

        <ExperienceTimeline cards={expCards} showCurrentBadge />

        <motion.div
          id="studies"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mt-20 md:mt-24 scroll-mt-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.04] backdrop-blur-sm text-xs sm:text-sm text-white-50 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#7dd3fc]" />
            <span>Student at Addis Ababa University</span>
          </div>

          <h2 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Education &amp;{" "}
            <span className="bg-gradient-to-r from-[#7dd3fc] via-[#c084fc] to-[#f472b6] bg-clip-text text-transparent">
              Studies
            </span>
          </h2>
        </motion.div>

        <ExperienceTimeline cards={studyCards} />
      </div>
    </section>
  );
};

export default Experience;
