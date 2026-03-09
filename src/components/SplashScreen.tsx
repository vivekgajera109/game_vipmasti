import { useEffect, useState } from "react";

export default function SplashScreen() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => (prev < 100 ? prev + 1 : 100));
        }, 15);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="fixed inset-0 bg-[#030b18] flex flex-col items-center justify-center text-white z-[9999] overflow-hidden">
            {/* Immersive Background Blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-indigo-500/5 blur-[150px] rounded-full pointer-events-none animate-pulse"></div>
            <div className="absolute top-[-10%] right-[-10%] w-[30%] h-[30%] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none"></div>

            <div className="relative z-10 flex flex-col items-center space-y-12">
                {/* Logo Section */}
                <div className="flex flex-col items-center space-y-4 animate-in fade-in zoom-in duration-700">
                    <div className="w-20 h-20 bg-aurora-primary rounded-3xl flex items-center justify-center shadow-[0_0_50px_rgba(79,70,229,0.4)] animate-bounce-slow">
                        <span className="text-white font-black text-4xl">P</span>
                    </div>
                    <h1 className="text-4xl font-black tracking-[0.2em] uppercase">
                        PLAY<span className="text-indigo-400">NEXA</span>
                    </h1>
                </div>

                {/* Progress Section */}
                <div className="w-64 space-y-4 flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="relative w-full h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <div
                            className="absolute top-0 left-0 h-full bg-aurora-primary transition-all duration-300 ease-out shadow-[0_0_15px_rgba(79,70,229,0.6)]"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <div className="flex justify-between w-full">
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500">Initializing Systems...</span>
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">{progress}%</span>
                    </div>
                </div>
            </div>

            {/* Subtle bottom detail */}
            <div className="absolute bottom-12 flex flex-col items-center animate-pulse">
                <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.5em]">Global Gaming Console v2.0</p>
            </div>

            <style>{`
                @keyframes bounce-slow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                .animate-bounce-slow {
                    animation: bounce-slow 3s infinite ease-in-out;
                }
            `}</style>
        </div>
    );
}
