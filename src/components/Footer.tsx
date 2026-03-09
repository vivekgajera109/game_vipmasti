import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { slugify } from "../utils/slugify";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [randomSlug, setRandomSlug] = useState("");

  useEffect(() => {
    fetch("https://gamemonetize.com/feed.php?format=0&num=500&page=1")
      .then(res => res.json())
      .then(data => {
        const list = Array.isArray(data) ? data : data.games || [];
        if (list.length > 0) {
          const randomGame = list[Math.floor(Math.random() * list.length)];
          setRandomSlug(slugify(randomGame.title));
        }
      });
  }, []);

  const sections = [
    {
      title: "Navigation Modules",
      links: [
        { name: "Global Hub", path: "/" },
        { name: "Trending Stream", path: "/?sort=Random" },
        { name: "Node Library", path: "/favorites" },
        { name: "Random Pick", path: randomSlug ? `/${randomSlug}` : "/" },
      ]
    },
    {
      title: "System Info",
      links: [
        { name: "Support_Hub", path: "/contact" },
        { name: "The_Origin", path: "/about" },
        { name: "User_Agreement", path: "/terms" },
        { name: "Connectivity", path: "/contact" },
      ]
    }
  ];

  return (
    <footer className="relative bg-[#030b18] border-t border-white/5 pt-16 sm:pt-24 md:pt-32 pb-10 sm:pb-16 overflow-hidden">
      {/* HUD Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[linear-gradient(rgba(79,70,229,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(79,70,229,0.05)_1px,transparent_1px)] bg-[size:30px_30px]"></div>

      {/* Background Cinematic Blobs */}
      <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[60%] bg-indigo-500/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute top-[-5%] left-[-5%] w-[30%] h-[40%] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-8 mb-16 sm:mb-24">

          {/* Terminal Branding */}
          <div className="md:col-span-2 lg:col-span-4 space-y-6 sm:space-y-8">
            <Link to="/" className="group flex items-center gap-3 sm:gap-4 active:scale-95 transition-all min-h-[48px]">
              <div className="w-12 h-12 bg-aurora-primary rounded-[18px] flex items-center justify-center transform group-hover:rotate-[15deg] transition-all shadow-[0_10px_30px_rgba(79,70,229,0.3)]">
                <span className="text-white font-black text-2xl">P</span>
              </div>
              <div>
                <span className="text-2xl sm:text-3xl font-black tracking-[-0.05em] text-white uppercase leading-none">
                  PLAY<span className="text-indigo-400">NEXA</span>
                </span>
                <p className="text-[10px] font-black text-indigo-400/40 uppercase tracking-[0.4em] mt-1">Terminal_Mainframe_V.2</p>
              </div>
            </Link>

            <p className="text-gray-500 text-sm sm:text-base font-medium leading-relaxed max-w-sm">
              The world's premier neural-linked arcade. <br />
              Instant transmission. Zero latency core. <br />
              Your browser is now the console.
            </p>

            <div className="flex gap-3 sm:gap-4">
              {[
                { icon: '📡', label: 'Discord' },
                { icon: '🛰️', label: 'Twitter' },
                { icon: '📸', label: 'Meta' },
                { icon: '📽️', label: 'Tube' }
              ].map((social, i) => (
                <a
                  key={i}
                  href="#"
                  className="group relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl glass-solaris-light flex items-center justify-center text-lg sm:text-xl hover:bg-aurora-primary hover:text-white transition-all duration-500 hover:shadow-[0_0_30px_rgba(79,70,229,0.4)] min-h-[44px]"
                >
                  <span className="group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 grayscale group-hover:grayscale-0">{social.icon}</span>
                  {/* Tooltip HUD */}
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 glass-solaris rounded text-[8px] font-black text-indigo-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-indigo-400/20">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Data Modules Grid */}
          <div className="md:col-span-1 lg:col-span-5 grid grid-cols-2 gap-6 sm:gap-12">
            {sections.map((section) => (
              <div key={section.title} className="space-y-4 sm:space-y-8">
                <div className="flex items-center gap-3">
                  <div className="w-1 h-1 bg-indigo-500 rounded-full"></div>
                  <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-indigo-400">{section.title}</h4>
                </div>
                <ul className="space-y-3 sm:space-y-5">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="group flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300 font-bold text-sm tracking-tight min-h-[44px] py-2"
                        onClick={() => {
                          if (link.path.startsWith("/?")) window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        <span className="w-0 group-hover:w-3 h-[1px] bg-indigo-500 transition-all"></span>
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Secure Transmission (Newsletter) */}
          <div className="md:col-span-2 lg:col-span-3 space-y-4 sm:space-y-8">
            <div className="flex items-center gap-3">
              <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
              <h4 className="text-[9px] sm:text-[10px] font-black uppercase tracking-[0.3em] sm:tracking-[0.4em] text-blue-400">Newsletter Protocol</h4>
            </div>

            <div className="space-y-6">
              <div className="relative group">
                <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500/20 rounded-full group-focus-within:bg-indigo-500 transition-colors"></div>
                <input
                  type="email"
                  placeholder="COMM_LINK_ADDRESS"
                  className="w-full glass-solaris-light border border-white/10 rounded-xl sm:rounded-2xl py-4 sm:py-5 pl-4 sm:pl-6 pr-14 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-bold placeholder:text-gray-600 text-indigo-400 min-h-[48px]"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 bg-aurora-primary text-white rounded-lg sm:rounded-xl flex items-center justify-center font-black hover:scale-105 active:scale-95 transition-all shadow-lg shadow-indigo-500/10 min-h-[40px]">
                  ▶
                </button>
              </div>
              <p className="text-[9px] sm:text-[10px] text-gray-500 font-black uppercase tracking-[0.15em] sm:tracking-[0.2em] leading-loose">
                Initialize encrypted sub-routine to receive global drop notifications.
              </p>
            </div>
          </div>
        </div>

        {/* Global Footer Mainframe Status */}
        <div className="pt-8 sm:pt-12 border-t border-white/5 flex flex-col xl:flex-row justify-between items-center gap-6 sm:gap-10">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.3em] sm:tracking-[0.5em] text-gray-500">
              © {currentYear} PLAYNEXA_OS [CORE_REV_8.2]
            </p>
            <div className="hidden md:block h-3 w-px bg-white/5"></div>
            <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gray-500">
              Authorized Access Only // All Rights Reserved
            </p>
          </div>

          <div className="flex items-center gap-4 sm:gap-10 flex-wrap justify-center font-mono">
            <Link to="/about" className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-indigo-400 transition-all min-h-[44px] flex items-center">SEC_PROTOCOL</Link>
            <Link to="/terms" className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-indigo-400 transition-all min-h-[44px] flex items-center">TERMS_OF_ENGAGEMENT</Link>
            <Link to="/privacy" className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-indigo-400 transition-all min-h-[44px] flex items-center">DATA_PRIVACY</Link>
            <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/5">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div>
              <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-gray-400">Mainframe: Online</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
