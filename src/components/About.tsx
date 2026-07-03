import { useEffect, useRef } from "react";
import myPicture from "../assets/Dhaipayan.png";

// Inline StarField — renders inside a clipped container
function CardStarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const stars: { x: number; y: number; r: number; o: number; speed: number }[] = [];
    for (let i = 0; i < 120; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.0 + 0.15,
        o: Math.random() * 0.65 + 0.1,
        speed: Math.random() * 0.25 + 0.04,
      });
    }
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.o})`;
        ctx.fill();
        s.y -= s.speed;
        if (s.y < -2) {
          s.y = canvas.height + 2;
          s.x = Math.random() * canvas.width;
        }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none rounded-3xl"
      style={{ zIndex: 0 }}
    />
  );
}

export default function About() {
  return (
    <section id="about" className="bg-white py-28 px-6 relative overflow-hidden">
      {/* Subtle left blob */}
      <div
        className="absolute -left-40 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(142,161,15,0.07) 0%, transparent 70%)" }}
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#8ea10f] mb-4">
              ABOUT ME
            </p>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#041334] tracking-tight leading-tight mb-6">
              I build things<br />that last.
            </h2>
            <div className="space-y-5 text-sm text-gray-500 leading-relaxed">
              <p>
                I'm <span className="font-bold text-[#041334]">Dhaipayan</span> — a Senior Full-Stack Developer with 5+ years of experience designing, writing, and shipping production-grade web applications that scale.
              </p>
              <p>
                <strong>My Journey:</strong> My obsession with coding started back in school, hacking together custom templates and small utility scripts. The thrill of typing lines of code and seeing them immediately come to life was addictive. That curiosity turned into a professional career where I now architect entire systems from base DB models to high-fidelity frontend screens.
              </p>
              <p>
                <strong>The Work I Love:</strong> I'm happiest working at the intersection of performance and developer experience. I enjoy building real-time collaboration engines, optimizing sluggish DB queries, establishing type-safe API bridges, and crafting fluid frontend animations that feel premium to touch. I love taking complex, fuzzy problems and turning them into stable, well-documented codebases that teams enjoy working with.
              </p>
              <p>
                <strong>Outside the IDE:</strong> When my screen is locked, you'll likely find me exploring hiking trails, perfecting the art of a pour-over coffee, reading Sci-Fi novels, or playing table tennis. I believe having creative outlets outside of engineering keeps the mind sharp and brings fresh perspectives back to the keyboard.
              </p>
            </div>

            {/* Skills list */}
            <div className="mt-8 grid grid-cols-2 gap-3">
              {[
                "Full-Stack Development",
                "System Architecture",
                "API Design (REST / GraphQL)",
                "Cloud Infrastructure (AWS)",
                "Performance Engineering",
                "Technical Leadership",
              ].map((skill) => (
                <div key={skill} className="flex items-center gap-2 text-xs font-semibold text-[#041334]/70">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#8ea10f] flex-shrink-0" />
                  {skill}
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="flex items-center gap-4 mt-10">
              <a
                href="#"
                className="flex items-center gap-2 px-5 py-2.5 bg-[#041334] text-white text-xs font-bold rounded-full hover:opacity-90 transition-opacity"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" clipRule="evenodd" />
                </svg>
                GitHub
              </a>
              <a
                href="#"
                className="flex items-center gap-2 px-5 py-2.5 border border-gray-200 text-[#041334] text-xs font-bold rounded-full hover:border-[#041334] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#0077b5]">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
              <a
                href="#"
                className="text-xs font-semibold text-gray-400 hover:text-[#041334] transition-colors underline underline-offset-4"
              >
                Download CV →
              </a>
            </div>
          </div>

          {/* Right: Card */}
          <div className="relative">
            {/* Dark card with TechStack-style background */}
            <div className="relative bg-gradient-to-br from-[#041334] to-[#0a2050] rounded-3xl p-8 overflow-hidden">

              {/* ── TechStack background layers ── */}
              {/* 1. Olive radial gradient vignette */}
              <div
                className="absolute inset-0 pointer-events-none rounded-3xl"
                style={{
                  background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(142,161,15,0.13) 0%, transparent 70%)",
                  zIndex: 0,
                }}
              />
              {/* 2. Animated stars */}
              <CardStarField />
              {/* 3. Grid lines */}
              <div
                className="absolute inset-0 pointer-events-none rounded-3xl"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                  zIndex: 1,
                }}
              />
              {/* 4. Original accent glow (top-right) */}
              <div
                className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none"
                style={{ background: "radial-gradient(circle, rgba(142,161,15,0.18) 0%, transparent 70%)", zIndex: 2 }}
              />
              {/* ── End background layers ── */}

              <div className="relative z-10">
                {/* Avatar Image */}
                <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/20 mb-6">
                  <img
                    src={myPicture}
                    alt="Dhaipayan profile photo"
                    className="w-full h-full object-cover"
                  />
                </div>

                <h3 className="text-2xl font-extrabold text-white mb-1">Dhaipayan</h3>
                <p className="text-sm text-white/50 mb-6">Full-Stack Developer · Remote</p>

                {/* Mini stat chips */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {[
                    { val: "Full-Stack", sub: "Developer" },
                    { val: "Responsive", sub: "Web Apps" },
                    { val: "Clean &", sub: "Scalable Code" },
                  ].map((s) => (
                    <div key={s.val} className="text-center bg-white/5 border border-white/10 rounded-xl py-3 px-2">
                      <div className="text-sm font-extrabold text-white leading-snug">{s.val}</div>
                      <div className="text-[10px] text-white/40 font-semibold leading-snug">{s.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Availability badge */}
                <div className="flex items-center gap-2.5 bg-[#8ea10f]/15 border border-[#8ea10f]/30 rounded-full px-4 py-2.5">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8ea10f] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8ea10f]" />
                  </span>
                  <span className="text-xs font-semibold text-[#8ea10f]">Available for new projects — Q3 2025</span>
                </div>
              </div>
            </div>

            {/* Floating tag */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-xl px-4 py-3 border border-gray-100 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-bold text-[#041334]">Open to Remote Work</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
