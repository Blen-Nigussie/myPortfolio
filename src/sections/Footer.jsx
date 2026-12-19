import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#090612]/80 backdrop-blur-md px-6 md:px-12 lg:px-16 py-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 items-center text-white-50">
        <div className="flex flex-col justify-center">
          <p className="text-center md:text-start text-sm text-[#839CB5]">
            Built with React &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          {socialImgs.map((socialImg, index) => {
            const hasLink = Boolean(socialImg.link);
            const iconClass =
              "footer-social-btn w-10 h-10 rounded-xl border border-white/10 bg-[#181228]/90 hover:border-[#c084fc]/50 hover:bg-[#9933ff]/20 flex items-center justify-center transition-all";

            return hasLink ? (
              <a
                key={index}
                href={socialImg.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={socialImg.name}
                className={iconClass}
              >
                <img
                  src={socialImg.imgPath}
                  alt={socialImg.name}
                  className="w-5 h-5 object-contain"
                />
              </a>
            ) : (
              <div
                key={index}
                className={`${iconClass} opacity-60`}
                title={`${socialImg.name} (link coming soon)`}
              >
                <img
                  src={socialImg.imgPath}
                  alt={socialImg.name}
                  className="w-5 h-5 object-contain"
                />
              </div>
            );
          })}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-center md:text-end text-sm text-[#839CB5]">
            © {new Date().getFullYear()} Blen Nigussie. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
