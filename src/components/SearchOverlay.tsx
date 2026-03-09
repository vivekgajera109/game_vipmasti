import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { slugify } from "../utils/slugify";

interface Game {
    id: string | number;
    title: string;
    thumb?: string;
}

export default function SearchOverlay({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const navigate = useNavigate();
    const [query, setQuery] = useState("");
    const [games, setGames] = useState<Game[]>([]);
    const [results, setResults] = useState<Game[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            setQuery("");
            setResults([]);
            return;
        }

        setLoading(true);
        fetch("https://gamemonetize.com/feed.php?format=0&num=500&page=1")
            .then((res) => res.json())
            .then((data) => {
                const list = Array.isArray(data) ? data : data.games || [];
                setGames(list);
            })
            .finally(() => setLoading(false));
    }, [isOpen]);

    useEffect(() => {
        if (query.trim().length > 1) {
            const filtered = games.filter((g) =>
                g.title.toLowerCase().includes(query.toLowerCase())
            ).slice(0, 8);
            setResults(filtered);
        } else {
            setResults([]);
        }
    }, [query, games]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] bg-[#030b18]/95 backdrop-blur-[80px] flex flex-col items-center pt-20 sm:pt-24 px-4 sm:px-6 animate-in fade-in duration-300">

            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-5 right-4 sm:top-8 sm:right-8 text-white text-2xl sm:text-3xl hover:scale-110 transition opacity-60 hover:opacity-100 w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-full glass-solaris-light min-h-[44px]"
            >
                ✕
            </button>

            <div className="w-full max-w-2xl">
                <div className="relative group">
                    <span className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 text-xl sm:text-2xl opacity-50 group-focus-within:opacity-100 transition">🔍</span>
                    <input
                        autoFocus
                        type="text"
                        placeholder="Search for your favorite games..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full glass-solaris rounded-2xl sm:rounded-3xl py-4 sm:py-6 pl-12 sm:pl-16 pr-4 sm:pr-6 text-base sm:text-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition min-h-[52px] sm:min-h-[72px] placeholder:text-gray-500"
                    />
                </div>

                {/* Results Area */}
                <div className="mt-6 sm:mt-10 overflow-y-auto max-h-[55vh] sm:max-h-[60vh] no-scrollbar pb-10">
                    {loading && (
                        <div className="text-center py-10">
                            <div className="w-10 h-10 border-4 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-gray-400 text-sm sm:text-base">Scanning library...</p>
                        </div>
                    )}

                    {!loading && results.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                            {results.map((game) => (
                                <div
                                    key={game.id}
                                    onClick={() => {
                                        navigate(`/${slugify(game.title)}`);
                                        onClose();
                                    }}
                                    className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 glass-solaris-light rounded-xl sm:rounded-2xl hover:bg-white/10 hover:border-indigo-500/30 cursor-pointer transition group min-h-[72px]"
                                >
                                    <img
                                        src={game.thumb}
                                        alt={game.title}
                                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg sm:rounded-xl object-cover shadow-lg group-hover:scale-105 transition flex-shrink-0"
                                    />
                                    <p className="font-semibold text-sm sm:text-base text-gray-200 group-hover:text-indigo-400 transition line-clamp-2">
                                        {game.title}
                                    </p>
                                </div>
                            ))}
                        </div>
                    )}

                    {!loading && query.length > 1 && results.length === 0 && (
                        <div className="text-center py-10 opacity-50">
                            <p className="text-xl sm:text-2xl mb-2">😭</p>
                            <p className="text-sm sm:text-base">No games matched your search.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
