export default function AboutSection({ onClose, isMobile }) {
  return (
    <div className={`z-20 pointer-events-auto ${isMobile ? "relative flex w-full justify-center px-5 py-24" : "absolute inset-0 flex items-center justify-start px-10 py-24"}`}>
      <div className={`glass-panel relative text-white ${isMobile ? "w-full max-w-md p-6" : "max-w-2xl p-9"}`}>
        {!isMobile && onClose && <button onClick={onClose} className="absolute right-6 top-5 text-2xl text-white/70 transition hover:text-red-400" aria-label="Close">×</button>}
        <div className="mb-6 flex items-center gap-5">
          <img src="/thangapandi-profile.webp" alt="Thangapandi S" className="about-avatar" />
          <div><p className="text-xs uppercase tracking-[0.3em] text-red-400">A little about me</p><h2 className="mt-1 text-3xl font-bold md:text-4xl">About Me</h2><p className="mt-1 text-sm text-white/60">CSE (AI & ML) · RIT</p></div>
        </div>
        <p className="leading-7 text-white/85">I&apos;m Thangapandi S, a second-year B.E. Artificial Intelligence and Machine Learning student at Ramco Institute of Technology. I have a foundation in C, C++ and Java, and I&apos;m interested in programming, web development, artificial intelligence and machine learning.</p>
        <p className="mt-4 leading-7 text-white/75">I completed a two-week HTML and CSS internship at Brassy Technologies Pvt. Ltd. I have also taken part in a Capture the Flag challenge, technical workshops, academic quizzes and student competitions. I enjoy learning by building, experimenting and collaborating.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="stat-tile"><strong>6.99 / 10</strong><span>Current CGPA · up to Sem 3</span></div>
          <div className="stat-tile"><strong>2025 – Present</strong><span>B.E. · Ramco Institute of Technology</span></div>
        </div>
        <a href="/Thangapandi_S_Resume.pdf" download className="portfolio-primary-btn mt-7 inline-flex">Download Resume <span>↗</span></a>
      </div>
      {!isMobile && <div className="flex-1" />}
    </div>
  );
}
