import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
    const policies = [
        { title: "Data Collection", desc: "We only collect what's necessary to improve your arcade experience.", icon: "📡" },
        { title: "No Third-Party Selling", desc: "Your personal data is never sold to third parties. Period.", icon: "🛑" },
        { title: "Cookies & Tracking", desc: "We use basic cookies to keep you logged in and save your preferences.", icon: "🍪" },
        { title: "Security Protocols", desc: "All connections are encrypted. Your data is secured within the mainframe.", icon: "🔐" }
    ];

    return (
        <div className="min-h-screen bg-[#030b18] text-white pb-28 relative overflow-hidden">
            {/* Background Blobs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-[10%] right-[-5%] w-[40%] h-[40%] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none"></div>

            <Helmet>
                <title>Privacy Policy - PlayNexa Protocol</title>
                <meta name="description" content="The official privacy policy for PlayNexa. Learn how we handle and protect your data." />
            </Helmet>

            {/* ✅ HERO SECTION */}
            <div className="relative pt-24 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 text-center">
                <div className="max-w-7xl mx-auto space-y-6">
                    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">
                        <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></span>
                        Data Protection Matrix
                    </div>
                    <h1 className="text-[clamp(2rem,9vw,7rem)] font-black leading-none tracking-tighter uppercase animate-in fade-in zoom-in duration-1000">
                        PRIVACY <span className="text-indigo-400 drop-shadow-[0_0_30px_rgba(79,70,229,0.3)]">POLICY</span>
                    </h1>
                    <p className="text-gray-400 text-base sm:text-lg md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed">
                        Your data security is our top priority. Here's exactly how we manage your information in the Hub.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
                {policies.map((policy, idx) => (
                    <div
                        key={idx}
                        className="bg-white/5 border border-white/10 p-5 sm:p-8 rounded-2xl sm:rounded-[40px] space-y-3 sm:space-y-4 hover:bg-white/10 hover:border-indigo-400/20 transition-all duration-300 animate-in fade-in slide-in-from-bottom-8"
                        style={{ transitionDelay: `${idx * 100}ms` }}
                    >
                        <div className="text-2xl sm:text-4xl">{policy.icon}</div>
                        <h3 className="text-base sm:text-xl font-black uppercase text-indigo-400">{policy.title}</h3>
                        <p className="text-gray-400 text-xs sm:text-sm font-medium leading-relaxed">{policy.desc}</p>
                    </div>
                ))}
            </div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-12 sm:mt-20 space-y-8 sm:space-y-12 relative z-10">
                <div className="space-y-4 sm:space-y-6">
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight uppercase">Detailed Transmission</h2>
                    <div className="w-20 h-1 bg-indigo-500 rounded-full"></div>
                    <div className="space-y-6 text-gray-400 text-sm sm:text-lg leading-relaxed font-medium">
                        <p>
                            1. <span className="text-white">Information We Collect:</span> We collect basic analytical data, such as your IP address, browser type, and interaction metrics to help us optimize the platform. If you sign up, we securely store your email and profile details.
                            <br /><br />
                            2. <span className="text-white">Third-Party Services:</span> Our platform embeds games from third-party networks (e.g., Gamemonetize). These providers may use tracking cookies or serve targeted advertisements. We do not control their tracking mechanisms, but we strive to integrate only with reputable partners.
                        </p>
                        <p>
                            3. <span className="text-white">Advertising (AdSense & AdMob):</span> PlayNexa uses Google AdSense and/or AdMob to serve ads. Google may use cookies to serve ads based on your prior visits to our site or other websites. You can opt out of personalized advertising by visiting Google's Ads Settings.
                        </p>
                        <p>
                            4. <span className="text-white">Data Retention:</span> We retain your information only for as long as necessary to provide you with our services and fulfill the purposes described in this Privacy Policy.
                        </p>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-indigo-500/10 to-transparent border-l-4 border-indigo-500 p-6 sm:p-10 rounded-tr-2xl rounded-br-2xl sm:rounded-tr-[40px] sm:rounded-br-[40px]">
                    <p className="text-base sm:text-lg md:text-xl font-bold italic text-white leading-relaxed">
                        "In an era of digital tracking, we believe in radical transparency. We promise to protect your data as fiercely as we protect our servers."
                    </p>
                    <p className="mt-4 text-indigo-400 font-black uppercase tracking-widest text-xs">— The Architects of PlayNexa</p>
                </div>

                <div className="text-center pt-10">
                    <Link
                        to="/"
                        className="bg-aurora-primary text-white font-black px-8 sm:px-12 py-4 sm:py-5 rounded-xl sm:rounded-2xl text-base sm:text-lg hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-indigo-500/20 inline-block min-h-[52px]"
                    >
                        🎮 RETURN TO HUB
                    </Link>
                </div>
            </div>
        </div>
    );
}
