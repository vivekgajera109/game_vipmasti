import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { slugify } from "../utils/slugify";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoriteStore } from "../store/useFavoriteStore";

interface Game {
    id: string | number;
    title: string;
    thumb?: string;
    category?: string;
}

export default function Favorites() {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const [games, setGames] = useState<Game[]>([]);
    const { favorites, toggleFavorite, loadFavorites } = useFavoriteStore();

    // Fetch full game list and filter favorites
    useEffect(() => {
        loadFavorites(user?.id);
    }, [user, loadFavorites]);

    // Fetch full game list and filter favorites
    useEffect(() => {
        if (favorites.length === 0) {
            setGames([]);
            return;
        }

        fetch("https://gamemonetize.com/feed.php?format=0&num=500&page=1")
            .then((res) => res.json())
            .then((data) => {
                const list: Game[] = Array.isArray(data) ? data : data.games || [];
                const filtered = list.filter((g) => favorites.includes(String(g.id)));
                setGames(filtered);
            });
    }, [favorites]);

    // Remove from favorites
    const removeFavorite = async (id: string | number) => {
        const game = games.find(g => g.id === id);
        await toggleFavorite(id, game?.title || "", user?.id);
    };

    return (
        <div className="min-h-screen bg-[#030b18] text-white pb-28 relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-[20%] right-[-5%] w-[35%] h-[35%] bg-cyan-600/10 blur-[120px] rounded-full pointer-events-none"></div>

            <Helmet>
                <title>My Library - Favorite Games | PlayNexa</title>
                <meta name="description" content="Access your personalized collection of premium HTML5 games on PlayNexa." />
            </Helmet>

            {/* ✅ HERO SECTION */}
            <div className="relative pt-24 sm:pt-32 pb-10 sm:pb-16 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="space-y-4 animate-in slide-in-from-left duration-1000">
                        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] text-indigo-400/80 mb-2 min-h-[44px]">
                            <Link to="/" className="hover:text-white transition py-2">Home</Link>
                            <span>/</span>
                            <span className="text-white">Favorites</span>
                        </div>
                        <h1 className="text-[clamp(2.5rem,8vw,5rem)] font-black leading-none tracking-tighter">
                            MY <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-cyan-400 drop-shadow-[0_0_30px_rgba(79,70,229,0.3)]">LIBRARY</span>
                        </h1>
                        <p className="text-gray-400 text-sm sm:text-base md:text-xl max-w-xl font-medium">
                            Your hand-picked collection of the best games. Instant access, anywhere.
                        </p>
                    </div>

                    <div className="flex items-center gap-6 animate-in fade-in zoom-in duration-1000">
                        {games.length > 0 && (
                            <div className="text-right hidden sm:block glass-solaris-light px-6 py-3 rounded-2xl border-indigo-500/10">
                                <p className="text-[10px] sm:text-[11px] font-black uppercase tracking-[0.2em] text-indigo-400/60 mb-0.5">Total Collection</p>
                                <p className="text-2xl sm:text-3xl font-black">{games.length} <span className="text-[10px] sm:text-xs text-gray-500 uppercase tracking-widest font-bold">Games</span></p>
                            </div>
                        )}
                        <button
                            onClick={() => navigate('/')}
                            className="glass-solaris-light text-white px-5 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold hover:bg-white/10 transition-all active:scale-95 flex items-center gap-2 sm:gap-3 text-sm sm:text-base min-h-[48px]"
                        >
                            <span>➕</span> ADD MORE
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
                {/* ✅ If No Favorites */}
                {favorites.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 sm:py-32 text-center animate-in fade-in slide-in-from-bottom duration-700 px-4">
                        <div className="w-24 h-24 sm:w-32 sm:h-32 glass-solaris rounded-full flex items-center justify-center text-4xl sm:text-5xl mb-6 sm:mb-8 border-indigo-500/20">
                            🌌
                        </div>
                        <h2 className="text-xl sm:text-2xl md:text-3xl font-black mb-3 sm:mb-4">Your library is lonely</h2>
                        <p className="text-gray-400 max-w-md text-sm sm:text-base md:text-lg mb-8 sm:mb-10 font-medium">
                            Looks like you haven't saved any games yet. Start exploring and heart the games you love!
                        </p>
                        <button
                            onClick={() => navigate("/")}
                            className="bg-aurora-primary text-white font-black px-8 sm:px-12 py-4 sm:py-5 rounded-xl sm:rounded-2xl text-base sm:text-lg hover:scale-105 hover:shadow-[0_0_50px_#4f46e566] transition-all flex items-center gap-3 min-h-[52px]"
                        >
                            🕹️ BROWSE TOP GAMES
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-6">
                        {games.map((game, idx) => (
                            <div
                                key={game.id}
                                className="group relative glass-solaris-light rounded-2xl sm:rounded-3xl overflow-hidden hover:scale-[1.03] sm:hover:scale-105 hover:border-indigo-400/30 transition-all duration-500 animate-in fade-in zoom-in"
                                style={{ transitionDelay: `${idx * 50}ms` }}
                            >
                                <Link to={`/${slugify(game.title)}`} className="block">
                                    <div className="relative aspect-[4/3] overflow-hidden">
                                        <img
                                            src={game.thumb}
                                            alt={game.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <div className="bg-aurora-primary text-white w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center font-black shadow-xl">▶</div>
                                        </div>
                                    </div>

                                    <div className="p-3 sm:p-4 glass-solaris-light border-x-0 border-b-0">
                                        <p className="text-center text-[10px] font-black uppercase tracking-widest text-indigo-400/80 mb-1">{game.category}</p>
                                        <p className="text-center text-xs sm:text-sm font-bold text-gray-200 line-clamp-1 group-hover:text-white transition-colors">
                                            {game.title}
                                        </p>
                                    </div>
                                </Link>

                                <button
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        removeFavorite(game.id);
                                    }}
                                    className="absolute top-2 right-2 sm:top-3 sm:right-3 w-9 h-9 sm:w-10 sm:h-10 glass-solaris-light rounded-full flex items-center justify-center text-xs sm:text-sm hover:bg-red-500 hover:border-red-400 transition-all shadow-xl z-20 min-h-[36px]"
                                    title="Unfavorite"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* ✅ Back To Top Button */}
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="fixed bottom-6 right-4 sm:bottom-8 sm:right-8 z-[100] bg-aurora-primary text-white w-12 h-12 sm:w-14 sm:h-14 rounded-full font-black shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center min-h-[48px] text-lg sm:text-xl"
            >
                ↑
            </button>
        </div>
    );
}
