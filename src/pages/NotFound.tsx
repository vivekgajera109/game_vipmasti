import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

export default function NotFound() {
    return (
        <div className="min-h-screen bg-[#030b18] flex flex-col items-center justify-center text-white px-6 text-center relative overflow-hidden">
            {/* Immersive Decorative Background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-indigo-500/5 blur-[150px] rounded-full pointer-events-none"></div>
            <div className="absolute top-1/4 right-[-10%] w-[30%] h-[30%] bg-blue-600/10 blur-[130px] rounded-full pointer-events-none"></div>

            <Helmet>
                <title>404 - Level Not Found | PlayNexa</title>
                <meta name="description" content="Sorry, we couldn't find the page you're looking for. Let's get you back to the arcade." />
            </Helmet>

            <div className="relative z-10 space-y-8 animate-in fade-in zoom-in duration-700">
                {/* Visual Header */}
                <div className="space-y-2">
                    <p className="text-indigo-400 font-black uppercase tracking-[0.5em] text-xs">Error Code: 0x404</p>
                    <h1 className="text-[120px] sm:text-[180px] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-indigo-400 to-white/20 select-none">
                        404
                    </h1>
                    <div className="w-24 h-2 bg-indigo-500 mx-auto rounded-full shadow-[0_0_20px_rgba(79,70,229,0.5)]"></div>
                </div>

                {/* Message */}
                <div className="space-y-4 max-w-md mx-auto">
                    <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">GAME OVER.</h2>
                    <p className="text-gray-500 text-lg font-medium leading-relaxed">
                        The level you're trying to reach has been deleted or moved to another dimension.
                    </p>
                </div>

                {/* Actions */}
                <div className="pt-6">
                    <Link
                        to="/"
                        className="bg-aurora-primary text-white font-black px-12 py-5 rounded-2xl text-lg hover:scale-110 hover:shadow-[0_0_50px_rgba(79,70,229,0.4)] active:scale-95 transition-all inline-flex items-center gap-3 group"
                    >
                        <span>⬅</span> RETURN TO ACTION
                    </Link>
                </div>

                {/* Subtle detail */}
                <div className="pt-12">
                    <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.6em]">System Reboot highly recommended</p>
                </div>
            </div>
        </div>
    );
}
