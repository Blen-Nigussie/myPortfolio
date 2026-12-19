import React from "react";
import { motion } from "framer-motion";

const ACCENTS = [
  "from-[#9933ff]/55 via-white/10 to-[#7dd3fc]/40",
  "from-[#7dd3fc]/45 via-white/10 to-[#9933ff]/50",
  "from-[#c084fc]/50 via-white/10 to-[#ec4899]/45",
  "from-[#ec4899]/45 via-white/10 to-[#9933ff]/50",
];

const ServiceCard = ({ index, title, description, icon }) => {
  const accent = ACCENTS[index % ACCENTS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className={`group relative rounded-2xl p-[1px] bg-gradient-to-br ${accent} hover:shadow-[0_14px_40px_rgba(153,51,255,0.22)] transition-all duration-300 hover:-translate-y-1`}
    >
      <div className="h-full rounded-2xl bg-gradient-to-br from-[#1b1230]/90 via-[#131022]/90 to-[#181226]/90 backdrop-blur-md p-6 flex flex-col gap-4">
        <div className="w-14 h-14 rounded-xl bg-white/[0.06] border border-white/10 group-hover:border-[#c084fc]/50 flex items-center justify-center transition-colors">
          <img
            src={icon}
            alt={title}
            className="w-9 h-9 object-contain"
          />
        </div>

        <div>
          <h3 className="text-white text-lg font-semibold leading-snug group-hover:text-[#e9d5ff] transition-colors">
            {title}
          </h3>
          {description && (
            <p className="mt-2 text-sm text-[#aaa6c3] leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
