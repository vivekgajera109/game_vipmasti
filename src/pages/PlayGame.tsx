import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { slugify } from "../utils/slugify";

interface Game {
    id: string | number;
    title: string;
    thumb?: string;
    url?: string;
    category?: string;
    slug?: string;
    description?: string;
    instructions?: string;
}

export default function PlayGame() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const containerRef = useRef<HTMLDivElement>(null);

    const [game, setGame] = useState<Game | null>(null);
    const [related, setRelated] = useState<Game[]>([]);
    const [loading, setLoading] = useState(true);
    const [confirmExit, setConfirmExit] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [gameStarted, setGameStarted] = useState(false);
    const [showRelatedModal, setShowRelatedModal] = useState(false);

    useEffect(() => {
        fetch("https://gamemonetize.com/feed.php?format=0&num=500&page=1")
            .then((res) => res.json())
            .then((data) => {
                const list: Game[] = Array.isArray(data) ? data : data.games || [];

                const withSlugs = list.map((g) => ({
                    ...g,
                    slug: slugify(g.title),
                }));

                const found = withSlugs.find((g) => g.slug === slug);
                setGame(found || null);

                if (found) {
                    const relatedGames = withSlugs
                        .filter((g) => g.id !== found.id && g.category === found.category)
                        .sort(() => Math.random() - 0.5)
                        .slice(0, 10);

                    setRelated(relatedGames);
                }
            })
            .finally(() => setLoading(false));
    }, [slug]);

    const toggleFullscreen = () => {
        const elem = containerRef.current;
        if (!elem) return;

        if (!document.fullscreenElement &&
            !(document as any).webkitFullscreenElement &&
            !(document as any).mozFullScreenElement &&
            !(document as any).msFullscreenElement) {

            const requestFS = elem.requestFullscreen ||
                (elem as any).webkitRequestFullscreen ||
                (elem as any).mozRequestFullScreen ||
                (elem as any).msRequestFullscreen;

            if (requestFS) {
                requestFS.call(elem).catch((err: any) => {
                    console.error(`Error attempting to enable full-screen mode: ${err.message}`);
                });
            }
        } else {
            const exitFS = document.exitFullscreen ||
                (document as any).webkitExitFullscreen ||
                (document as any).mozCancelFullScreen ||
                (document as any).msExitFullscreen;

            if (exitFS) {
                exitFS.call(document);
            }
        }
    };

    const handleStartGame = () => {
        setGameStarted(true);
        // Delay slightly to ensure iframe starts loading before jumping to FS
        setTimeout(() => {
            toggleFullscreen();
        }, 100);
    };

    useEffect(() => {
        const handleFSChange = () => {
            setIsFullscreen(!!(
                document.fullscreenElement ||
                (document as any).webkitFullscreenElement ||
                (document as any).mozFullScreenElement ||
                (document as any).msFullscreenElement
            ));
        };

        document.addEventListener("fullscreenchange", handleFSChange);
        document.addEventListener("webkitfullscreenchange", handleFSChange);
        document.addEventListener("mozfullscreenchange", handleFSChange);
        document.addEventListener("MSFullscreenChange", handleFSChange);

        return () => {
            document.removeEventListener("fullscreenchange", handleFSChange);
            document.removeEventListener("webkitfullscreenchange", handleFSChange);
            document.removeEventListener("mozfullscreenchange", handleFSChange);
            document.removeEventListener("MSFullscreenChange", handleFSChange);
        };
    }, []);

    if (loading)
        return (
            <div className="h-screen flex items-center justify-center bg-[#080E1A] text-white">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );

    if (!game?.url)
        return (
            <div className="h-screen flex flex-col items-center justify-center bg-[#080E1A] text-white text-xl">
                Game not available ❌
                <button
                    onClick={() => navigate(-1)}
                    className="mt-4 px-6 py-2 bg-white text-black rounded-full hover:bg-gray-200 transition"
                >
                    Go Back
                </button>
            </div>
        );

    // ✅ Ensure HTTPS
    const safeURL = game.url.startsWith("http")
        ? game.url
        : `https:${game.url}`;

    return (
        <div className="w-full min-h-screen bg-[#080E1A] text-white relative">
            <div ref={containerRef} className="w-full min-h-[100dvh] relative bg-[#080E1A] flex flex-col items-center justify-center overflow-hidden">
                {!gameStarted && (
                    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#080E1A]">
                        <div className="relative w-full h-full max-w-4xl mx-auto flex flex-col items-center justify-center p-6 text-center">
                            {/* Background Thumbnail Blur */}
                            <div className="absolute inset-0 opacity-20 blur-3xl pointer-events-none">
                                <img src={game.thumb} className="w-full h-full object-cover" alt="" />
                            </div>

                            <div className="relative z-10 space-y-8 animate-in fade-in zoom-in duration-700">
                                <img
                                    src={game.thumb}
                                    className="w-48 h-48 rounded-[32px] object-cover mx-auto shadow-2xl border-4 border-white/10"
                                    alt={game.title}
                                />

                                <div>
                                    <h1 className="text-2xl sm:text-5xl font-black text-indigo-400 drop-shadow-xl">{game.title}</h1>
                                    <p className="text-gray-400 mt-2 uppercase tracking-[0.3em] text-xs font-bold">{game.category} • HD Edition</p>
                                </div>

                                <button
                                    onClick={handleStartGame}
                                    className="group relative bg-aurora-primary text-white px-12 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-all duration-300 shadow-[0_0_50px_rgba(79,70,229,0.4)] flex items-center gap-4 mx-auto"
                                >
                                    <span className="text-2xl">▶</span>
                                    START FULLSCREEN
                                    <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-active:opacity-20"></div>
                                </button>

                                <button
                                    onClick={() => navigate(-1)}
                                    className="text-gray-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest"
                                >
                                    ← Cancel & Exit
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* ✅ PREMIUM HUD HEADER */}
                {gameStarted && (
                    <div className={`absolute top-0 left-0 w-full z-[100] px-3 sm:px-6 py-3 sm:py-4 flex items-center justify-between transition-all duration-500
                        ${isFullscreen ? "opacity-0 hover:opacity-100 bg-black/60" : "bg-[#080E1A]/80 border-b border-white/5"} backdrop-blur-3xl shadow-2xl overflow-hidden`}>

                        {/* Background Glow Effect in Header */}
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/5 via-transparent to-indigo-500/5 opacity-50 pointer-events-none"></div>

                        <div className="flex items-center gap-2 sm:gap-6 relative z-10">
                            <button
                                onClick={() => setConfirmExit(true)}
                                className="group flex items-center gap-2 sm:gap-3 bg-white/5 border border-white/10 px-3 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl hover:bg-red-500 hover:text-white transition-all duration-300 font-black text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em]"
                            >
                                <span className="text-sm">←</span> EXIT_ARENA
                            </button>

                            {/* ✅ Mobile Related Trigger */}
                            <button
                                onClick={() => setShowRelatedModal(true)}
                                className="xl:hidden flex items-center gap-2 sm:gap-3 bg-indigo-500/10 border border-indigo-500/20 px-3 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl hover:bg-aurora-primary hover:text-white transition-all duration-300 font-black text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-indigo-400"
                            >
                                <span className="text-sm">🎮</span> MORE_GAMES
                            </button>
                        </div>

                        <div className="flex flex-col items-center relative z-10">
                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.5em] mb-0.5 opacity-60">Neural Uplink Active</p>
                            <h2 className="text-sm font-black text-white uppercase tracking-[0.1em]">{game.title}</h2>
                        </div>

                        <div className="flex items-center gap-2 sm:gap-4 relative z-10">
                            <button
                                onClick={toggleFullscreen}
                                className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl font-black text-[9px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] transition-all duration-500 border ${isFullscreen
                                    ? "bg-aurora-primary text-white border-indigo-400 shadow-[0_0_30px_rgba(79,70,229,0.4)]"
                                    : "bg-white/5 text-white border-white/10 hover:bg-white/10 hover:border-indigo-400/30"
                                    }`}
                            >
                                <span>{isFullscreen ? "⊖" : "⛶"}</span>
                                {isFullscreen ? "MINIMIZE" : "FULLSCREEN"}
                            </button>
                        </div>
                    </div>
                )}

                {/* ✅ Game Iframe */}
                {gameStarted && (
                    <div className="w-full h-full flex-grow relative">
                        <iframe
                            src={safeURL}
                            title={game.title}
                            className={`w-full h-full border-0 ${isFullscreen ? '' : 'pt-[60px] sm:pt-[70px]'}`}
                            allow="fullscreen; autoplay; encrypted-media; accelerometer; gamepad; clipboard-read; clipboard-write; display-capture"
                            allowFullScreen
                            loading="lazy"
                        />
                    </div>
                )}
            </div>

            {/* ✅ REQUIRED COMMENTARY/VALUE ADD FOR ADSENSE */}
            <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                        {/* Game Information */}
                        <div className="bg-[#0C1628]/80 backdrop-blur-xl border border-white/5 rounded-[32px] p-6 md:p-10 shadow-2xl">
                            <h2 className="text-2xl md:text-3xl font-black text-white mb-6 uppercase tracking-tight flex items-center gap-3">
                                <span className="p-2 bg-indigo-500/20 text-indigo-400 rounded-xl">ℹ️</span>
                                About {game.title}
                            </h2>
                            <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                                {game.description || `Play ${game.title} online for free! Immerse yourself in this amazing ${game.category || 'Arcade'} game. Enjoy hours of entertainment with its captivating gameplay, stunning graphics, and challenging levels. Get ready to experience top-tier gaming action straight from your browser.`}
                            </p>

                            <div className="mt-8 border-t border-white/10 pt-8">
                                <h3 className="text-xl font-black text-white mb-4 uppercase tracking-tight flex items-center gap-3">
                                    <span className="p-2 bg-indigo-500/20 text-indigo-400 rounded-xl">🎮</span>
                                    How to Play
                                </h3>
                                <div className="text-gray-400 text-sm md:text-base leading-relaxed bg-[#080E1A]/50 p-6 rounded-2xl border border-white/5">
                                    {game.instructions || "Use your mouse, keyboard, or touchscreen to interact with the game. Specific controls and in-game tutorials are provided as you play. Dive in and master the mechanics!"}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Meta Sidebar */}
                    <div className="space-y-6">
                        <div className="bg-[#0C1628]/80 backdrop-blur-xl border border-white/5 rounded-[32px] p-6 md:p-8 shadow-2xl space-y-6">
                            <div className="pb-6 border-b border-white/10">
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Game Title</p>
                                <p className="text-lg font-bold text-white">{game.title}</p>
                            </div>
                            <div className="pb-6 border-b border-white/10">
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Genre / Category</p>
                                <div className="inline-block bg-indigo-500/10 text-indigo-400 font-bold px-3 py-1 rounded-lg text-sm border border-indigo-500/20">
                                    {game.category || 'Arcade'}
                                </div>
                            </div>
                            <div className="pb-6 border-b border-white/10">
                                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Platform</p>
                                <p className="text-sm font-bold text-white flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span> HTML5 Web Game
                                </p>
                            </div>
                            <div>
                                <Link to={`/${game.slug}`} className="block w-full py-4 bg-white/5 hover:bg-white/10 transition-colors text-center text-sm font-bold uppercase tracking-widest rounded-xl border border-white/10 text-gray-300 hover:text-white">
                                    View Full Details
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ✅ PREMIUM SIMILAR GAMES HUD (Floating) */}
            {gameStarted && related.length > 0 && !isFullscreen && (
                <div className="fixed right-3 sm:right-6 bottom-6 w-72 sm:w-80 bg-[#0C1628]/80 backdrop-blur-3xl border border-white/10 rounded-3xl sm:rounded-[40px] p-4 sm:p-6 shadow-[0_40px_100px_rgba(0,0,0,0.6)] hidden xl:block overflow-hidden transition-all duration-500 hover:bg-[#0C1628] hover:border-indigo-400/20 z-[90]">
                    {/* Interior HUD Marker */}
                    <div className="flex items-center gap-3 mb-6 px-2">
                        <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400/80">Similar Terminals</h4>
                    </div>

                    <div className="space-y-4 max-h-[400px] overflow-y-auto custom-scroll pr-3">
                        {related.map((item, idx) => (
                            <Link
                                key={item.id}
                                to={`/play/${item.slug}`}
                                className="group flex items-center gap-4 bg-white/5 border border-white/5 p-3 rounded-[24px] transition-all duration-500 hover:bg-indigo-500/5 hover:border-indigo-400/30 hover:translate-x-1"
                                style={{ animation: `fade-in-right 0.5s ease-out forwards ${idx * 80}ms` }}
                            >
                                <div className="relative w-16 h-16 shrink-0 rounded-2xl overflow-hidden border border-white/10 group-hover:border-indigo-400/40 transition-colors">
                                    <img src={item.thumb} className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700" alt="" />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-[8px] font-black text-indigo-400/40 uppercase tracking-[0.2em] mb-1 group-hover:text-indigo-400 transition-colors">
                                        {item.category || 'Arcade'}
                                    </p>
                                    <h5 className="text-[12px] font-bold text-gray-300 truncate group-hover:text-white transition-colors">{item.title}</h5>
                                </div>
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-indigo-400 font-black">
                                    ▶
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Subtle Scanline Overlay */}
                    <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))]"></div>
                </div>
            )}

            {/* ✅ PREMIUM EXIT CONFIRMATION HUD */}
            {confirmExit && (
                <div className="fixed inset-0 bg-[#030b18]/90 backdrop-blur-xl flex items-center justify-center z-[200] animate-in fade-in duration-300 px-4">
                    <div className="relative bg-[#0c162b] border border-indigo-400/20 rounded-3xl sm:rounded-[40px] p-6 sm:p-10 text-center w-full max-w-[400px] shadow-[0_50px_100px_rgba(0,0,0,0.8)] space-y-6 sm:space-y-8 overflow-hidden">

                        {/* Decorative HUD Ring Background */}
                        <div className="absolute inset-0 border border-white/5 rounded-[40px] pointer-events-none scale-90"></div>

                        <div className="space-y-2">
                            <div className="w-16 h-1 bg-red-500 mx-auto rounded-full mb-4"></div>
                            <p className="text-[10px] font-black text-red-500 uppercase tracking-[0.5em]">Warning: Session Interruption</p>
                            <h2 className="text-3xl font-black text-white tracking-tighter uppercase">ABORT_GAME?</h2>
                        </div>

                        <div className="flex flex-col gap-4">
                            <button
                                onClick={() => {
                                    const exitFS = document.exitFullscreen ||
                                        (document as any).webkitExitFullscreen ||
                                        (document as any).mozCancelFullScreen ||
                                        (document as any).msExitFullscreen;

                                    if (exitFS && (document.fullscreenElement || (document as any).webkitFullscreenElement)) {
                                        exitFS.call(document);
                                    }
                                    navigate(-1);
                                }}
                                className="w-full bg-red-500 text-white font-black py-5 rounded-2xl hover:bg-red-600 transition-all shadow-[0_10px_30px_rgba(239,68,68,0.3)] uppercase tracking-widest text-sm"
                            >
                                Confirm Disconnect
                            </button>

                            <button
                                onClick={() => setConfirmExit(false)}
                                className="w-full bg-white/5 text-gray-400 font-black py-5 rounded-2xl hover:bg-white/10 hover:text-white transition-all border border-white/5 uppercase tracking-widest text-sm"
                            >
                                Resume Transmission
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ✅ PREMIUM MOBILE RELATED GAMES MODAL */}
            {showRelatedModal && (
                <div className="fixed inset-0 z-[300] bg-[#080E1A]/95 backdrop-blur-3xl flex flex-col xl:hidden animate-in fade-in duration-500">
                    {/* Header HUD */}
                    <div className="px-4 sm:px-8 py-6 sm:py-10 flex items-center justify-between border-b border-white/10 bg-black/20">
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em]">Neural Expansion</p>
                            <h2 className="text-3xl font-black text-white uppercase tracking-tighter">SIMILAR_UNITS</h2>
                        </div>
                        <button
                            onClick={() => setShowRelatedModal(false)}
                            className="w-16 h-16 bg-white/5 border border-white/10 rounded-[24px] flex items-center justify-center text-2xl hover:bg-red-500/20 hover:text-red-500 transition-all"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Scrollable Grid */}
                    <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-4 sm:space-y-6 custom-scroll">
                        <div className="grid grid-cols-1 gap-4">
                            {related.map((item, idx) => (
                                <Link
                                    key={item.id}
                                    to={`/play/${item.slug}`}
                                    onClick={() => setShowRelatedModal(false)}
                                    className="group flex items-center gap-4 sm:gap-6 bg-white/5 border border-white/5 p-4 sm:p-5 rounded-2xl sm:rounded-[32px] hover:bg-aurora-primary/10 transition-all duration-500"
                                    style={{ animation: `fade-in-up 0.5s ease-out forwards ${idx * 60}ms` }}
                                >
                                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-2xl sm:rounded-[20px] overflow-hidden border border-white/10">
                                        <img src={item.thumb} className="w-full h-full object-cover" alt="" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[10px] font-black text-indigo-400/60 uppercase tracking-widest mb-1">{item.category || 'Arcade'}</p>
                                        <h3 className="text-base sm:text-xl font-bold text-white truncate">{item.title}</h3>
                                        <p className="text-[10px] font-bold text-gray-500 mt-1 uppercase tracking-widest">Transmit Signal →</p>
                                    </div>
                                    <div className="text-indigo-400 font-black text-2xl pr-2">
                                        ▶
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Footer HUD Decor */}
                    <div className="px-8 py-6 border-t border-white/5 bg-black/40 text-center">
                        <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.8em]">DeepMind Core Interface v2.0</p>
                    </div>

                    <style>{`
                        @keyframes fade-in-up {
                            from { opacity: 0; transform: translateY(20px); }
                            to { opacity: 1; transform: translateY(0); }
                        }
                    `}</style>
                </div>
            )}
        </div>
    );
}
