import { useState, useEffect, useRef } from "react";

// ── Data ──────────────────────────────────────────────────────────────────────

const categories = [
  {
    id: "frontend",
    label: "Frontend",
    color: "#8ea10f",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0H3" />
      </svg>
    ),
    skills: [
      { name: "React / Next.js", level: 95, tag: "Expert" },
      { name: "TypeScript", level: 92, tag: "Expert" },
      { name: "CSS / Tailwind", level: 90, tag: "Expert" },
      { name: "HTML5 / Semantics", level: 95, tag: "Expert" },
      { name: "Framer Motion", level: 78, tag: "Advanced" },
      { name: "Vue.js", level: 65, tag: "Proficient" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    color: "#0a3d6e",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 0 1-3-3m3 3a3 3 0 1 0 0 6h13.5a3 3 0 1 0 0-6m-16.5-3a3 3 0 0 1 3-3h13.5a3 3 0 0 1 3 3m-19.5 0a4.5 4.5 0 0 1 .9-2.7L5.737 5.1a3.375 3.375 0 0 1 2.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 0 1 .9 2.7m0 0a3 3 0 0 1-3 3m0 3h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Zm-3 6h.008v.008h-.008v-.008Zm0-6h.008v.008h-.008v-.008Z" />
      </svg>
    ),
    skills: [
      { name: "Node.js / Express", level: 93, tag: "Expert" },
      { name: "Python / FastAPI", level: 88, tag: "Expert" },
      { name: "REST API Design", level: 95, tag: "Expert" },
      { name: "GraphQL", level: 80, tag: "Advanced" },
      { name: "WebSockets", level: 82, tag: "Advanced" },
      { name: "Go (Golang)", level: 60, tag: "Proficient" },
    ],
  },
  {
    id: "database",
    label: "Database",
    color: "#7c3aed",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125" />
      </svg>
    ),
    skills: [
      { name: "PostgreSQL", level: 90, tag: "Expert" },
      { name: "MongoDB", level: 85, tag: "Advanced" },
      { name: "Redis", level: 82, tag: "Advanced" },
      { name: "MySQL", level: 78, tag: "Advanced" },
      { name: "Prisma / Drizzle", level: 88, tag: "Expert" },
      { name: "Elasticsearch", level: 65, tag: "Proficient" },
    ],
  },
  {
    id: "devops",
    label: "Tools & DevOps",
    color: "#0891b2",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.8" stroke="currentColor" className="w-4 h-4">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17 17.25 21A2.652 2.652 0 0 0 21 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 1 1-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 0 0 4.486-6.336l-3.276 3.277a3.004 3.004 0 0 1-2.25-2.25l3.276-3.276a4.5 4.5 0 0 0-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085m-1.745 1.437L5.909 7.5H4.5L2.25 3.75l1.5-1.5L7.5 4.5v1.409l4.26 4.26m-1.745 1.437 1.745-1.437m6.615 8.206L15.75 15.75M4.867 19.125h.008v.008h-.008v-.008Z" />
      </svg>
    ),
    skills: [
      { name: "Docker / Kubernetes", level: 85, tag: "Advanced" },
      { name: "Git / GitHub Actions", level: 93, tag: "Expert" },
      { name: "AWS (EC2, S3, Lambda)", level: 82, tag: "Advanced" },
      { name: "Linux / Shell", level: 88, tag: "Expert" },
      { name: "CI/CD Pipelines", level: 85, tag: "Advanced" },
      { name: "Terraform", level: 68, tag: "Proficient" },
    ],
  },
];

// Tag → color mapping
const tagColors: Record<string, { bg: string; text: string }> = {
  Expert:    { bg: "bg-[#8ea10f]/12",  text: "text-[#6a790a]" },
  Advanced:  { bg: "bg-[#0a3d6e]/10",  text: "text-[#0a3d6e]" },
  Proficient:{ bg: "bg-gray-100",       text: "text-gray-500"  },
};

// ── Circular Ring ─────────────────────────────────────────────────────────────

function RingChart({ value, color, label }: { value: number; color: string; label: string }) {
  const radius = 36;
  const stroke = 6;
  const norm = radius - stroke / 2;
  const circ = 2 * Math.PI * norm;
  const [animated, setAnimated] = useState(0);
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(value); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  const offset = circ - (animated / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-2">
      <svg
        ref={ref}
        width={radius * 2 + stroke}
        height={radius * 2 + stroke}
        className="rotate-[-90deg]"
      >
        {/* Track */}
        <circle
          cx={radius + stroke / 2}
          cy={radius + stroke / 2}
          r={norm}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={stroke}
        />
        {/* Fill */}
        <circle
          cx={radius + stroke / 2}
          cy={radius + stroke / 2}
          r={norm}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }}
        />
      </svg>
      <span className="text-[11px] font-bold text-[#041334] text-center leading-snug max-w-[72px]">{label}</span>
      <span className="text-[10px] text-gray-400 font-semibold">{value}%</span>
    </div>
  );
}

