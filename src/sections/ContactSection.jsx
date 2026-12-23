import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

export default function ContactSection({ onClose, isMobile }) {
  return (
    <div className={`z-20 pointer-events-auto ${isMobile ? "relative flex w-full justify-center px-5 py-24" : "absolute inset-0 flex items-center justify-start px-10 py-20"}`}>
      <div className={`glass-panel relative text-white ${isMobile ? "w-full max-w-md p-6" : "max-w-xl flex-1 p-9"}`}>
        {!isMobile && onClose && <button onClick={onClose} className="absolute right-5 top-4 text-3xl text-white/70 transition hover:text-red-400" aria-label="Close">×</button>}
        <p className="text-xs uppercase tracking-[0.35em] text-red-400">Have an idea?</p><h2 className="mt-2 text-3xl font-bold md:text-4xl">Let&apos;s Connect<span className="text-red-500">.</span></h2>
        <p className="mt-4 leading-7 text-white/70">I&apos;m interested in learning, collaborating and exploring opportunities related to programming, web development and AI/ML.</p>
        <a className="portfolio-primary-btn mt-7 inline-flex" href="mailto:thangapandi062008@gmail.com">Send me an email <span>↗</span></a>
        <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
          <a href="mailto:thangapandi062008@gmail.com" className="contact-link"><FaEnvelope className="text-red-400" /> thangapandi062008@gmail.com</a>
          <a href="tel:+919865769569" className="contact-link"><span className="text-red-400">☎</span> +91 9865769569</a>
          <div className="flex gap-5 pt-2 text-2xl"><a aria-label="LinkedIn" href="https://www.linkedin.com/in/thangapandi-s-233370380" target="_blank" rel="noreferrer" className="social-icon"><FaLinkedin /></a><a aria-label="GitHub" href="https://github.com/thangapandi2008-pandi" target="_blank" rel="noreferrer" className="social-icon"><FaGithub /></a></div>
        </div>
      </div>
      {!isMobile && <div className="flex-1" />}
    </div>
  );
}
