import Navbar from "./components/Navbar";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Process from "./components/Process";
import Skills from "./components/Skills";
// import Testimonials from "./components/Testimonials";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import myPicture from "./assets/Dhaipayan.png";

function App() {
  return (
    <div className="min-h-screen bg-[#fafafa] font-sans antialiased text-[#111111]">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <main className="relative overflow-hidden">
        {/* Subtle background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8faf0] via-[#fafafa] to-[#fafafa] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #8ea10f 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

        <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-32 flex flex-col items-center justify-center text-center gap-7">
          {/* Profile Photo */}
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-white shadow-xl hover:scale-105 transition-all duration-300">
            <img
              src={myPicture}
              alt="Dhaipayan - Full-Stack Developer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Status & Designation Badge */}
          <div className="flex flex-wrap gap-2.5 items-center justify-center">
            <div className="inline-flex items-center gap-2.5 px-5 py-2 bg-white border border-[#e8edcc] rounded-full text-xs font-semibold text-[#6b7a0b] tracking-wider uppercase shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8ea10f] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#8ea10f]"></span>
              </span>
              Available for new projects
            </div>
            <div className="inline-flex items-center gap-1.5 px-5 py-2 bg-[#041334] rounded-full text-xs font-bold text-white tracking-wider uppercase shadow-sm">
              Full-Stack Developer
            </div>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-[4.25rem] font-extrabold tracking-tight max-w-4xl leading-[1.08] bg-gradient-to-r from-[#041334] via-[#0a3d6e] via-40% via-[#8ea10f] via-70% to-[#041334] bg-clip-text text-transparent animate-gradient-text">
            Building Fast, Secure &{" "}
            <br className="hidden sm:block" />
            Scalable Web Applications.
          </h1>

          {/* Subheading */}
          <p className="text-gray-500 text-base sm:text-lg font-normal max-w-2xl leading-relaxed">
            Full-stack developer crafting high-performance web experiences with
            modern technologies. Turning complex ideas into clean, scalable solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-3">
            <button
              onClick={() => {
                const el = document.getElementById("works");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="group flex items-center gap-2.5 px-7 py-3.5 bg-[#111111] hover:bg-[#1a1a1a] text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              View My Work
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </button>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                alert("Resume download triggered (Placeholder).");
              }}
              className="flex items-center gap-2.5 px-7 py-3.5 bg-white hover:bg-gray-50 text-[#041334] text-sm font-semibold rounded-xl border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4 text-[#8ea10f]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
              Download Resume
            </a>
            <button
              onClick={() => {
                const el = document.getElementById("contact");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="flex items-center gap-2.5 px-7 py-3.5 bg-white hover:bg-gray-50 text-[#333] text-sm font-semibold rounded-xl border border-gray-200 hover:border-gray-300 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
              Get in Touch
            </button>
          </div>

          {/* Trust indicators */}
          <div className="flex items-center gap-6 mt-6 text-xs text-gray-400 font-medium tracking-wide">
            <span className="flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-[#8ea10f]">
                <path fillRule="evenodd" d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
              </svg>
              Full-Stack Developer
            </span>
            <span className="w-px h-3 bg-gray-200"></span>
            <span className="flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-[#8ea10f]">
                <path fillRule="evenodd" d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
              </svg>
              Responsive Web Apps
            </span>
            <span className="w-px h-3 bg-gray-200"></span>
            <span className="flex items-center gap-1.5">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-[#8ea10f]">
                <path fillRule="evenodd" d="M16.403 12.652a3 3 0 0 0 0-5.304 3 3 0 0 0-3.75-3.751 3 3 0 0 0-5.305 0 3 3 0 0 0-3.751 3.75 3 3 0 0 0 0 5.305 3 3 0 0 0 3.75 3.751 3 3 0 0 0 5.305 0 3 3 0 0 0 3.751-3.75Zm-2.546-4.46a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z" clipRule="evenodd" />
              </svg>
              Clean & Scalable Code
            </span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3 mt-2">
            <span className="text-xs text-gray-400 font-semibold mr-1">Connect:</span>
            {[
              {
                label: "GitHub",
                href: "https://github.com/dhaipayannaha",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" clipRule="evenodd" />
                  </svg>
                )
              },
              {
                label: "LinkedIn",
                href: "https://www.linkedin.com/in/dhaipyan/",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                )
              },
              {
                label: "Twitter",
                href: "https://twitter.com",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                )
              },
              {
                label: "Instagram",
                href: "https://www.instagram.com/dhaipayandipya/",
                icon: (
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path d="M7.75 2h8.5C18.55 2 20 3.45 20 5.25v13.5c0 1.8-1.45 3.25-3.25 3.25h-8.5C5.45 22 4 20.55 4 18.75V5.25C4 3.45 5.45 2 7.75 2zm0 2C6.78 4 6 4.78 6 5.75v12.5c0 .97.78 1.75 1.75 1.75h8.5c.97 0 1.75-.78 1.75-1.75V5.75c0-.97-.78-1.75-1.75-1.75h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm4.5-.75a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z" />
                  </svg>
                )
              }
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-gray-400 hover:text-[#041334] hover:border-gray-300 transition-all duration-200 shadow-sm hover:shadow animate-typing"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </main>

      {/* Tech Stack — dark navy */}
      <TechStack />

      {/* Skills — white, animated bars + rings */}
      <Skills />

      {/* Projects — light grey */}
      <Projects />

      {/* Process — dark navy */}
      <Process />

      {/* Experience — light grey / timeline */}
      <Experience />



      {/* Testimonials — light green tint */}
      {/* <Testimonials /> */}

      {/* About — white */}
      <About />

      {/* Contact — dark navy */}
      <Contact />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