// ── Animated Bar ──────────────────────────────────────────────────────────────

function SkillBar({ name, level, tag, color }: { name: string; level: number; tag: string; color: string }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setWidth(level); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  const tc = tagColors[tag] ?? tagColors["Proficient"];

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-semibold text-[#041334]">{name}</span>
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${tc.bg} ${tc.text}`}>
            {tag}
          </span>
          <span className="text-xs font-bold text-gray-400 w-8 text-right">{level}%</span>
        </div>
      </div>
      {/* Track */}
      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}99 0%, ${color} 100%)`,
          }}
        />
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function Skills() {
  const [activeTab, setActiveTab] = useState("frontend");
  const active = categories.find((c) => c.id === activeTab) ?? categories[0];

  // Summary rings — top-level numbers
  const summary = [
    { label: "Frontend", value: 93, color: "#8ea10f" },
    { label: "Backend", value: 88, color: "#0a3d6e" },
    { label: "Database", value: 85, color: "#7c3aed" },
    { label: "DevOps", value: 82, color: "#0891b2" },
  ];

  return (
    <section id="skills" className="bg-white py-28 px-6 relative overflow-hidden">
      {/* Subtle dot-grid bg */}
      <div
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(circle, #041334 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#8ea10f] mb-3">
              SKILLS
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#041334] tracking-tight leading-tight">
              What I bring<br />to the table.
            </h2>
          </div>
          <p className="text-sm text-gray-500 max-w-xs leading-relaxed">
            Years of real-world practice across the full stack — not just tutorials and side projects.
          </p>
        </div>

        {/* Summary Ring Charts */}
        <div className="flex flex-wrap justify-center md:justify-start gap-10 mb-16 p-8 bg-[#f8faf0] rounded-2xl border border-[#e8edcc]">
          {summary.map((s) => (
            <RingChart key={s.label} value={s.value} color={s.color} label={s.label} />
          ))}
          <div className="hidden md:flex flex-col justify-center ml-auto max-w-xs">
            <h3 className="text-base font-extrabold text-[#041334] mb-1">Overall Proficiency</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Each score reflects production experience — shipped features, incident response, and code review feedback — not self-assessment alone.
            </p>
          </div>
        </div>

        {/* Category Tabs + Skill Bars */}
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Tab List */}
          <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
            {categories.map((cat) => {
              const isActive = cat.id === activeTab;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center gap-3 px-5 py-4 rounded-xl text-sm font-bold transition-all duration-300 text-left flex-shrink-0 lg:flex-shrink border ${
                    isActive
                      ? "border-transparent text-white shadow-lg"
                      : "bg-white border-gray-100 text-gray-500 hover:border-gray-200 hover:text-[#041334]"
                  }`}
                  style={
                    isActive
                      ? { background: `linear-gradient(135deg, ${cat.color}dd, ${cat.color})` }
                      : {}
                  }
                >
                  <span
                    className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
                      isActive ? "bg-white/20" : "bg-gray-50"
                    }`}
                    style={isActive ? {} : { color: cat.color }}
                  >
                    {cat.icon}
                  </span>
                  <span className="whitespace-nowrap">{cat.label}</span>
                  {isActive && (
                    <span className="ml-auto text-[10px] font-black bg-white/25 rounded-full px-2 py-0.5">
                      {cat.skills.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Skill Bars Panel */}
          <div
            key={active.id}
            className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm space-y-6"
          >
            {/* Panel header */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-50">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white"
                style={{ background: active.color }}
              >
                {active.icon}
              </div>
              <div>
                <h3 className="text-base font-extrabold text-[#041334]">{active.label}</h3>
                <p className="text-xs text-gray-400">{active.skills.length} skills · Proficiency by real usage</p>
              </div>
              {/* Average badge */}
              <div className="ml-auto">
                <span
                  className="text-xs font-black px-3 py-1.5 rounded-full text-white"
                  style={{ background: active.color }}
                >
                  Avg {Math.round(active.skills.reduce((a, s) => a + s.level, 0) / active.skills.length)}%
                </span>
              </div>
            </div>

            <div className="space-y-5">
              {active.skills.map((skill, i) => (
                <div key={skill.name} style={{ animationDelay: `${i * 60}ms` }}>
                  <SkillBar
                    name={skill.name}
                    level={skill.level}
                    tag={skill.tag}
                    color={active.color}
                  />
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-50">
              {Object.entries(tagColors).map(([tag, style]) => (
                <div key={tag} className="flex items-center gap-1.5">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${style.bg} ${style.text}`}>
                    {tag}
                  </span>
                </div>
              ))}
              <p className="text-[10px] text-gray-300 ml-auto">Based on production usage</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
