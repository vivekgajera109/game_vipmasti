import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import SearchOverlay from "./SearchOverlay";
import AuthModal from "./AuthModal";
import { useAuthStore } from "../store/useAuthStore";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, signOut, authModalOpen, setAuthModalOpen, loading } = useAuthStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Trigger login modal on website open if not logged in
  useEffect(() => {
    if (!loading && !user) {
      const timer = setTimeout(() => {
        setAuthModalOpen(true);
      }, 1500); // Small delay to let the page load smoothly
      return () => clearTimeout(timer);
    }
  }, [loading, user, setAuthModalOpen]);

  const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Library", path: "/favorites" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <nav
        className={`w-full fixed top-0 left-0 z-[100] transition-all duration-700 px-4 sm:px-12
        ${scrolled ? "pt-2 sm:pt-4" : "pt-4 sm:pt-8"}`}
      >
        <div className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-700
            ${scrolled
            ? "glass-solaris px-5 sm:px-8 py-2 sm:py-3 rounded-[24px] sm:rounded-[32px]"
            : "bg-white/0 px-2 sm:px-0 py-2 sm:py-4 border-transparent shadow-none"}`}
        >

          {/* Logo Section */}
          <Link
            to="/"
            className="group flex items-center gap-2 sm:gap-4 active:scale-95 transition-all z-50"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 bg-aurora-primary rounded-[14px] sm:rounded-[18px] flex items-center justify-center transform group-hover:rotate-[15deg] group-hover:scale-110 transition-all shadow-[0_10px_30px_rgba(79,70,229,0.3)]">
              <span className="text-white font-black text-xl sm:text-2xl">P</span>
            </div>
            <div className="hidden sm:block">
              <span className="text-2xl font-black tracking-[-0.05em] text-white group-hover:text-indigo-400 transition-colors leading-none">
                PLAY<span className="text-indigo-400">NEXA</span>
              </span>
              <p className="text-[8px] font-black text-gray-500 uppercase tracking-[0.4em] mt-0.5 group-hover:text-white transition-colors">V.2.0.4 Terminal</p>
            </div>
          </Link>

          {/* Desktop Navigation HUD */}
          <div className="hidden lg:flex items-center gap-12">
            <div className="flex items-center gap-10">
              {menuLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-[11px] font-black uppercase tracking-[0.3em] transition-all relative py-2 px-1 group ${isActive ? "text-indigo-400" : "text-gray-500 hover:text-white"}`
                  }
                >
                  <span className="relative z-10">{link.name}</span>
                  <span className={`absolute bottom-0 left-0 h-0.5 bg-aurora-primary transition-all duration-500 rounded-full shadow-[0_0_15px_rgba(79,70,229,0.5)] ${mobileOpen ? 'w-0' : 'group-hover:w-full w-0'}`}></span>
                </NavLink>
              ))}
            </div>

            <div className="h-6 w-px bg-white/10"></div>

            <div className="flex items-center gap-4">
              {/* Cinematic Search Button */}
              <button
                onClick={() => setSearchOpen(true)}
                className="group relative w-12 h-12 glass-solaris-light rounded-2xl flex items-center justify-center text-gray-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-all active:scale-90"
              >
                <span className="text-xl group-hover:scale-125 transition-transform duration-500">🔍</span>
              </button>

              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex items-center gap-3 glass-solaris-light p-2 pr-5 rounded-2xl hover:bg-white/10 transition-all group"
                  >
                    <div className="w-9 h-9 rounded-xl overflow-hidden border-2 border-white/10 group-hover:border-indigo-500/50 transition-colors shadow-lg">
                      <img
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.email}`}
                        alt="pfp"
                        className="w-full h-full"
                      />
                    </div>
                    <div className="text-left">
                      <p className="text-[7px] font-black text-gray-500 uppercase tracking-widest">Active Commander</p>
                      <span className="text-[10px] font-black text-white group-hover:text-indigo-400 transition-colors uppercase tracking-[0.1em]">Session_01</span>
                    </div>
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 mt-4 w-64 glass-solaris rounded-[28px] p-3 animate-in fade-in zoom-in slide-in-from-top-4 duration-300">
                      <div className="px-5 py-4 border-b border-white/5">
                        <p className="text-[9px] font-black text-indigo-400 uppercase tracking-widest mb-1 opacity-60">System ID</p>
                        <p className="text-xs font-bold text-white truncate font-mono">{user.email}</p>
                      </div>
                      <div className="p-1 space-y-1 mt-2">
                        <Link
                          to="/favorites"
                          onClick={() => setProfileOpen(false)}
                          className="flex items-center gap-3 px-4 py-3 text-[10px] font-black text-gray-400 hover:text-indigo-400 hover:bg-white/5 rounded-2xl transition-all uppercase tracking-widest"
                        >
                          <span>📁</span> Access Storage
                        </Link>
                        <button
                          onClick={() => { signOut(); setProfileOpen(false); }}
                          className="flex items-center gap-3 w-full text-left px-4 py-3 text-[10px] font-black text-red-500/60 hover:text-red-400 hover:bg-red-500/5 rounded-2xl transition-all uppercase tracking-widest"
                        >
                          <span>✕</span> End Transmission
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="group relative bg-aurora-primary text-white font-black px-10 py-3.5 rounded-2xl text-[11px] uppercase tracking-[0.25em] hover:scale-105 active:scale-95 transition-all shadow-[0_15px_30px_rgba(79,70,229,0.2)] hover:shadow-[0_15px_40px_rgba(79,70,229,0.4)]"
                >
                  <span className="relative z-10">Login</span>
                </button>
              )}
            </div>
          </div>

          {/* Mobile HUD Trigger */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              className="w-11 h-11 glass-solaris-light rounded-xl flex items-center justify-center text-gray-300 hover:bg-white/10 transition-all min-h-[44px]"
            >
              🔍
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`w-11 h-11 flex items-center justify-center rounded-xl font-black text-lg active:scale-90 transition-all duration-500 min-h-[44px]
                ${mobileOpen ? "bg-white/10 text-white" : "bg-aurora-primary text-white"}`}
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {/* Mobile Expansion HUD */}
        <div className={`fixed inset-0 z-40 bg-[#030b18]/98 backdrop-blur-3xl transition-all duration-700 pt-20 sm:pt-32 px-5 sm:px-10 ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none translate-x-full"}`}>

          {/* Close Button */}
          <button
            onClick={() => setMobileOpen(false)}
            className="absolute top-5 right-4 sm:top-8 sm:right-8 w-12 h-12 sm:w-14 sm:h-14 glass-solaris-light rounded-xl sm:rounded-2xl flex items-center justify-center text-white text-xl sm:text-2xl hover:bg-aurora-primary hover:text-white transition-all duration-300 min-h-[48px] active:scale-95"
          >
            ✕
          </button>

          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-10 opacity-30">
              <div className="w-10 h-px bg-indigo-500"></div>
              <p className="text-[10px] sm:text-xs font-black text-indigo-400 uppercase tracking-[0.4em] sm:tracking-[0.6em]">System Menu</p>
            </div>
            {menuLinks.map((link, idx) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block py-3 sm:py-5 text-2xl sm:text-5xl font-black tracking-tighter transition-all duration-500 min-h-[48px] ${isActive ? "text-indigo-400 translate-x-4" : "text-gray-400 hover:text-white"}`
                }
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {link.name}
              </NavLink>
            ))}

            <div className="pt-8 sm:pt-16 space-y-4 sm:space-y-6">
              {!user ? (
                <button
                  onClick={() => { setAuthModalOpen(true); setMobileOpen(false); }}
                  className="w-full bg-aurora-primary text-white font-black py-5 sm:py-8 rounded-2xl sm:rounded-[32px] text-base sm:text-xl uppercase tracking-[0.15em] sm:tracking-[0.3em] shadow-2xl shadow-indigo-600/20 active:scale-95 transition-all min-h-[56px]"
                >
                  AUTHORIZE SESSION
                </button>
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  <div className="p-6 sm:p-8 glass-solaris-light border border-white/10 rounded-3xl sm:rounded-[40px] shadow-2xl">
                    <p className="text-[10px] sm:text-xs font-black text-gray-500 uppercase tracking-widest mb-2 sm:mb-3">COMMANDER_CREDENTIALS</p>
                    <p className="text-lg sm:text-2xl font-black truncate font-mono text-white">{user.email}</p>
                  </div>
                  <button
                    onClick={() => { signOut(); setMobileOpen(false); }}
                    className="w-full text-red-500 font-black py-4 uppercase tracking-[0.3em] sm:tracking-[0.4em] text-xs sm:text-sm hover:tracking-[0.5em] transition-all min-h-[48px]"
                  >
                    DISCONNECT ✕
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} />
    </>
  );
}

