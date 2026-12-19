import { useEffect, useMemo, useState } from "react";

const ACTIONS = [
  { label: "Home", section: "Navigate", href: "#hero", hint: "Top of page" },
  { label: "About Me", section: "Navigate", href: "#about", hint: "Overview & services" },
  { label: "Work Experience", section: "Navigate", href: "#experience", hint: "Raras Technologies" },
  { label: "Education & Studies", section: "Navigate", href: "#studies", hint: "Addis Ababa University" },
  { label: "Projects", section: "Navigate", href: "#projects", hint: "Featured work" },
  { label: "Tech Stack", section: "Navigate", href: "#skills", hint: "3D skills & tools" },
  { label: "Certificates", section: "Navigate", href: "#certificates", hint: "Awards & hackathons" },
  { label: "Contact Form", section: "Navigate", href: "#contact", hint: "Send a message" },
  { label: "Toggle Dark / Light Mode", section: "Theme", action: "toggle-theme", hint: "Switch appearance" },
];

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ACTIONS;
    return ACTIONS.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.section.toLowerCase().includes(q)
    );
  }, [query]);

  const handleSelect = (action) => {
    setOpen(false);
    setQuery("");
    if (action.action === "toggle-theme") {
      window.dispatchEvent(new Event("toggle-theme"));
      return;
    }
    if (action.external) {
      window.open(action.href, "_blank", "noopener,noreferrer");
      return;
    }
    const target = document.querySelector(action.href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg rounded-2xl p-[1px] bg-gradient-to-br from-[#9933ff]/60 via-white/15 to-[#ec4899]/50 shadow-[0_24px_80px_rgba(153,51,255,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rounded-2xl bg-[#120d21]/95 backdrop-blur-xl overflow-hidden">
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
            <span className="text-[#c084fc] text-sm font-mono">⌘K</span>
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Jump to section or connect..."
              className="w-full bg-transparent text-sm sm:text-base text-white placeholder:text-[#839CB5] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-xs px-2 py-0.5 rounded bg-white/10 text-[#aaa6c3] hover:text-white cursor-pointer"
            >
              ESC
            </button>
          </div>

          <ul className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <li className="px-3 py-6 text-center text-sm text-[#839CB5]">
                No matching sections found.
              </li>
            ) : (
              filtered.map((action) => (
                <li key={action.label}>
                  <button
                    type="button"
                    onClick={() => handleSelect(action)}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left hover:bg-white/[0.07] transition-colors cursor-pointer group"
                  >
                    <div>
                      <span className="text-sm font-medium text-white group-hover:text-[#e9d5ff]">
                        {action.label}
                      </span>
                      <span className="ml-2 text-xs text-[#839CB5]">
                        {action.hint}
                      </span>
                    </div>
                    <span className="text-[11px] uppercase tracking-wider text-[#c084fc]/80">
                      {action.section}
                    </span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CommandPalette;

