const projects = [
  {
    number: "01",
    title: "Anti-Ransomware Zero-Day File Sentinel",
    status: "Project in development",
    description: "A C++-based cybersecurity project designed to monitor file-system activity and identify suspicious behaviour associated with ransomware attacks.",
    tech: ["C++", "Cybersecurity", "File-System Monitoring"],
  },
  {
    number: "02",
    title: "SATORI – Personal Storytelling",
    status: "Portfolio activity",
    description: "A personal storytelling activity featuring an embedded video and a short reflection on the key learning outcome.",
    tech: ["Storytelling", "Presentation", "Communication"],
  },
];

export default function ProjectsSection({ onClose, isMobile }) {
  return (
    <div className={`z-20 pointer-events-auto ${isMobile ? "relative flex w-full justify-center px-5 py-24" : "absolute inset-0 flex items-start justify-start px-10 py-20"}`}>
      <div className={`relative ${isMobile ? "w-full max-w-md" : "max-w-2xl flex-1"}`}>
        {!isMobile && onClose && <button onClick={onClose} className="absolute right-0 top-0 text-3xl text-white/70 transition hover:text-red-400" aria-label="Close">×</button>}
        <p className="text-xs uppercase tracking-[0.35em] text-red-400">Selected work & activities</p>
        <h2 className="mb-7 mt-2 text-3xl font-bold text-white md:text-4xl">Projects<span className="text-red-500">.</span></h2>
        <div className="space-y-5">
          {projects.map((project) => <article key={project.number} className="project-card">
            <div className="flex items-start justify-between gap-4"><span className="text-sm font-semibold tracking-widest text-red-400">{project.number}</span><span className="rounded-full border border-red-400/30 bg-red-500/10 px-3 py-1 text-[10px] uppercase tracking-wider text-red-300">{project.status}</span></div>
            <h3 className="mt-3 text-xl font-semibold text-white md:text-2xl">{project.title}</h3>
            <p className="mt-3 text-sm leading-6 text-white/70">{project.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">{project.tech.map((tech) => <span key={tech} className="tech-chip">{tech}</span>)}</div>
          </article>)}
        </div>
        <p className="mt-5 text-xs text-white/45">More project details and demos can be added as they become available.</p>
      </div>
      {!isMobile && <div className="flex-1" />}
    </div>
  );
}
