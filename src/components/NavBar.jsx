import { useState, useEffect } from 'react';
import { navLinks } from '../constants/index.js';
import close from '../assets/close.svg';
import menu from '../assets/menu.svg';
import logo from '/images/logos/My_logo.png'; // Import logo

const NavItems = ({ onClick = () => {} }) => (
  <ul className="nav-ul">
    {navLinks.map((item) => (
      <li key={item.id} className="nav-li">
        <a href={item.href} className="nav-li_a" onClick={onClick}>
          {item.name}
        </a>
      </li>
    ))}
  </ul>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Close menu on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isOpen]); // Re-run effect if isOpen changes

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#090612]/80 backdrop-blur-md border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center py-4 mx-auto">
          <a href="#hero" className="flex-shrink-0 text-neutral-400 font-bold text-xl hover:text-white transition-colors">
            <img src={logo} alt="Blen | Nigussie Logo" className="w-16 md:w-20 h-auto" />
          </a>

          <div className="flex items-center gap-3 md:hidden">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-white/15 bg-white/[0.05] text-xs text-[#c084fc] font-mono cursor-pointer"
              aria-label="Quick Jump"
            >
              ⌘K
            </button>
            <button
              onClick={toggleMenu}
              className="text-neutral-400 hover:text-white focus:outline-none flex cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              <img
                src={isOpen ? close : menu}
                alt={isOpen ? 'Close menu' : 'Open menu'}
                className="w-6 h-6"
              />
            </button>
          </div>

          <nav className="md:flex hidden items-center gap-4 lg:gap-6">
            <NavItems />
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-command-palette'))}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#c084fc]/30 bg-[#9933ff]/10 hover:bg-[#9933ff]/20 text-xs text-[#e9d5ff] hover:text-white transition-colors cursor-pointer whitespace-nowrap flex-shrink-0"
              title="Quick jump (Ctrl+K)"
            >
              <span>Quick Jump</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-white/10 text-[#c084fc] font-mono">
                Ctrl K
              </kbd>
            </button>
          </nav>
        </div>
      </div>

      <div
        className={`nav-sidebar transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } overflow-hidden md:hidden`}
      >
        <nav className="p-5">
          <NavItems onClick={closeMenu} />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;