const skillCategories = [
  { title: "Programming Languages", skills: ["C", "C++", "Java"] },
  { title: "Web Technologies", skills: ["HTML", "CSS"] },
  { title: "Office Tools", skills: ["MS Office"] },
  { title: "Areas of Interest", skills: ["Artificial Intelligence", "Machine Learning", "Web Development", "Cybersecurity", "Problem Solving"] },
];

export default function SkillsSection({ onClose, isMobile }) {
  return (
    <div className={`z-20 pointer-events-auto ${isMobile ? "relative flex w-full justify-center px-5 py-24" : "absolute inset-0 flex items-center justify-start px-10 py-20"}`}>
      <div className={`relative ${isMobile ? "w-full max-w-md" : "max-w-2xl flex-1"}`}>
        <div className="glass-panel relative space-y-7 p-6 text-white md:p-8">
          {!isMobile && onClose && <button onClick={onClose} className="absolute right-5 top-4 text-3xl text-white/70 transition hover:text-red-400" aria-label="Close">×</button>}
          <p className="text-xs uppercase tracking-[0.35em] text-red-400">What I work with</p><h2 className="text-3xl font-bold md:text-4xl">Skills<span className="text-red-500">.</span></h2>
          {skillCategories.map((category) => <div key={category.title} className="space-y-3"><h3 className="text-lg font-semibold text-red-400">{category.title}</h3><div className="flex flex-wrap gap-2">{category.skills.map((skill, i) => <span key={skill} className="skill-chip" style={{ animationDelay: `${i * 0.12}s` }}>{skill}</span>)}</div></div>)}
          <p className="text-xs text-white/45">Skills listed reflect the experience and training in my current resume.</p>
        </div>
      </div>
      {!isMobile && <div className="flex-1" />}
    </div>
  );
}
