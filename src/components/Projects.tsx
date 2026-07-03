import { useState } from "react";
import emsPhoto from "../assets/EMS management system.png";
import habitTracket from "../assets/Habit tracker.png";
import frontDesign from "../assets/discoverDesign.png"


interface Project {
  tag: string;
  title: string;
  desc: string;
  stack: string[];
  image: string;
  gradient: string;
  accent: string;
  year: string;
  liveUrl: string;
  gitUrl: string;
  challenges: string;
  improvements: string;
}

export default function Projects() {
  const [selectedProj, setSelectedProj] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      tag: "Full-Stack Web App",
      title: "Employment Management System (EMS)",
      desc: "A robust administrative dashboard for employee profiling, performance review logs, permission scoping, and shift scheduling.",
      stack: ["React.js", "Node.js", "Express", "MongoDB", "Tailwind CSS", "REST API"],
      image: emsPhoto,
      gradient: "from-violet-500/20 via-purple-500/10 to-transparent",
      accent: "#8b5cf6",
      year: "2024",
      liveUrl: "https://spectacular-sable-b04bd8.netlify.app/",
      gitUrl: "https://github.com/dhaipayannaha/TODO-CLIENT.git",
      challenges: "Building the task management logic while keeping the UI responsive and intuitive was the biggest challenge. Managing task creation, updates, deletion, and filtering without unnecessary re-renders required careful state management. Ensuring data persistence across page refreshes also needed a reliable storage solution.",
      improvements: "The application is designed with reusable components and a modular architecture, making it easy to add new features. It can be scaled by integrating a backend API, user authentication, and a database to support multiple users and larger datasets without major architectural changes.",
    },
    {
      tag: "Frontend Application",
      title: "Habit tracker",
      desc: "A gamified learning platform featuring timed questions, categories, score counters, dynamic results, and animated feedback.",
      stack: ["React.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Context API"],
      image: habitTracket,
      gradient: "from-amber-500/20 via-orange-500/10 to-transparent",
      accent: "#f59e0b",
      year: "2024",
      liveUrl: "https://glittery-faun-422aaa.netlify.app/",
      gitUrl: "https://github.com/dhaipayannaha/HABIT-CLIENT.git",
      challenges: "Designing a habit tracking system that accurately records daily progress while keeping the interface simple was a key challenge. Managing habit completion, streak calculations, and persistent data required careful state management and efficient storage handling.",
      improvements: "The application is built with reusable components and can be scaled by integrating a backend API and database. This enables support for multiple users, real-time synchronization across devices, and efficient handling of larger amounts of habit data.",
    },
    {
      tag: "Creative UI/UX Design",
      title: "Creative Frontend Designs Showcase",
      desc: "A library of hand-crafted micro-interactions, responsive grid experiments, custom layout engines, and vibrant dark-mode dashboards.",
      stack: ["HTML5", "CSS3", "JavaScript", "GSAP Animations", "CSS Grid/Flexbox"],
      image: frontDesign,
      gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
      accent: "#10b981",
      year: "2025",
      liveUrl: "https://chimerical-fox-b39302.netlify.app/",
      gitUrl: "https://github.com/dhaipayannaha/discoverDesign.git",
      challenges: "Handling cross-browser layout disparities, solving GPU rendering lag during high-frequency scroll animations, and maintaining accessiblity metrics for interactive components.",
      improvements: "Refactor standard structures into a reusable React component library and publish on npm.",
    },
  ];

  return (
    <section id="works" className="bg-[#fafafa] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#8ea10f] mb-3">
              SELECTED WORKS
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#041334] tracking-tight leading-tight max-w-md">
              Projects that<br />ship and scale.
            </h2>
          </div>
          <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
            Take a look at three of my featured systems built from scratch with complete client repositories.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              onClick={() => setSelectedProj(p)}
              className="group relative bg-white rounded-2xl border border-gray-150 overflow-hidden hover:border-gray-300 hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col h-full"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.03)" }}
            >
              {/* Image Frame */}
              <div className="h-48 w-full overflow-hidden bg-gray-100 relative">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${p.gradient} opacity-0 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none z-10`}
                />
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Accent bar */}
              <div
                className="h-[3px] w-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                style={{ background: p.accent }}
              />

              <div className="p-6 flex-1 flex flex-col">
                {/* Meta details */}
                <div className="flex items-center justify-between mb-4">
                  <span
                    className="text-[9px] font-bold tracking-[0.18em] uppercase px-2.5 py-0.5 rounded-full"
                    style={{
                      background: `${p.accent}14`,
                      color: p.accent,
                    }}
                  >
                    {p.tag}
                  </span>
                  <span className="text-[11px] text-gray-300 font-semibold">{p.year}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-extrabold text-[#041334] mb-2.5 leading-snug group-hover:text-[#8ea10f] transition-colors">
                  {p.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-gray-400 leading-relaxed mb-6 flex-1">
                  {p.desc}
                </p>

                {/* Bottom Trigger */}
                <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-[11px] font-extrabold tracking-wider text-[#041334]/80 inline-flex items-center gap-1">
                    View Details
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3 h-3 text-[#8ea10f] transform group-hover:translate-x-0.5 transition-transform">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                  </span>
                  <div className="flex gap-1.5">
                    {p.stack.slice(0, 3).map((s) => (
                      <span key={s} className="text-[9px] bg-gray-50 border border-gray-100 text-gray-400 px-1.5 py-0.5 rounded font-semibold">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── DETAILS MODAL OVERLAY ── */}
        {selectedProj && (
          <div className="fixed inset-0 bg-[#041334]/50 backdrop-blur-sm z-[999] flex items-center justify-center p-4">
            {/* Modal Body */}
            <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-100 relative animate-in fade-in zoom-in-95 duration-200">

              {/* Header Image */}
              <div className="h-56 w-full relative">
                <img
                  src={selectedProj.image}
                  alt={selectedProj.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedProj(null)}
                  className="absolute top-4 right-4 bg-white/80 hover:bg-white text-[#041334] w-8 h-8 rounded-full flex items-center justify-center border border-gray-100 shadow-md transition-all cursor-pointer"
                  aria-label="Close modal"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Modal Contents */}
              <div className="p-8">
                {/* Badge Row */}
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full"
                    style={{
                      background: `${selectedProj.accent}14`,
                      color: selectedProj.accent,
                    }}
                  >
                    {selectedProj.tag}
                  </span>
                  <span className="text-xs text-gray-400 font-semibold">{selectedProj.year}</span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-black text-[#041334] mb-4">{selectedProj.title}</h3>

                {/* Description */}
                <p className="text-sm text-gray-500 leading-relaxed mb-6">{selectedProj.desc}</p>

                {/* Tech stack */}
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-[#041334]/60 uppercase tracking-widest mb-3">Technology Stack Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProj.stack.map((s) => (
                      <span key={s} className="text-xs font-semibold bg-gray-50 border border-gray-100 text-gray-600 px-3 py-1.5 rounded-lg">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Two Column details: Challenges & Futures */}
                <div className="grid sm:grid-cols-2 gap-6 mb-8 pt-6 border-t border-gray-100">
                  <div>
                    <h4 className="text-xs font-bold text-red-500 uppercase tracking-widest mb-2 inline-flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                      </svg>
                      Challenges Faced:
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{selectedProj.challenges}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-2 inline-flex items-center gap-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                      </svg>
                      Future Plans & Scale:
                    </h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{selectedProj.improvements}</p>
                  </div>
                </div>

                {/* External Action Links */}
                <div className="flex gap-4 pt-6 border-t border-gray-150">
                  <a
                    href={selectedProj.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#041334] hover:bg-[#0a2050] text-white text-sm font-bold rounded-xl shadow-lg transition-all text-center"
                  >
                    Live Demo
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>
                  </a>
                  <a
                    href={selectedProj.gitUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 border border-gray-200 hover:border-gray-300 text-gray-600 hover:text-[#041334] text-sm font-semibold rounded-xl transition-all text-center"
                  >
                    GitHub Client Repo
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
