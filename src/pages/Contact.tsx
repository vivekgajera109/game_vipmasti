import { useState, useRef } from "react";
import { Helmet } from "react-helmet-async";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const serviceId = "service_xxxxxx";
      const templateId = "template_xxxxxx";
      const publicKey = "your_public_key";

      if (serviceId === "service_xxxxxx") {
        await new Promise(resolve => setTimeout(resolve, 1500));
        setStatus({ type: "success", msg: "Message sent successfully! (Demo Mode)" });
        formRef.current?.reset();
        return;
      }

      await emailjs.sendForm(serviceId, templateId, formRef.current!, publicKey);

      setStatus({ type: "success", msg: "Thank you! Your message has been sent." });
      formRef.current?.reset();
    } catch (error) {
      setStatus({ type: "error", msg: "Oops! Something went wrong. Please try again." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#030b18] text-white pb-28 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-5%] right-[-5%] w-[45%] h-[45%] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[-5%] w-[35%] h-[35%] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none"></div>

      <Helmet>
        <title>Get in Touch - Contact PlayNexa</title>
        <meta name="description" content="Have questions or feedback? Contact the PlayNexa team. We're here to help you get the best gaming experience." />
      </Helmet>

      {/* ✅ HERO SECTION */}
      <div className="relative pt-24 sm:pt-32 pb-12 sm:pb-16 px-4 sm:px-6 text-center lg:text-left">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-12">
          <div className="space-y-6 animate-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">
              <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
              Support Center
            </div>
            <h1 className="text-[clamp(2.5rem,10vw,7rem)] font-black leading-none tracking-tighter">
              CONTACT <span className="text-indigo-400 drop-shadow-[0_0_30px_rgba(79,70,229,0.3)]">US</span>
            </h1>
            <p className="text-gray-400 text-base sm:text-lg md:text-2xl max-w-2xl font-medium leading-relaxed">
              Have a bug to report or a game to suggest? Our team is standing by to help you in the arena.
            </p>
          </div>

          <div className="hidden lg:grid grid-cols-2 gap-4 animate-in fade-in zoom-in duration-1000">
            <div className="bg-white/5 border border-white/5 p-6 rounded-[32px] w-48 text-center space-y-2">
              <p className="text-3xl">📧</p>
              <p className="text-xs font-black uppercase tracking-widest text-gray-500">Email</p>
              <p className="text-xs font-bold text-indigo-400 truncate">support@playnexa.in</p>
            </div>
            <div className="bg-white/5 border border-white/5 p-6 rounded-[32px] w-48 text-center space-y-2 mt-8">
              <p className="text-3xl">🤝</p>
              <p className="text-xs font-black uppercase tracking-widest text-gray-500">Partners</p>
              <p className="text-xs font-bold text-indigo-400">biz@playnexa.in</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12 relative z-10">

        {/* Left: Quick Links & Socials */}
        <div className="lg:col-span-2 space-y-6 sm:space-y-10 animate-in slide-in-from-left duration-1000">
          <div className="space-y-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tighter uppercase">Join the Community</h2>
            <div className="w-20 h-1 bg-indigo-500 rounded-full"></div>
            <p className="text-gray-400 font-medium leading-relaxed max-w-sm text-sm sm:text-base">
              Follow us on social media for daily game highlights, community tournaments, and exclusive sneak peeks.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {[
              { name: 'Discord', label: 'Chat with Gamers', icon: '💬', color: 'blue' },
              { name: 'Twitter', label: '@PlayNexaOfficial', icon: '🐦', color: 'sky' },
              { name: 'Instagram', label: '@PlayNexaPlay', icon: '📸', color: 'pink' }
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                className="group flex items-center justify-between bg-white/5 border border-white/5 p-4 sm:p-6 rounded-2xl sm:rounded-[32px] hover:bg-white/10 hover:border-indigo-400/20 transition-all duration-300 min-h-[72px]"
              >
                <div className="flex items-center gap-3 sm:gap-5">
                  <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform">{social.icon}</span>
                  <div>
                    <h4 className="font-black text-base sm:text-lg">{social.name}</h4>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{social.label}</p>
                  </div>
                </div>
                <span className="text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
              </a>
            ))}
          </div>

          <div className="p-5 sm:p-8 bg-gradient-to-br from-indigo-500/10 to-transparent border border-indigo-500/10 rounded-2xl sm:rounded-[40px]">
            <h4 className="text-indigo-400 font-black uppercase tracking-widest text-sm mb-2">Fastest Response</h4>
            <p className="text-gray-300 font-medium text-sm sm:text-base">For urgent technical issues, DM us on Discord for 1-on-1 support.</p>
          </div>
        </div>

        {/* Right: Premium Form Card */}
        <div className="lg:col-span-3 animate-in slide-in-from-right duration-1000">
          <div className="bg-white/5 backdrop-blur-3xl border border-white/5 rounded-3xl sm:rounded-[48px] p-5 sm:p-8 md:p-14 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 blur-[100px] pointer-events-none"></div>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-black mb-6 sm:mb-10 tracking-tight">DROP A DATA PACK.</h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4 sm:space-y-6 relative z-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 ml-2">Identity</label>
                  <input
                    required
                    name="user_name"
                    type="text"
                    placeholder="Your Name"
                    className="w-full bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl py-4 sm:py-5 px-4 sm:px-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all font-bold placeholder:text-gray-600 text-sm sm:text-base min-h-[48px]"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 ml-2">Digital Address</label>
                  <input
                    required
                    name="user_email"
                    type="email"
                    placeholder="email@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl py-4 sm:py-5 px-4 sm:px-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all font-bold placeholder:text-gray-600 text-sm sm:text-base min-h-[48px]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 ml-2">Objective</label>
                <select
                  required
                  name="subject"
                  className="w-full bg-[#0c162b] border border-white/10 rounded-xl sm:rounded-2xl py-4 sm:py-5 px-4 sm:px-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all font-black uppercase tracking-widest text-xs sm:text-sm appearance-none cursor-pointer min-h-[48px]"
                >
                  <option value="General Inquiry">General Inquiry</option>
                  <option value="Game Suggestion">Game Suggestion</option>
                  <option value="Bug Report">Critical Bug Report</option>
                  <option value="Partnership">Business Partnership</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 ml-2">Your Message</label>
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder="Initialize transmission..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl sm:rounded-2xl py-4 sm:py-5 px-4 sm:px-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all font-bold placeholder:text-gray-600 resize-none text-sm sm:text-base"
                ></textarea>
              </div>

              {status && (
                <div className={`p-4 sm:p-5 rounded-xl sm:rounded-2xl font-bold animate-in zoom-in text-sm sm:text-base ${status.type === 'success' ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'bg-red-500/20 text-red-500 border border-red-500/30'}`}>
                  {status.type === 'success' ? '✅' : '❌'} {status.msg}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-aurora-primary text-white font-black py-4 sm:py-6 rounded-xl sm:rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-[0_20px_50px_rgba(79,70,229,0.3)] hover:shadow-[0_20px_60px_rgba(79,70,229,0.5)] disabled:opacity-50 text-base sm:text-lg uppercase tracking-widest min-h-[56px]"
              >
                {loading ? "Transmitting..." : "🚀 Send Transmission"}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="mt-32 text-center">
        <p className="text-gray-700 text-[10px] font-black uppercase tracking-[0.5em]">Global Communication Hub — v2.0</p>
      </div>
    </div>
  );
}
