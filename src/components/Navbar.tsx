import { useState, useEffect } from "react";
import dhaipayanLogo from "../assets/DhaipayanLogo.png";
import myPicture from "../assets/Dhaipayan.png";

// All sections: { label shown in nav, section id in DOM }
const NAV_ITEMS = [
    { label: "Stack", id: "stack" },
    { label: "Skills", id: "skills" },
    { label: "Works", id: "works" },
    { label: "Experience", id: "experience" },
    { label: "Process", id: "process" },
    { label: "About", id: "about" },
    { label: "Testimonials", id: "testimonials" },
    { label: "Contact", id: "contact" },
];

// Sections rendered on a dark navy background
const DARK_SECTION_IDS = ["stack", "process", "contact"];

const Navbar = () => {
    const [activeId, setActiveId] = useState("");
    const [mobileOpen, setMobileOpen] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // ── Scroll handler: dark-mode detection + scroll-spy ──────────────────────
    useEffect(() => {
        const NAVBAR_H = 70;

        const handleScroll = () => {
            const scrollY = window.scrollY;
            setScrolled(scrollY > 20);

            // Dark-section detection
            let dark = false;
            for (const id of DARK_SECTION_IDS) {
                const el = document.getElementById(id);
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                if (rect.top <= NAVBAR_H && rect.bottom > NAVBAR_H) { dark = true; break; }
            }
            setIsDark(dark);

            // Scroll-spy: find the section whose top is closest to (but above) NAVBAR_H
            let current = "";
            for (const { id } of NAV_ITEMS) {
                const el = document.getElementById(id);
                if (!el) continue;
                if (el.getBoundingClientRect().top <= NAVBAR_H + 10) current = id;
            }
            setActiveId(current);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // ── Smooth scroll to section ───────────────────────────────────────────────
    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return;
        const top = el.getBoundingClientRect().top + window.scrollY - 64;
        window.scrollTo({ top, behavior: "smooth" });
        setMobileOpen(false);
    };

    // ── Derived style tokens ───────────────────────────────────────────────────
    const headerBg = isDark
        ? scrolled
            ? "bg-[#041334]/90 border-white/10 shadow-[0_1px_24px_rgba(0,0,0,0.4)]"
            : "bg-[#041334]/60 border-white/5"
        : scrolled
            ? "bg-white/90 border-gray-200/60 shadow-[0_1px_16px_rgba(0,0,0,0.06)]"
            : "bg-white/10 border-gray-200/20";

    const logoText = isDark ? "text-white" : "text-[#041334]";
    const navPillBg = isDark ? "bg-white/[0.06] border-white/[0.10]" : "bg-[#041334]/[0.04] border-[#041334]/[0.08]";
    const linkActive = isDark ? "bg-white text-[#041334] shadow-md" : "bg-[#041334] text-white shadow-md shadow-[#041334]/15";
    const linkInactive = isDark ? "text-white/55 hover:text-white" : "text-[#041334]/50 hover:text-[#041334]";
    const globeColor = isDark ? "text-white/40 hover:text-white/70" : "text-[#041334]/40 hover:text-[#041334]/80";
    const hamburgerColor = isDark
        ? "text-white/50 hover:text-white border-white/10 hover:bg-white/5"
        : "text-[#041334]/50 hover:text-[#041334] border-[#041334]/10 hover:bg-[#041334]/5";

    return (
        <header
            className={`sticky top-0 w-full backdrop-blur-md border-b py-2.5 px-6 md:px-12 flex items-center justify-between z-50 transition-all duration-300 ${headerBg}`}
        >
            {/* ── LOGO ── */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="flex items-center gap-2.5 cursor-pointer group"
            >
                <img
                    src={dhaipayanLogo}
                    alt="Dhaipayan Logo"
                    className="w-10 h-10 object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
                />
                <span className={`font-extrabold text-xl tracking-tight font-sans leading-none transition-colors duration-300 ${logoText}`}>
                    Dhaipayan
                </span>
            </button>

            {/* ── DESKTOP NAV ── */}
            <nav
                aria-label="Main navigation"
                className={`hidden lg:flex items-center border rounded-full px-1.5 py-1 transition-all duration-300 ${navPillBg}`}
            >
                {NAV_ITEMS.map(({ label, id }) => {
                    const isActive = activeId === id;
                    return (
                        <button
                            key={id}
                            onClick={() => scrollTo(id)}
                            aria-current={isActive ? "page" : undefined}
                            className={`px-4 py-2 rounded-full text-[13px] font-semibold tracking-wide transition-all duration-300 ${isActive ? linkActive : linkInactive
                                }`}
                        >
                            {label}
                        </button>
                    );
                })}
            </nav>

            {/* ── RIGHT CONTROLS ── */}
            <div className="flex items-center gap-4">


                {/* CTA — always navy, always readable */}
                <button
    onClick={() => window.open('https://wa.me/8801580715973', '_blank')}
    className="flex items-center gap-2.5 bg-[#041334] hover:bg-[#0a2050] text-white rounded-full pl-2 pr-5 py-1.5 transition-all duration-300 hover:shadow-lg hover:shadow-[#041334]/30 active:scale-95 cursor-pointer shadow-sm select-none"
    aria-label="Contact via WhatsApp"
>
                    <div className="relative w-8 h-8 rounded-full overflow-visible shrink-0">
                        <img
                            src={myPicture}
                            alt="Profile"
                            className="w-full h-full object-cover rounded-full"
                        />
                        <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-[#8ea10f] border-2 border-white rounded-full" />
                    </div>
                    <span className="text-[13px] font-bold tracking-wide">Let's Talk</span>
                </button>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setMobileOpen((v) => !v)}
                    className={`flex lg:hidden p-1.5 border rounded-lg transition-all cursor-pointer ${hamburgerColor}`}
                    aria-label={mobileOpen ? "Close menu" : "Open menu"}
                    aria-expanded={mobileOpen}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-5 h-5">
                        {mobileOpen ? (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        ) : (
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                        )}
                    </svg>
                </button>
            </div>

            {/* ── MOBILE MENU ── */}
            {mobileOpen && (
                <nav
                    aria-label="Mobile navigation"
                    className={`absolute top-full left-0 w-full backdrop-blur-xl border-b shadow-2xl flex flex-col p-4 gap-1 lg:hidden transition-all duration-300 ${isDark ? "bg-[#041334]/95 border-white/10" : "bg-white/95 border-gray-200/40"
                        }`}
                >
                    {NAV_ITEMS.map(({ label, id }) => {
                        const isActive = activeId === id;
                        return (
                            <button
                                key={id}
                                onClick={() => scrollTo(id)}
                                aria-current={isActive ? "page" : undefined}
                                className={`w-full text-left px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${isDark
                                    ? isActive
                                        ? "bg-white/10 text-white"
                                        : "text-white/50 hover:bg-white/10 hover:text-white"
                                    : isActive
                                        ? "bg-[#041334]/8 text-[#041334]"
                                        : "text-[#041334]/50 hover:bg-[#041334]/5 hover:text-[#041334]"
                                    }`}
                            >
                                <span className="flex items-center justify-between">
                                    {label}
                                    {isActive && (
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#8ea10f]" />
                                    )}
                                </span>
                            </button>
                        );
                    })}

                    {/* Mobile CTA */}
                    <div className="mt-2 pt-3 border-t border-white/10">
                        <button
                            onClick={() => scrollTo("contact")}
                            className="w-full py-3 bg-[#8ea10f] hover:bg-[#7a8c0d] text-white text-sm font-bold rounded-xl transition-all duration-200"
                        >
                            Let's Talk →
                        </button>
                    </div>
                </nav>
            )}
        </header>
    );
};

export default Navbar;
