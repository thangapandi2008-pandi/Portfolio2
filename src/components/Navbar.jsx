import { useState } from "react";
import { motion } from "motion/react";

function Navigation({ onNavigate, isMobile, closeMenu }) {
  const handleClick = (section) => {
    if (isMobile) {
      document.getElementById(section)?.scrollIntoView({ behavior: "smooth" });
    } else {
      onNavigate(section);
    }
    closeMenu();
  };

  return (
    <ul className="nav-ul flex flex-col gap-4 sm:flex-row sm:gap-7">
      {["About", "Projects", "Skills", "Contact"].map((section) => (
        <li className="nav-li" key={section}>
          <button className="nav-link text-white/80 transition-colors hover:text-red-400" onClick={() => handleClick(section)}>{section}</button>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar({ onNavigate, isMobile }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="fixed inset-x-0 z-30 w-full border-b border-white/10 bg-[#050505]/65 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="flex items-center justify-between py-4">
          <a href="/" className="text-xl font-bold tracking-wide text-white">THANGA<span className="text-red-500">.</span></a>
          <button onClick={() => setIsOpen(!isOpen)} className="flex text-neutral-300 hover:text-white sm:hidden" aria-label="Toggle menu">
            <img src={isOpen ? "/close.svg" : "/menu.svg"} className="h-6 w-6" alt="" />
          </button>
          <nav className="hidden sm:block"><Navigation onNavigate={onNavigate} isMobile={isMobile} closeMenu={() => setIsOpen(false)} /></nav>
        </div>
      </div>
      {isOpen && <motion.div className="border-t border-white/10 bg-black/95 text-center sm:hidden" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <nav className="py-4"><Navigation onNavigate={onNavigate} isMobile={true} closeMenu={() => setIsOpen(false)} /></nav>
      </motion.div>}
    </div>
  );
}
