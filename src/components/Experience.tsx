export default function Experience() {
  const experiences = [
    {
      role: "Full-Stack Developer Intern",
      company: "Aerial View",
      url: "https://aerialview6.com/",
      period: "6 Months",
      location: "Remote / Hybrid",
      description:
        "Collaborated with a cross-functional development team to build, optimize, and deploy high-performance administrative and enterprise-level web applications.",
      projects: [
        {
          name: "Employee Management System (EMS)",
          details: "Designed and built modules for workforce tracking, role-based permissions, profile management, and interactive performance reports.",
        },
        {
          name: "School Management System",
          details: "Created secure portals for student records, enrollment processes, course scheduling, and teacher-parent grading dashboards.",
        },
        {
          name: "Hospital Management Platform",
          details: "Developed features for patient check-ins, medical records tracking, doctor schedules, and real-time appointment booking.",
        },
      ],
      tech: ["React.js", "Node.js", "Express", "MongoDB/SQL", "Tailwind CSS", "Git"],
    },
  ];

  return (
    <section id="experience" className="bg-[#fafafa] py-28 px-6 border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-20">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#8ea10f] mb-3">
              WORK HISTORY
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#041334] tracking-tight leading-tight">
              Professional<br />experience.
            </h2>
          </div>
          <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
            Building software with teams, shipping real projects under production constraints.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto pl-6 sm:pl-8 before:absolute before:top-0 before:bottom-0 before:left-0 before:w-0.5 before:bg-gradient-to-b before:from-[#8ea10f] before:via-gray-200 before:to-transparent">
          {experiences.map((exp, idx) => (
            <div key={exp.company} className="relative mb-16 last:mb-0 group">
              {/* Timeline dot */}
              <div className="absolute -left-[30px] sm:-left-[38px] top-1.5 w-4 h-4 rounded-full bg-white border-4 border-[#8ea10f] group-hover:scale-125 transition-transform duration-300 shadow-sm" />

              <div className="bg-white rounded-2xl border border-gray-100 p-8 hover:border-gray-200 hover:shadow-xl transition-all duration-300">
                {/* Meta details */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#041334]">{exp.role}</h3>
                    <a
                      href={exp.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-[#8ea10f] hover:underline inline-flex items-center gap-1.5 mt-1"
                    >
                      {exp.company}
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-3.5 h-3.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5V6.75a4.5 4.5 0 1 1 9 0v3.75M3.75 21.75h16.5" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M18 10.5H6a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25h12a2.25 2.25 0 0 0 2.25-2.25v-6.75A2.25 2.25 0 0 0 18 10.5Z" />
                      </svg>
                    </a>
                  </div>
                  <div className="flex flex-col items-end text-right">
                    <span className="text-xs font-bold bg-[#041334]/5 text-[#041334] px-3.5 py-1.5 rounded-full">
                      {exp.period}
                    </span>
                    <span className="text-xs text-gray-400 mt-1.5">{exp.location}</span>
                  </div>
                </div>

                {/* Base Description */}
                <p className="text-sm text-gray-500 leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Projects Detail Grid */}
                <div className="space-y-4 mb-6">
                  <h4 className="text-xs font-bold text-[#041334]/60 uppercase tracking-widest">Key Projects Completed:</h4>
                  <div className="grid gap-3">
                    {exp.projects.map((proj) => (
                      <div key={proj.name} className="flex gap-3 items-start p-4 bg-gray-50 rounded-xl border border-gray-100/50 hover:bg-[#f8faf0] hover:border-[#e8edcc] transition-colors duration-200">
                        <div className="w-2 h-2 rounded-full bg-[#8ea10f] mt-1.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-[#041334]">{proj.name}</p>
                          <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{proj.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-50">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-semibold text-gray-500 bg-white border border-gray-150 px-2.5 py-1 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
