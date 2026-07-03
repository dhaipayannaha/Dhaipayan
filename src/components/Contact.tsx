import { useEffect, useRef } from "react";

// Inline StarField — same as TechStack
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
    for (let i = 0; i < 180; i++) {
      stars.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 1.2 + 0.2, o: Math.random() * 0.7 + 0.1, speed: Math.random() * 0.3 + 0.05 });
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

export default function Contact() {
  return (
    <section id="contact" className="relative bg-[#041334] overflow-hidden py-28 px-6">
      {/* Olive-green radial gradient (same as TechStack) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(142,161,15,0.10) 0%, transparent 70%)",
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
            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          zIndex: 1,
        }}
      />

      {/* Top separator */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" style={{ zIndex: 2 }} />

      <div className="relative max-w-3xl mx-auto text-center" style={{ zIndex: 10 }}>
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#8ea10f] mb-4">
          LET'S BUILD TOGETHER
        </p>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
          Have a project<br />in mind?
        </h2>
        <p className="text-sm text-white/40 leading-relaxed mb-12 max-w-xl mx-auto">
          I take on a limited number of projects each quarter. If you have something interesting to build, let's talk — no sales calls, no NDAs on the first message.
        </p>

        {/* Form */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-8 text-left space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider block mb-2">Your Name</label>
              <input
                type="text"
                placeholder="Alex Johnson"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-[#8ea10f]/60 focus:bg-white/[0.08] transition-all duration-200"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-wider block mb-2">Email</label>
              <input
                type="email"
                placeholder="alex@company.com"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-[#8ea10f]/60 focus:bg-white/[0.08] transition-all duration-200"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-white/50 uppercase tracking-wider block mb-2">Project Type</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white/60 outline-none focus:border-[#8ea10f]/60 transition-all duration-200 appearance-none cursor-pointer">
              <option value="" className="bg-[#041334]">Select a category...</option>
              <option value="saas" className="bg-[#041334]">SaaS / Web App</option>
              <option value="ecom" className="bg-[#041334]">E-Commerce</option>
              <option value="ai" className="bg-[#041334]">AI Integration</option>
              <option value="infra" className="bg-[#041334]">DevOps / Infrastructure</option>
              <option value="other" className="bg-[#041334]">Other</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-white/50 uppercase tracking-wider block mb-2">Tell me about it</label>
            <textarea
              rows={4}
              placeholder="Describe your project, timeline, and budget range..."
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-[#8ea10f]/60 focus:bg-white/[0.08] transition-all duration-200 resize-none"
            />
          </div>
          <button className="w-full flex items-center justify-center gap-2.5 py-4 bg-[#8ea10f] hover:bg-[#7a8c0d] text-white text-sm font-bold rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#8ea10f]/30">
            Send Message
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </button>
        </div>

        {/* Direct Contact Info Grid */}
        <div className="mt-16 grid sm:grid-cols-3 gap-6 text-left max-w-2xl mx-auto">
          {/* Email */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#8ea10f] mb-3.5">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
            </div>
            <h4 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-1.5">Email Address</h4>
            <a href="mailto:dhaipayannaha@gmail.com" className="text-sm font-semibold text-white hover:text-[#8ea10f] transition-colors hover:underline block whitespace-nowrap">
              dhaipayannaha@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#8ea10f] mb-3.5">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-1.514 2.019a1.642 1.642 0 0 1-2.09.485-11.963 11.963 0 0 1-8.388-8.388 1.64 1.64 0 0 1 .485-2.09l2.019-1.514a1.125 1.125 0 0 0 .417-1.172L6.843 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
              </svg>
            </div>
            <h4 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-1.5">Phone Number</h4>
            <a href="tel:+8801580715973" className="text-sm font-semibold text-white hover:text-[#8ea10f] transition-colors hover:underline block">
              +880 1580715973
            </a>
          </div>

          {/* WhatsApp */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200">
            <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#8ea10f] mb-3.5">
              <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-5 h-5">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.5-5.734-1.453L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.328 1.97 13.862 1.03 11.233 1.03c-5.438 0-9.863 4.372-9.867 9.802-.001 1.73.457 3.41 1.32 4.93l-.997 3.642 3.728-.97c1.476.818 3.13 1.251 4.64 1.251zm12.44-7.234c-.1-.166-.363-.265-.76-.464-.396-.199-2.344-1.148-2.707-1.28-.363-.133-.627-.199-.891.199-.264.398-1.023 1.28-1.254 1.547-.23.265-.462.299-.858.099-.397-.199-1.674-.613-3.189-1.956-1.18-1.045-1.977-2.336-2.208-2.735-.23-.399-.024-.614.174-.812.18-.179.397-.464.595-.697.198-.232.264-.398.396-.664.132-.266.066-.498-.033-.697-.1-.199-.891-2.124-1.221-2.922-.32-.773-.645-.668-.891-.68-.232-.011-.496-.013-.76-.013-.263 0-.693.099-1.056.497-.363.398-1.386 1.35-1.386 3.292 0 1.943 1.42 3.82 1.618 4.085.198.265 2.793 4.237 6.766 5.937.945.404 1.682.646 2.257.827.95.299 1.815.257 2.498.156.762-.113 2.344-.95 2.673-1.87.33-.92.33-1.708.23-1.874z" />
              </svg>
            </div>
            <h4 className="text-xs font-bold text-white/50 uppercase tracking-widest mb-1.5">WhatsApp Chat</h4>
            <a href="https://wa.me/8801580715973" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white hover:text-[#8ea10f] transition-colors hover:underline block">
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
