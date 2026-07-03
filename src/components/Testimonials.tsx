const testimonials = [
  {
    quote: "Dhaipayan delivered our SaaS MVP in 6 weeks with clean architecture and zero tech debt. The code quality was exceptional — our internal team took it over without a hitch.",
    name: "Sarah Chen",
    role: "CTO, NexFlow Inc.",
    avatar: "SC",
    color: "#8b5cf6",
    stars: 5,
  },
  {
    quote: "We'd been burned by freelancers before. Dhaipayan changed that — proactive updates, honest estimates, and code that actually scales. 10x better than our previous experience.",
    name: "Marcus Webb",
    role: "Founder, Luminary Commerce",
    avatar: "MW",
    color: "#f97316",
    stars: 5,
  },
  {
    quote: "Our AI integration project required deep technical skill and speed. Dhaipayan nailed both. The system handles 100k+ requests/day without breaking a sweat.",
    name: "Priya Nair",
    role: "VP Engineering, TalkBase",
    avatar: "PN",
    color: "#06b6d4",
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-[#f4f6f0] py-28 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#8ea10f] mb-3">
            TESTIMONIALS
          </p>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-[#041334] tracking-tight leading-tight">
            What clients say.
          </h2>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-8 border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col gap-6"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#f59e0b" className="w-4 h-4">
                    <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z" clipRule="evenodd" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-sm text-gray-600 leading-relaxed flex-1">
                "{t.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2 border-t border-gray-50">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#041334]">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-16 grid grid-cols-3 gap-px bg-gray-200 rounded-2xl overflow-hidden border border-gray-200">
          {[
            { label: "Projects Shipped", value: "50+" },
            { label: "Client Satisfaction", value: "100%" },
            { label: "Years Experience", value: "5+" },
          ].map((s) => (
            <div key={s.label} className="bg-white py-10 flex flex-col items-center gap-1">
              <span className="text-4xl font-black text-[#041334] tracking-tight">{s.value}</span>
              <span className="text-xs text-gray-400 font-semibold uppercase tracking-widest">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
