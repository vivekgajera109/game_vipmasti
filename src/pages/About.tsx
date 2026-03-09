import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function About() {
  const features = [
    { title: "500+ Games", desc: "A massive library of hand-picked premium titles.", icon: "🎮" },
    { title: "No Installs", desc: "Play instantly in your browser. No downloads required.", icon: "⚡" },
    { title: "Any Device", desc: "Optimized for mobile, tablet, and high-end PCs.", icon: "📱" },
    { title: "Always Free", desc: "Unlimited access to all our games, 100% free.", icon: "💎" },
    { title: "Favorites Sync", desc: "Save your progress and games across all devices.", icon: "❤️" },
    { title: "Daily Updates", desc: "New adventures added to the universe every week.", icon: "🚀" }
  ];

  return (
    <div className="min-h-screen bg-[#030b18] text-white pb-28 relative overflow-hidden">
      {/* Dynamic Background Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-5%] w-[40%] h-[40%] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none"></div>

      <Helmet>
        <title>Our Story - About PlayNexa</title>
        <meta name="description" content="Learn about PlayNexa, your ultimate destination for free, high-quality online games. Our mission is to make gaming accessible to everyone." />
      </Helmet>

      {/* ✅ HERO SECTION */}
      <div className="relative pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-8">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 animate-in fade-in slide-in-from-top-4 duration-700">
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
            The Gamers Rebellion
          </div>

          <h1 className="text-[clamp(2.5rem,10vw,7rem)] font-black leading-none tracking-tighter animate-in fade-in zoom-in duration-1000">
            ABOUT <span className="text-indigo-400 drop-shadow-[0_0_40px_rgba(79,70,229,0.3)]">HUB</span>
          </h1>

          <p className="text-gray-400 text-base sm:text-lg md:text-2xl max-w-3xl font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000">
            We believe that premium gaming should be accessible to everyone, everywhere.
            No high-end hardware, no downloads—just pure fun.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center relative z-10">
        {/* Mission Card */}
        <div className="bg-white/5 backdrop-blur-3xl border border-white/5 p-6 sm:p-10 md:p-16 rounded-3xl sm:rounded-[48px] space-y-5 sm:space-y-8 shadow-2xl animate-in slide-in-from-left duration-1000">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight">Our Mission.</h2>
          <div className="w-20 h-1 bg-indigo-500 rounded-full"></div>
          <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed">
            PlayNexa was born from a simple idea: To build the ultimate arcade for the modern web.
            We've curated the most addictive, high-quality HTML5 titles so you can jump into
            action in seconds. Our platform is built on speed, aesthetics, and the love for gaming.
          </p>
          <div className="pt-4">
            <Link to="/" className="inline-flex items-center gap-3 text-indigo-400 font-black uppercase tracking-widest hover:gap-5 transition-all text-sm sm:text-base min-h-[48px]">
              Explore the collection <span>→</span>
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 animate-in slide-in-from-right duration-1000">
          {features.map((f, i) => (
            <div key={i} className="group bg-white/5 border border-white/10 p-5 sm:p-8 rounded-2xl sm:rounded-[32px] hover:bg-white/10 hover:border-indigo-400/20 transition-all duration-300">
              <div className="text-2xl sm:text-3xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform">{f.icon}</div>
              <h3 className="text-base sm:text-xl font-black mb-1 sm:mb-2">{f.title}</h3>
              <p className="text-gray-400 text-xs sm:text-sm font-medium leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats / CTA Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-16 sm:mt-32 text-center relative z-10 animate-in fade-in duration-1000 delay-500">
        <div className="bg-gradient-to-r from-indigo-500/10 via-blue-500/10 to-indigo-500/10 border border-white/5 p-8 sm:p-12 md:p-20 rounded-3xl sm:rounded-[48px] space-y-5 sm:space-y-8">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight">Ready to Player One?</h2>
          <p className="text-gray-400 text-sm sm:text-lg max-w-lg mx-auto">
            Thousands of players are already in the arena. Your next high score is waiting for you.
          </p>
          <div className="pt-4">
            <Link
              to="/"
              className="bg-aurora-primary text-white font-black px-8 sm:px-12 py-4 sm:py-5 rounded-xl sm:rounded-2xl text-base sm:text-lg hover:scale-105 hover:shadow-[0_0_50px_rgba(79,70,229,0.4)] transition-all inline-block min-h-[52px]"
            >
              🚀 LAUNCH ARCADE
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-16 sm:mt-24 text-center px-4">
        <p className="text-gray-500 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] sm:tracking-[0.4em]">Designed for the Future of Play</p>
      </div>
    </div>
  );
}
