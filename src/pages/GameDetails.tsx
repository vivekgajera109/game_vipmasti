import { useParams, useNavigate, Link } from "react-router-dom";
import { useEffect, useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoriteStore } from "../store/useFavoriteStore";
import { slugify } from "../utils/slugify";
import { getGameStats } from "../utils/stats";

interface Game {
  id: string | number;
  title: string;
  thumb?: string;
  url?: string;
  description?: string;
  category?: string;
  instructions?: string;
  slug?: string;
}

export default function GameDetails() {
  const { slug } = useParams(); // ✅ reading slug from URL
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { favorites, toggleFavorite: globalToggle, loadFavorites } = useFavoriteStore();

  const [game, setGame] = useState<Game | null>(null);
  const [related, setRelated] = useState<Game[]>([]);
  const [recent, setRecent] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites(user?.id);
  }, [user, loadFavorites]);

  // ✅ Toggle favorite
  const toggleFavorite = async () => {
    if (!game) return;
    await globalToggle(game.id, game.title, user?.id);
  };

  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Play ${game?.title} on PlayNexa`,
          text: `Check out this cool game: ${game?.title}`,
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  const stats = useMemo(() => game ? getGameStats(game.id) : null, [game]);

  useEffect(() => {
    fetch("https://gamemonetize.com/feed.php?format=0&num=500&page=1")
      .then((res) => res.json())
      .then((data) => {
        const list: Game[] = Array.isArray(data) ? data : data.games || [];

        // ✅ add slug to all games
        const mapped = list.map((g) => ({
          ...g,
          slug: slugify(g.title),
        }));

        // ✅ 1️⃣ Try finding game by slug
        let found = mapped.find((g) => g.slug === slug);

        // ✅ 2️⃣ If slug not matched, check if slug is ID (refresh safety)
        if (!found && slug) {
          found = mapped.find((g) => String(g.id) === slug);
          if (found) navigate(`/${found.slug}`, { replace: true });
        }

        setGame(found || null);

        if (found) {
          // ✅ Save Recently Played
          const stored = JSON.parse(localStorage.getItem("recent") || "[]");
          const updated = [
            String(found.id),
            ...stored.filter((x: string) => x !== String(found.id)),
          ].slice(0, 15);

          localStorage.setItem("recent", JSON.stringify(updated));

          setRecent(
            mapped.filter((g) => updated.includes(String(g.id))).reverse()
          );

          // ✅ Related by category
          setRelated(
            mapped
              .filter(
                (g) => g.id !== found.id && g.category === found.category
              )
              .sort(() => Math.random() - 0.5)
              .slice(0, 12)
          );
        }
      })
      .finally(() => setLoading(false));
  }, [slug, navigate]);

  /* ✅ Premium Loader */
  if (loading)
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-[#080E1A] text-white">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-lg opacity-80 animate-pulse font-bold tracking-widest text-indigo-400">LOADING HUB...</p>
      </div>
    );

  if (!game)
    return (
      <div className="min-h-screen bg-[#030b18] flex flex-col items-center justify-center text-white px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-indigo-500/5 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="relative z-10 space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="space-y-2">
            <p className="text-indigo-400 font-black uppercase tracking-[0.5em] text-xs">Error Code: NULL_DATA</p>
            <h1 className="text-[100px] sm:text-[150px] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-indigo-400 to-white/20 select-none">
              LOST
            </h1>
            <div className="w-24 h-2 bg-indigo-500 mx-auto rounded-full shadow-[0_0_20px_rgba(79,70,229,0.5)]"></div>
          </div>

          <div className="space-y-4 max-w-md mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight">GAME NOT FOUND.</h2>
            <p className="text-gray-500 text-lg font-medium leading-relaxed">
              The game you're looking for doesn't exist in our current database. It might have been retired.
            </p>
          </div>

          <div className="pt-6">
            <Link
              to="/"
              className="bg-aurora-primary text-white font-black px-12 py-5 rounded-2xl text-lg hover:scale-110 hover:shadow-[0_0_50px_rgba(79,70,229,0.4)] active:scale-95 transition-all inline-flex items-center gap-3"
            >
              ⬅ SEARCH OTHER TITLES
            </Link>
          </div>
        </div>
      </div>
    );

  /* ✅ Redesigned Premium UI */
  return (
    <div className="min-h-screen bg-[#030b18] text-white pb-28 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 blur-[120px] rounded-full -translate-y-1/2"></div>

      {game && (
        <Helmet>
          <title>{`Play ${game.title} - Free Online at PlayNexa`}</title>
          <meta name="description" content={game.description || `Play ${game.title} online for free. Explore more ${game.category} games on PlayNexa.`} />
          <meta property="og:image" content={game.thumb} />
          <meta name="twitter:card" content="summary_large_image" />
        </Helmet>
      )}

      {/* Hero Section with Parallax-style Background */}
      <div className="relative w-full h-[30vh] sm:h-[45vh] md:h-[55vh] lg:h-[65vh]">
        <div className="absolute inset-0">
          <img
            src={game.thumb}
            alt=""
            className="w-full h-full object-cover opacity-30 blur-sm scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#030b18]/50 via-[#030b18]/80 to-[#030b18]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 h-full flex flex-col justify-end pb-4 sm:pb-12 md:pb-24 lg:pb-32">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-indigo-400/80 mb-2 sm:mb-4 md:mb-6 animate-in slide-in-from-left duration-700">
            <Link to="/" className="hover:text-white transition">Home</Link>
            <span className="opacity-40">/</span>
            <span className="text-gray-400">{game.category}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-6 md:gap-8">
            <div className="space-y-1 sm:space-y-3 md:space-y-4 max-w-2xl animate-in fade-in slide-in-from-bottom duration-1000">
              <h1 className="text-[clamp(1.5rem,5vw,4.5rem)] font-black tracking-tighter leading-[1.05]">{game.title}</h1>
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="flex items-center gap-0.5 text-yellow-400 text-xs sm:text-base">
                  {stats?.stars || "⭐⭐⭐⭐⭐"}
                </div>
                <span className="text-[10px] sm:text-sm font-bold text-gray-400 tracking-wide uppercase">
                  {stats?.rating} Rating • {stats?.players} Players
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 sm:gap-4 animate-in fade-in zoom-in duration-1000">
              <button
                onClick={() => navigate(`/play/${game.slug}`)}
                className="bg-aurora-primary text-white px-5 sm:px-10 py-3 sm:py-5 rounded-xl sm:rounded-2xl font-black text-xs sm:text-lg hover:scale-105 transition-all shadow-[0_20px_40px_rgba(79,70,229,0.2)] hover:shadow-[0_20px_50px_rgba(79,70,229,0.4)] flex items-center gap-2 sm:gap-3 min-h-[48px]"
              >
                ▶ PLAY NOW
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite();
                }}
                className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center border transition-all duration-300 text-lg sm:text-2xl ${favorites.includes(String(game.id)) ? 'bg-red-500/20 border-red-500 text-red-500' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
              >
                {favorites.includes(String(game.id)) ? "❤️" : "🤍"}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-2 sm:-mt-8 md:-mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">

          {/* Left: About & Instructions */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-6 order-2 lg:order-1">
            <div className="glass-solaris p-4 sm:p-6 md:p-10 space-y-3 sm:space-y-6 md:space-y-8">
              <section className="space-y-3 sm:space-y-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold flex items-center gap-2 sm:gap-3">
                  <span className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400 text-sm sm:text-lg">📝</span>
                  About the Game
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm sm:text-base md:text-lg">
                  {game.description || "No description available for this game."}
                </p>
              </section>

              <div className="h-px bg-white/5 w-full"></div>

              <section className="space-y-3 sm:space-y-4">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold flex items-center gap-2 sm:gap-3">
                  <span className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400 text-sm sm:text-lg">🎮</span>
                  How to Play
                </h3>
                <div className="glass-solaris-light rounded-xl sm:rounded-2xl p-4 sm:p-6 text-gray-300 leading-relaxed text-sm sm:text-base border-white/5">
                  {game.instructions || "Use your mouse or keyboard to play! Specific instructions are mentioned in the game screen."}
                </div>
              </section>
            </div>

            {/* ✅ PREMIUM SIMILAR GAMES SECTION */}
            {related.length > 0 && (
              <div className="space-y-6 sm:space-y-10 pt-2 sm:pt-4">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 group px-2">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-px bg-indigo-500"></div>
                      <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.4em]">Expansion Content</p>
                    </div>
                    <h3 className="text-xl sm:text-2xl md:text-4xl font-black tracking-tighter uppercase">
                      YOU MIGHT <span className="text-gray-500/60 group-hover:text-white transition-colors duration-1000 uppercase">ALSO LIKE...</span>
                    </h3>
                  </div>
                </div>

                <div className="flex overflow-x-auto pb-6 sm:pb-8 gap-3 sm:gap-6 no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 md:grid md:grid-cols-2 lg:grid-cols-4 md:mx-0 md:px-0">
                  {related.slice(0, 4).map((item, idx) => (
                    <Link
                      key={item.id}
                      to={`/${item.slug}`}
                      className="group relative glass-solaris-light rounded-xl sm:rounded-2xl md:rounded-[32px] overflow-hidden hover:scale-105 hover:border-indigo-400/30 transition-all duration-500 animate-in fade-in slide-in-from-bottom-8 shrink-0 w-[65vw] sm:w-[45vw] md:w-auto"
                      style={{ transitionDelay: `${idx * 100}ms` }}
                    >
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={item.thumb}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                          alt={item.title}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#030b18] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                          <div className="bg-aurora-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-black shadow-[0_0_30px_rgba(79,70,229,0.5)] translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            ▶
                          </div>
                        </div>
                      </div>
                      <div className="p-3 sm:p-4 glass-solaris-light border-x-0 border-b-0">
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo-400/60 mb-1 group-hover:text-indigo-400 transition-colors">
                          {item.category || 'Arcade'}
                        </p>
                        <h3 className="text-[11px] sm:text-xs font-bold text-gray-200 line-clamp-1 group-hover:text-white transition-colors">
                          {item.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: Sidebar Actions & Meta */}
          <div className="space-y-3 sm:space-y-6 order-1 lg:order-2">
            {/* Visual Card */}
            <div className="glass-solaris p-4 sm:p-4 md:p-6 space-y-4 sm:space-y-6">
              {/* Game Image */}
              <img
                src={game.thumb}
                className="w-full aspect-square object-cover rounded-xl sm:rounded-2xl shadow-2xl border-2 sm:border-4 border-white/5"
                alt={game.title}
              />

              {/* Compact mobile layout, regular on tablet+ */}
              <div className="flex sm:flex-col gap-3 sm:gap-4 sm:space-y-0">
                {/* Category */}
                <div className="flex-1 sm:flex sm:justify-between sm:items-center">
                  <span className="block sm:inline text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 sm:mb-0">Category</span>
                  <span className="inline-block glass-solaris-light px-2 sm:px-3 py-1 rounded-lg text-indigo-400 font-bold text-xs sm:text-sm border-white/10">{game.category}</span>
                </div>

                {/* Platform */}
                <div className="flex-1 sm:flex sm:justify-between sm:items-center">
                  <span className="block sm:inline text-[10px] sm:text-xs font-bold uppercase tracking-widest text-gray-500 mb-1 sm:mb-0">Platform</span>
                  <span className="text-white font-bold text-xs sm:text-sm">HTML5</span>
                </div>
              </div>

              {/* Status - full width */}
              <div className="flex justify-between items-center text-xs sm:text-sm pt-2 sm:pt-0 border-t sm:border-t-0 border-white/5">
                <span className="text-gray-500 font-bold uppercase tracking-widest">Status</span>
                <span className="flex items-center gap-2 text-green-400 font-bold">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  Online
                </span>
              </div>

              <button
                onClick={handleShare}
                className={`w-full flex items-center justify-center gap-2 sm:gap-3 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-xs sm:text-base transition border ${shared ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400' : 'bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20'}`}
              >
                <span>{shared ? "✅" : "🔗"}</span> {shared ? "Link Copied!" : "Share with Friends"}
              </button>
            </div>

            {/* Ad Space Placeholder */}
            <div className="glass-solaris-light p-4 sm:p-6 md:p-8 flex flex-col items-center justify-center text-center space-y-3 sm:space-y-4 rounded-3xl">
              <div className="w-12 h-12 bg-indigo-500/20 rounded-full flex items-center justify-center text-indigo-400 font-bold">💎</div>
              <p className="text-sm font-bold text-indigo-400/80 uppercase tracking-widest">Premium Rewards</p>
              <p className="text-xs text-gray-500">Play more games and unlock cool achievements!</p>
            </div>

            {/* ✅ PREMIUM HISTORY / RECENTLY PLAYED HUD */}
            {recent.length > 1 && (
              <div className="space-y-4 sm:space-y-6 pt-2 sm:pt-4">
                <div className="flex items-center gap-3 px-2">
                  <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></div>
                  <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-red-500/80">Personal Archive</h4>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  {recent.slice(1, 4).map((item, idx) => (
                    <Link
                      key={item.id}
                      to={`/${item.slug}`}
                      className="group flex items-center gap-3 sm:gap-4 glass-solaris-light p-2 sm:p-3 rounded-xl sm:rounded-2xl transition-all duration-500 hover:border-indigo-400/20"
                      style={{ animation: `fade-in-right 0.5s ease-out forwards ${idx * 100}ms` }}
                    >
                      <div className="relative w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 shrink-0 overflow-hidden rounded-lg sm:rounded-xl border border-white/10 group-hover:border-indigo-400/30 transition-colors">
                        <img src={item.thumb} className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700" alt="" />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[9px] font-black text-gray-600 uppercase tracking-widest mb-0.5 group-hover:text-indigo-400 transition-colors">Fragment // {idx + 1}</p>
                        <p className="text-[11px] sm:text-sm font-bold text-gray-300 truncate group-hover:text-white transition-colors">{item.title}</p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity pr-2 text-indigo-400 font-black text-lg">
                        ▶
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div >
  );
}
