import { FlipWords } from "./FlipWords";
import { motion } from "motion/react";

const HeroText = () => {
  const words = ["C++", "AI / ML", "Web Development"];
  const variants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="hero-wrap relative z-10 mt-20 text-center md:mt-36 md:text-left">
      <div className="hidden flex-col md:flex c-space">
        <img src="/thangapandi-profile.webp" alt="Thangapandi S" className="hero-desktop-avatar" />
        <motion.p className="mb-3 text-sm uppercase tracking-[0.45em] text-red-400" variants={variants} initial="hidden" animate="visible" transition={{ delay: 0.7 }}>
          AI & Machine Learning Student
        </motion.p>
        <motion.h1 className="text-5xl font-semibold text-white lg:text-7xl" variants={variants} initial="hidden" animate="visible" transition={{ delay: 0.9 }}>
          Hi, I&apos;m <span className="text-red-500">Thangapandi.</span>
        </motion.h1>
        <motion.p className="mt-5 max-w-2xl text-2xl text-neutral-300 lg:text-4xl" variants={variants} initial="hidden" animate="visible" transition={{ delay: 1.1 }}>
          I&apos;m exploring ideas through
        </motion.p>
        <motion.div variants={variants} initial="hidden" animate="visible" transition={{ delay: 1.3 }}>
          <FlipWords words={words} className="font-black text-red-500 text-6xl lg:text-8xl" />
        </motion.div>
        <motion.p className="mt-5 max-w-xl text-base leading-7 text-neutral-300" variants={variants} initial="hidden" animate="visible" transition={{ delay: 1.5 }}>
          Second-year B.E. CSE (AI & ML) student at Ramco Institute of Technology, interested in programming, cybersecurity and building for the web.
        </motion.p>
        <motion.div className="mt-8 flex flex-wrap gap-4" variants={variants} initial="hidden" animate="visible" transition={{ delay: 1.7 }}>
          <a className="portfolio-primary-btn" href="/Thangapandi_S_Resume.pdf" download>Download Resume <span>↗</span></a>
          <a className="portfolio-outline-btn" href="mailto:thangapandi062008@gmail.com">Let&apos;s Connect</a>
        </motion.div>
      </div>

      <div className="flex flex-col items-center space-y-5 px-4 md:hidden">
        <img src="/thangapandi-profile.webp" alt="Thangapandi S" className="hero-avatar" />
        <p className="text-xs uppercase tracking-[0.3em] text-red-400">AI & Machine Learning Student</p>
        <h1 className="text-4xl font-semibold text-white">Hi, I&apos;m <span className="text-red-500">Thangapandi.</span></h1>
        <p className="text-lg text-neutral-300">I&apos;m exploring ideas through</p>
        <FlipWords words={words} className="font-black text-red-500 text-4xl" />
        <p className="max-w-sm text-sm leading-6 text-neutral-300">Second-year B.E. CSE (AI & ML) student at Ramco Institute of Technology.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a className="portfolio-primary-btn" href="/Thangapandi_S_Resume.pdf" download>Download Resume ↗</a>
          <a className="portfolio-outline-btn" href="mailto:thangapandi062008@gmail.com">Contact</a>
        </div>
      </div>
    </div>
  );
};

export default HeroText;
