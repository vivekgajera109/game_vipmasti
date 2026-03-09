import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function Terms() {
    const rules = [
        { title: "Fair Play", desc: "No cheating, hacking, or exploiting game vulnerabilities. Play fair, play hard.", icon: "⚖️" },
        { title: "Respect", desc: "Treat other players and our community with respect. Toxicity is not tolerated.", icon: "🤝" },
        { title: "Privacy", desc: "Your data is yours. We only collect what's needed to save your high scores.", icon: "🔒" },
        { title: "Age Limit", desc: "Our platform is designed for gamers of all ages, but some titles may vary.", icon: "🔞" }
    ];

    return (
        <div className="min-h-screen bg-[#030b18] text-white pb-28 relative overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none"></div>

            <Helmet>
                <title>Terms of Play - PlayNexa Rules</title>
                <meta name="description" content="The official rules and terms of conduct for playing on PlayNexa. Fair play and community guidelines." />
            </Helmet>

            {/* ✅ HERO SECTION */}
            <div className="relative pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 text-center">
                <div className="max-w-7xl mx-auto space-y-6">
                    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">
                        <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
                        The Code of Conduct
                    </div>
                    <h1 className="text-[clamp(2rem,9vw,7rem)] font-black leading-none tracking-tighter uppercase animate-in fade-in zoom-in duration-1000">
                        TERMS OF <span className="text-indigo-400 drop-shadow-[0_0_30px_rgba(79,70,229,0.3)]">PLAY</span>
                    </h1>
                    <p className="text-gray-400 text-base sm:text-lg md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed">
                        Rules of engagement for every player in the Hub. By entering the arena, you agree to the code.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
                {rules.map((rule, idx) => (
                    <div
                        key={idx}
                        className="bg-white/5 border border-white/10 p-5 sm:p-8 rounded-2xl sm:rounded-[40px] space-y-3 sm:space-y-4 hover:bg-white/10 hover:border-indigo-400/20 transition-all duration-300 animate-in fade-in slide-in-from-bottom-8"
                        style={{ transitionDelay: `${idx * 100}ms` }}
                    >
                        <div className="text-2xl sm:text-4xl">{rule.icon}</div>
                        <h3 className="text-base sm:text-xl font-black uppercase text-indigo-400">{rule.title}</h3>
                        <p className="text-gray-400 text-xs sm:text-sm font-medium leading-relaxed">{rule.desc}</p>
                    </div>
                ))}
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-12 sm:mt-20 space-y-8 sm:space-y-12 relative z-10">
                <div className="space-y-4 sm:space-y-6">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight uppercase">Detailed Transmission</h2>
                    <div className="w-20 h-1 bg-indigo-500 rounded-full"></div>
                    <div className="space-y-6 text-gray-400 text-sm sm:text-lg leading-relaxed font-medium">
                        <p>
                            1. <span className="text-white">Acceptance of Terms:</span> By accessing or using PlayNexa, you acknowledge that you have read, understood, and agree to be bound by these Terms of Play. If you do not agree, strictly exit the platform.
                            <br /><br />
                            2. <span className="text-white">Platform Usage:</span> PlayNexa provides access to HTML5 games. We do not host all content on our own servers; many games are provided via third-party developers. We are not responsible for game-specific bugs or content provided by external feeds.
                        </p>
                        <p>
                            3. <span className="text-white">Modifications:</span> We reserve the right to modify these rules at any time without notice. Your continued use of the Hub constitutes acceptance of the updated Code of Conduct.
                        </p>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-500/10 to-transparent border-l-4 border-indigo-500 p-6 sm:p-10 rounded-tr-2xl rounded-br-2xl sm:rounded-tr-[40px] sm:rounded-br-[40px]">
                    <p className="text-base sm:text-lg md:text-xl font-bold italic text-white leading-relaxed">
                        "Our goal is to build the safest and most fun arcade on the planet. These rules help us protect the experience for every gamer."
                    </p>
                    <p className="mt-4 text-indigo-400 font-black uppercase tracking-widest text-xs">— The Architects of PlayNexa</p>
                </div>

                <div className="text-center pt-10">
                    <Link
                        to="/"
                        className="bg-aurora-primary text-white font-black px-8 sm:px-12 py-4 sm:py-5 rounded-xl sm:rounded-2xl text-base sm:text-lg hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-indigo-500/20 inline-block min-h-[52px]"
                    >
                        🎮 ENTER THE ARENA
                    </Link>
                </div>
            </div>
        </div>
    );
}
