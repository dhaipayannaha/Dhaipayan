import { useEffect, useRef } from "react";
import dhaipayanLogo from "../assets/DhaipayanLogo.png";

function StarField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight; };
    resize();
    window.addEventListener("resize", resize);
    const stars: { x: number; y: number; r: number; o: number; speed: number }[] = [];
    for (let i = 0; i < 120; i++) {
      stars.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.0 + 0.2, o: Math.random() * 0.5 + 0.1, speed: Math.random() * 0.2 + 0.05 });
    }
    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.o})`; ctx.fill();
        s.y -= s.speed;
        if (s.y < -2) { s.y = canvas.height + 2; s.x = Math.random() * canvas.width; }
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />;
}

export default function Footer() {
  const year = new Date().getFullYear();

  // Smooth scroll helper
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const navLinks = [
    { label: "Tech Stack", id: "stack" },
    { label: "My Skills", id: "skills" },
    { label: "Selected Works", id: "works" },
    { label: "Experience", id: "experience" },
    { label: "My Process", id: "process" },
    { label: "Testimonials", id: "testimonials" },
    { label: "About Me", id: "about" },
    { label: "Get in Touch", id: "contact" },
  ];

  return (
    <footer className="relative bg-[#020813] border-t border-white/5 pt-20 pb-10 px-6 sm:px-12 overflow-hidden">
      {/* Olive-green radial gradient (same as TechStack) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(142,161,15,0.07) 0%, transparent 70%)",
          zIndex: 0,
        }}
      />

      {/* Animated stars */}
      <StarField />

      {/* Grid lines */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          zIndex: 1,
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 pb-16 border-b border-white/5">

          {/* Column 1: Brand & Intro (Colspan 5) */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-2.5">
              <img
                src={dhaipayanLogo}
                alt="Dhaipayan Logo"
                className="w-10 h-10 object-contain flex-shrink-0"
              />
              <span className="font-extrabold text-xl tracking-tight text-white font-sans leading-none">
                Dhaipayan
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Senior Full-Stack Developer specializing in building high-performance web systems, custom dashboard architectures, and reactive frontend experiences.
            </p>
            {/* Status Ping */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full text-[11px] font-semibold text-white/80">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8ea10f] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#8ea10f]" />
              </span>
              Open to contracts & remote roles
            </div>
          </div>

          {/* Column 2: Navigation Links (Colspan 4) */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="text-xs font-bold text-white/50 uppercase tracking-widest">Sitemap</h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200 text-left hover:underline cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Quick Contacts & Socials (Colspan 3) */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="text-xs font-bold text-white/50 uppercase tracking-widest">Direct Lines</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:[EMAIL_ADDRESS]" className="text-sm text-gray-300 hover:text-[#8ea10f] transition-colors block">
                  dhaipayannaha@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+8801700000000" className="text-sm text-gray-300 hover:text-[#8ea10f] transition-colors block">
                  +880 1580715973
                </a>
              </li>
            </ul>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                {
                  label: "GitHub",
                  href: "https://github.com",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" clipRule="evenodd" />
                    </svg>
                  ),
                },
                {
                  label: "LinkedIn",
                  href: "https://linkedin.com",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  ),
                },
                {
                  label: "Twitter",
                  href: "https://twitter.com",
                  icon: (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ),
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#8ea10f] hover:bg-white/10 hover:border-white/20 transition-all duration-200"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Footer Bottom metadata */}
        <div className="mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {year} Dhaipayan. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>Built with React + Vite + TypeScript</span>
            <span className="w-1 h-1 rounded-full bg-gray-600" />
            <span className="text-[#8ea10f]">Tailwind CSS Optimized</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
