import { useEffect, useMemo, useState } from "react";
import { useSearchParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import AdBanner from "../components/AdBanner";
import SideAd from "../components/SideAd";
import { slugify } from "../utils/slugify";
import { useAuthStore } from "../store/useAuthStore";
import { useFavoriteStore } from "../store/useFavoriteStore";

interface Game {
  id: string | number;
  title: string;
  thumb?: string;
  category?: string;
}

export default function Home() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);

  // Search, Filter, Sort
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [sort, setSort] = useState(searchParams.get("sort") || "Newest");

  // Recently Played
  const [recent, setRecent] = useState<Game[]>([]);
  const { favorites, toggleFavorite: globalToggle, loadFavorites } = useFavoriteStore();
  const { user } = useAuthStore();

  useEffect(() => {
    const qCat = searchParams.get("category");
    const qSort = searchParams.get("sort");
    if (qCat) setCategory(qCat);
    if (qSort) setSort(qSort);
  }, [searchParams]);

  // Pagination / Infinite Scroll
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<"pagination" | "infinite">("pagination");
  const gamesPerPage = 24;

  useEffect(() => {
    fetch("https://gamemonetize.com/feed.php?format=0&num=500&page=1")
      .then((res) => res.json())
      .then((data) => {
        const list = Array.isArray(data) ? data : data.games || [];
        setGames(list);

        const stored = JSON.parse(localStorage.getItem("recent") || "[]");
        const matched = list.filter((g: Game) => stored.includes(String(g.id)));
        setRecent(matched.reverse());
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const list = games.map((g) => g.category).filter((c): c is string => !!c);
    return Array.from(new Set(list));
  }, [games]);

  const filtered = useMemo(() => {
    return games
      .filter((g) => {
        const matchTitle = g.title.toLowerCase().includes(search.toLowerCase());
        const matchCat = category === "All" || g.category === category;
        return matchTitle && matchCat;
      })
      .sort((a, b) => {
        if (sort === "A-Z") return a.title.localeCompare(b.title);
        if (sort === "Z-A") return b.title.localeCompare(a.title);
        if (sort === "Random") return Math.random() - 0.5;
        return 0;
      });
  }, [games, search, category, sort]);

  const trending = useMemo(
    () => [...games].sort(() => Math.random() - 0.5).slice(0, 12),
    [games]
  );

  const totalPages = Math.ceil(filtered.length / gamesPerPage);

  // Logic for display games
  const currentGames = useMemo(() => {
    if (viewMode === "pagination") {
      const startIndex = (currentPage - 1) * gamesPerPage;
      return filtered.slice(startIndex, startIndex + gamesPerPage);
    } else {
      return filtered.slice(0, currentPage * gamesPerPage);
    }
  }, [filtered, currentPage, viewMode]);

  useEffect(() => setCurrentPage(1), [search, category, sort, viewMode]);

  const handlePlay = (id: string | number) => {
    const stored: string[] = JSON.parse(localStorage.getItem("recent") || "[]");
    const updated = [String(id), ...stored.filter((x) => x !== String(id))].slice(
      0,
      30
    );
    localStorage.setItem("recent", JSON.stringify(updated));
  };

  const playRandom = () => {
    const random = games[Math.floor(Math.random() * games.length)];
    if (random) navigate(`/${slugify(random.title)}`);
  };

  useEffect(() => {
    loadFavorites(user?.id);
  }, [user, loadFavorites]);

  const toggleFavorite = async (id: string | number) => {
    const game = games.find(g => String(g.id) === String(id));
    if (!game) return;
    await globalToggle(id, game.title, user?.id);
  };

  // Back to Top Visibility
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.pageYOffset > 400) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 400) {
        setShowScroll(false);
      }
    };

    window.addEventListener("scroll", checkScrollTop);
    return () => window.removeEventListener("scroll", checkScrollTop);
  }, [showScroll]);

  return (
    <div className="min-h-screen bg-[#030b18] text-white pb-28 relative overflow-x-hidden">
      {/* Decorative Background Blobs */}
      <div className="absolute top-[-5%] sm:top-[-10%] left-[-10%] w-[60%] sm:w-[40%] h-[40%] bg-indigo-500/5 blur-[80px] sm:blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[20%] right-[-5%] w-[40%] sm:w-[30%] h-[30%] bg-blue-500/5 blur-[60px] sm:blur-[100px] rounded-full pointer-events-none"></div>

      <Helmet>
        <title>PlayNexa - Play 500+ Free Online Games Instantly</title>
        <meta name="description" content="Play the best free online games on PlayNexa. No downloads required. Action, Puzzle, Sports, and more premium HTML5 games." />
        <meta property="og:image" content={games[0]?.thumb || ""} />
      </Helmet>

      {/* Main Layout Container with Side Ads */}
      <div className="flex max-w-[1600px] mx-auto relative">

        {/* ✅ Left Sidebar Advertisement - Fixed HUD */}
        <aside className="hidden xl:flex w-32 sticky top-0 h-screen flex-col items-center pt-32 pb-10 px-2 shrink-0 z-40">
          <SideAd />
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* ✅ ULTRA-PREMIUM DASHBOARD HERO SECTION */}
          <div className="relative pt-20 sm:pt-32 pb-20 sm:pb-40 px-4 sm:px-6 overflow-hidden min-h-[500px] sm:min-h-[700px]">
            {/* Dynamic Background Image Layer (Blurred) */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-30">
              {games.length > 0 && (
                <img
                  src={games[10]?.thumb}
                  className="w-full h-full object-cover blur-[80px] scale-125"
                  loading="eager"
                  fetchPriority="high"
                  alt=""
                />
              )}
              <div className="absolute inset-0 bg-[#030b18] opacity-80"></div>
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#030b18]/50 to-[#030b18]"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
              <div className="grid lg:grid-cols-12 gap-12 items-center">

                {/* Left: Branding & Action HUD */}
                <div className="lg:col-span-7 space-y-10 animate-in slide-in-from-left duration-1000">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="px-4 py-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-[9px] font-black uppercase tracking-[0.4em] text-indigo-400 shadow-[0_0_20px_rgba(79,70,229,0.1)]">
                        <span className="inline-block w-1.5 h-1.5 bg-indigo-400 rounded-full mr-2 animate-ping"></span>
                        System Online // v2.0.4
                      </div>
                      <div className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-lg text-[9px] font-black uppercase tracking-[0.4em] text-gray-500">
                        Latency: 12ms
                      </div>
                    </div>

                    <h1 className="text-[clamp(2.5rem,8vw,7.5rem)] font-black leading-[0.9] tracking-tighter uppercase">
                      UNLIMIT <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-cyan-400 to-indigo-500 bg-[length:200%_auto] animate-gradient-flow drop-shadow-[0_0_50px_rgba(79,70,229,0.2)]">
                        REALITY
                      </span>
                    </h1>

                    <p className="text-gray-400 text-[clamp(0.875rem,2vw,1.5rem)] max-w-xl leading-relaxed font-medium">
                      The world's most powerful browser-based arcade. <br className="hidden md:block" />
                      Instant transmission. Zero downloads. Total domination.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-5 pt-4">
                    <button
                      onClick={playRandom}
                      className="group relative bg-aurora-primary text-white font-black px-6 sm:px-12 py-3 sm:py-6 rounded-xl sm:rounded-[24px] text-sm sm:text-xl hover:scale-105 transition-all active:scale-95 shadow-[0_20px_60px_rgba(79,70,229,0.3)] hover:shadow-[0_20_80px_rgba(79,70,229,0.5)] min-h-[48px]"
                    >
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        <span className="text-xl sm:text-2xl">⚡</span> LAUNCH ARENA
                      </span>
                    </button>

                    <button
                      onClick={() => navigate("/favorites")}
                      className="group flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white font-black px-6 sm:px-10 py-3 sm:py-6 rounded-xl sm:rounded-[24px] text-xs sm:text-lg hover:bg-white/10 transition-all active:scale-95 backdrop-blur-xl min-h-[48px]"
                    >
                      <span className="opacity-60 group-hover:opacity-100 transition-opacity">MY LIBRARY</span>
                      <span className="text-lg sm:text-xl group-hover:rotate-12 transition-transform">📁</span>
                    </button>
                  </div>

                  {/* Status Ticker Stats */}
                  <div className="grid grid-cols-3 gap-3 sm:gap-8 pt-4 sm:pt-8 border-t border-white/5 max-w-xl">
                    <div>
                      <p className="text-[0.5rem] sm:text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Global Users</p>
                      <p className="text-base sm:text-2xl font-black text-white tracking-tight">12.4K<span className="text-indigo-400 text-[8px] sm:text-xs">+</span></p>
                    </div>
                    <div>
                      <p className="text-[0.5rem] sm:text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Total Titles</p>
                      <p className="text-base sm:text-2xl font-black text-white tracking-tight">500<span className="text-indigo-400 text-[8px] sm:text-xs">+</span></p>
                    </div>
                    <div>
                      <p className="text-[0.5rem] sm:text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">Daily Plays</p>
                      <p className="text-base sm:text-2xl font-black text-white tracking-tight">48K<span className="text-indigo-400 text-[8px] sm:text-xs">+</span></p>
                    </div>
                  </div>
                </div>

                {/* Right: Featured Cinematic Preview Card */}
                <div className="lg:col-span-5 hidden lg:block relative group animate-in slide-in-from-right duration-1000 delay-200">
                  {/* Decorative holographic rings */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-[120%] h-[120%] border border-indigo-500/10 rounded-full animate-pulse-slow"></div>
                    <div className="absolute w-[140%] h-[140%] border border-cyan-500/5 rounded-full animate-pulse"></div>
                  </div>

                  <div className="relative aspect-[4/5] glass-solaris rounded-[56px] p-6 overflow-hidden group-hover:border-indigo-500/30 transition-colors duration-700">
                    {games.length > 0 ? (
                      <img
                        src={games[2]?.thumb}
                        className="w-full h-full object-cover rounded-[40px] group-hover:scale-110 transition-transform duration-1000 ease-out"
                        alt="Featured"
                        loading="eager"
                        fetchPriority="high"
                      />
                    ) : (
                      <div className="w-full h-full bg-white/5 rounded-[40px] animate-pulse" />
                    )}

                    {/* HUD Elements on Preview */}
                    <div className="absolute top-12 left-12 flex items-center gap-2 px-4 py-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10 overflow-hidden">
                      <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                      <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">Featured Terminal</span>
                    </div>

                    <div className="absolute bottom-10 inset-x-10">
                      <div className="glass-solaris p-8 rounded-[40px] space-y-6 transform group-hover:-translate-y-2 transition-transform duration-700 shadow-2xl">
                        <div className="space-y-2">
                          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em]">Game of the Day</p>
                          <h3 className="text-3xl font-black leading-tight tracking-tighter line-clamp-1">{games[2]?.title || "ELITE STRIKE"}</h3>
                        </div>
                        <button onClick={playRandom} className="w-full bg-aurora-primary text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:scale-105 transition-all group-hover:shadow-[0_0_30px_rgba(79,70,229,0.3)]">
                          <span>TRANSMIT SIGNAL</span>
                          <span className="text-xl">▶</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Hidden Global CSS for animations */}
            <style>{`
          @keyframes gradient-flow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient-flow {
            animation: gradient-flow 6s infinite ease-in-out;
          }
          @keyframes pulse-slow {
            0%, 100% { opacity: 0.1; transform: scale(1); }
            50% { opacity: 0.3; transform: scale(1.05); }
          }
          .animate-pulse-slow {
            animation: pulse-slow 8s infinite ease-in-out;
          }
        `}</style>
          </div>

          {/* ✅ PREMIUM SEARCH & FILTERS HUD */}
          <div className="max-w-6xl mx-auto px-3 sm:px-6 mb-12 sm:mb-24 relative z-30 -mt-12 sm:-mt-24">
            <div className="glass-solaris p-3 sm:p-6 rounded-2xl sm:rounded-[48px]">
              <div className="flex flex-col xl:flex-row items-center gap-4 sm:gap-6">

                {/* Terminal Search Input */}
                <div className="relative w-full flex-1 group">
                  <div className="absolute inset-y-0 left-6 sm:left-8 flex items-center pointer-events-none">
                    <span className="text-xl sm:text-2xl group-focus-within:scale-125 transition-transform duration-500 opacity-50 group-focus-within:opacity-100">🔍</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Search Global Archives..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl sm:rounded-[32px] py-3 sm:py-6 pl-12 sm:pl-20 pr-4 sm:pr-8 text-xs sm:text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all duration-500 placeholder:text-gray-500 font-bold text-white min-h-[48px]"
                  />
                  {/* Subtle Scanline Effect on Input */}
                  <div className="absolute inset-px rounded-[24px] sm:rounded-[32px] pointer-events-none opacity-5 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-10"></div>
                </div>

                {/* Sort & Flow Control HUD */}
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full xl:w-auto">
                  <div className="relative w-full sm:w-48 xl:w-64">
                    <p className="absolute -top-2.5 left-4 px-2 bg-[#0c162b] text-[8px] font-black uppercase tracking-widest text-gray-500 z-10">Sort</p>
                    <select
                      value={sort}
                      onChange={(e) => setSort(e.target.value)}
                      className="w-full appearance-none glass-solaris-light rounded-lg sm:rounded-2xl px-4 sm:px-8 py-3 sm:py-5 text-[9px] sm:text-sm font-black focus:outline-none hover:border-indigo-500/20 cursor-pointer transition-all pr-10 sm:pr-14 tracking-wider uppercase text-gray-300 min-h-[44px]"
                    >
                      <option value="Newest" className="bg-[#0c162b]">🕒 Newest</option>
                      <option value="A-Z" className="bg-[#0c162b]">🔠 Alpha Asc.</option>
                      <option value="Z-A" className="bg-[#0c162b]">🔡 Alpha Desc.</option>
                      <option value="Random" className="bg-[#0c162b]">🎲 Entropy</option>
                    </select>
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none opacity-30 text-[10px]">▼</div>
                  </div>

                  <div className="flex items-center w-full sm:w-auto glass-solaris-light p-1.5 sm:p-2 rounded-xl sm:rounded-2xl">
                    <button
                      onClick={() => setViewMode("pagination")}
                      className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 min-h-[40px] ${viewMode === "pagination" ? "bg-aurora-primary text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]" : "text-gray-500 hover:text-gray-300"}`}
                    >
                      Nodes
                    </button>
                    <button
                      onClick={() => setViewMode("infinite")}
                      className={`flex-1 sm:flex-none px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 min-h-[40px] ${viewMode === "infinite" ? "bg-aurora-primary text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]" : "text-gray-500 hover:text-gray-300"}`}
                    >
                      Stream
                    </button>
                  </div>
                </div>
              </div>

              {/* Module Navigation (Categories) */}
              <div className="mt-4 sm:mt-8 flex items-center gap-3 sm:gap-4 overflow-x-auto pb-4 no-scrollbar border-t border-white/5 pt-6 sm:pt-8">
                <div className="hidden sm:flex items-center gap-2 pr-4 border-r border-white/10">
                  <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest whitespace-nowrap">Library Modules</span>
                </div>
                <button
                  onClick={(e) => {
                    setCategory("All");
                    e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                  }}
                  className={`whitespace-nowrap px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-[9px] sm:text-[11px] font-black uppercase tracking-widest transition-all duration-500 border-2 min-h-[40px] ${category === "All" ? "bg-aurora-primary text-white border-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.4)] scale-105 sm:scale-110" : "bg-white/5 border-transparent text-gray-400 hover:text-white hover:bg-white/10"}`}
                >
                  Universal
                </button>
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={(e) => {
                      setCategory(cat);
                      e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
                    }}
                    className={`whitespace-nowrap px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-[9px] sm:text-[11px] font-black uppercase tracking-widest transition-all duration-500 border-2 min-h-[40px] ${category === cat ? "bg-aurora-primary text-white border-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.4)] scale-105 sm:scale-110" : "bg-white/5 border-transparent text-gray-400 hover:text-white hover:bg-white/10"}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            {search === "" && category === "All" ? (
              <>
                {/* Cinematic Section Dividers */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6 group">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-px bg-indigo-500"></div>
                      <p className="text-[11px] font-black text-indigo-400 uppercase tracking-[0.4em]">High Intensity Activity</p>
                    </div>
                    <h2 className="text-2xl sm:text-5xl font-black tracking-tighter uppercase">
                      POPULAR <span className="text-gray-800 group-hover:text-white transition-colors duration-1000">UPLOADS</span>
                    </h2>
                  </div>
                  <div className="hidden md:block text-right">
                    <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Database Sync: Active</p>
                    <p className="text-xs font-bold text-gray-400">Showing 12 most hyper-active titles</p>
                  </div>
                </div>

                <GameGrid
                  games={trending}
                  favorites={favorites}
                  handlePlay={handlePlay}
                  toggleFavorite={toggleFavorite}
                  isCarousel={true}
                  loading={loading}
                />

                <div className="py-24">
                  <AdBanner />
                </div>

                {recent.length > 0 && (
                  <>
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6 group">
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-px bg-red-500"></div>
                          <p className="text-[11px] font-black text-red-500 uppercase tracking-[0.4em]">Personal Archive</p>
                        </div>
                        <h2 className="text-2xl sm:text-5xl font-black tracking-tighter uppercase">
                          RESUME <span className="text-gray-800 group-hover:text-white transition-colors duration-1000">SESSION</span>
                        </h2>
                      </div>
                    </div>
                    <GameGrid
                      games={recent}
                      favorites={favorites}
                      handlePlay={handlePlay}
                      toggleFavorite={toggleFavorite}
                      isCarousel={true}
                      loading={loading}
                    />
                  </>
                )}

                <div className="flex flex-col md:flex-row md:items-end justify-between mt-16 sm:mt-28 mb-8 sm:mb-12 gap-4 sm:gap-6 group">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-px bg-blue-500"></div>
                      <p className="text-[11px] font-black text-blue-500 uppercase tracking-[0.4em]">Global Mainframe</p>
                    </div>
                    <h2 className="text-2xl sm:text-5xl font-black tracking-tighter uppercase">
                      ALL <span className="text-gray-800 group-hover:text-white transition-colors duration-1000">MODULES</span>
                    </h2>
                  </div>
                </div>
              </>
            ) : (
              <div className="mb-20">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-aurora-primary rounded-[18px] flex items-center justify-center transform group-hover:rotate-[15deg] transition-all shadow-[0_10px_30px_rgba(79,70,229,0.3)]">
                    <span className="text-white font-black text-2xl">P</span>
                  </div>
                  <div>
                    <span className="text-2xl sm:text-3xl font-black tracking-[-0.05em] text-white uppercase leading-none">
                      PLAY<span className="text-indigo-400">NEXA</span>
                    </span>
                  </div>
                </div>
                <h2 className="text-4xl sm:text-8xl font-black tracking-tighter uppercase leading-none">
                  {search ? search : category}
                </h2>
                <p className="text-gray-500 mt-6 font-black text-sm tracking-[0.3em] uppercase">ACCESSING {filtered.length} FRAGMENTED DATA PACKS</p>
              </div>
            )}

            <GameGrid
              games={currentGames}
              favorites={favorites}
              handlePlay={handlePlay}
              toggleFavorite={toggleFavorite}
              loading={loading}
            />

            <div className="py-12">
              <AdBanner />
            </div>

            {/* ✅ REDESIGNED VIEW NAVIGATION */}
            {viewMode === "pagination" ? (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 400, behavior: "smooth" });
                }}
              />
            ) : (
              currentPage < totalPages && (
                <div className="flex flex-col items-center justify-center mt-20 space-y-4">
                  <button
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    className="group relative flex items-center justify-center w-24 h-24 bg-white/5 border border-white/10 rounded-[32px] hover:bg-aurora-primary hover:text-white transition-all duration-700 hover:rotate-90 active:scale-95 shadow-2xl"
                  >
                    <span className="text-3xl group-hover:-rotate-90 transition-transform duration-700 font-black">↓</span>
                    {/* Pulsing ring indicator */}
                    <div className="absolute inset-0 border-2 border-indigo-400 rounded-[32px] animate-ping opacity-0 group-hover:opacity-20"></div>
                  </button>
                  <p className="text-[10px] font-black text-gray-700 uppercase tracking-[0.4em] animate-pulse">Synchronizing Data Stream</p>
                </div>
              )
            )}
          </div>

          {/* ✅ Back To Top Button */}
          {showScroll && (
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="fixed bottom-12 right-12 z-[100] bg-aurora-primary text-white w-14 h-14 rounded-2xl font-black shadow-[0_20px_50px_rgba(79,70,229,0.3)] hover:scale-110 active:scale-95 transition-all duration-500 flex items-center justify-center animate-in fade-in zoom-in"
            >
              <span className="text-xl">↑</span>
            </button>
          )}
        </div>

        {/* ✅ Right Sidebar Advertisement - Fixed HUD */}
        <aside className="hidden xl:flex w-32 sticky top-0 h-screen flex-col items-center pt-32 pb-10 px-2 shrink-0 z-40">
          <SideAd />
        </aside>
      </div>

      {/* Persistent OS Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-20 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* HUD Watermark */}
      <div className="fixed bottom-8 left-12 pointer-events-none opacity-10 hidden xl:block">
        <p className="text-[10px] font-black text-white uppercase tracking-[1em] vertical-text">PLAYNEXA_OS</p>
      </div>

      <style>{`
        .vertical-text {
            writing-mode: vertical-rl;
            text-orientation: mixed;
        }
      `}</style>
    </div>
  );
}

/* ✅ Redesigned Network Node Pagination */
function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="flex flex-col items-center gap-5 sm:gap-8 mt-16 sm:mt-32 mb-8 sm:mb-10 px-4">
      <div className="flex items-center gap-3">
        <div className="h-px w-8 sm:w-12 bg-white/10"></div>
        <p className="text-[9px] sm:text-[10px] font-black text-gray-500 uppercase tracking-[0.3em] sm:tracking-[0.5em]">Node Navigation</p>
        <div className="h-px w-8 sm:w-12 bg-white/10"></div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-center">
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-[20px] glass-solaris-light flex items-center justify-center text-gray-400 hover:bg-aurora-primary hover:text-white disabled:opacity-20 transition-all duration-500 min-h-[44px] text-lg sm:text-xl border-white/10"
        >
          ←
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {getPages().map((page, i) => (
            typeof page === "number" ? (
              <button
                key={i}
                onClick={() => onPageChange(page)}
                className={`w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-[20px] text-xs sm:text-sm font-black transition-all duration-700 relative overflow-hidden group min-h-[44px] ${currentPage === page
                  ? "bg-aurora-primary text-white shadow-[0_0_40px_rgba(79,70,229,0.3)] scale-105 sm:scale-110"
                  : "glass-solaris-light text-gray-400 hover:text-white border-white/10"
                  }`}
              >
                <span className="relative z-10">{String(page).padStart(2, '0')}</span>
                {currentPage === page && (
                  <div className="absolute inset-0 bg-white/10 animate-pulse"></div>
                )}
              </button>
            ) : (
              <div key={i} className="w-8 sm:w-10 text-center text-gray-500 font-black text-sm">...</div>
            )
          ))}
        </div>

        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-[20px] glass-solaris-light flex items-center justify-center text-gray-400 hover:bg-aurora-primary hover:text-white disabled:opacity-20 transition-all duration-500 min-h-[44px] text-lg sm:text-xl border-white/10"
        >
          →
        </button>
      </div>
    </div>
  );
}


/* ✅ Ultra-Premium 'Handheld' Game Card Redesign */
function GameGrid({
  games,
  favorites,
  toggleFavorite,
  handlePlay,
  isCarousel = false,
  loading = false,
}: {
  games: Game[];
  favorites: string[];
  toggleFavorite: (id: string | number) => void;
  handlePlay: (id: string | number) => void;
  isCarousel?: boolean;
  loading?: boolean;
}) {
  const items = loading ? Array.from({ length: isCarousel ? 5 : 10 }) : games;

  return (
    <div className={isCarousel
      ? "flex overflow-x-auto pb-8 gap-6 no-scrollbar -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
      : "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-5 gap-4 sm:gap-8 mb-16"
    }>
      {items.map((game, idx) => {
        if (loading || !game) {
          return (
            <div key={idx} className={`aspect-[4/5] bg-white/5 rounded-3xl animate-pulse ${isCarousel ? 'min-w-[280px]' : ''}`} />
          );
        }
        return (
          <Link
            key={(game as Game).id}
            to={`/${slugify((game as Game).title)}`}
            onClick={() => handlePlay((game as Game).id)}
            className={`group relative glass-solaris-light rounded-2xl sm:rounded-[32px] overflow-hidden hover:scale-105 hover:bg-white/[0.03] transition-all duration-500 animate-in fade-in slide-in-from-bottom-6 shrink-0 ${isCarousel ? 'w-[65vw] sm:w-[55vw] md:w-auto' : ''}`}
            style={{ transitionDelay: `${idx % 10 * 50}ms` }}
          >
            {/* Main Thumbnail Container */}
            <div className="p-2 sm:p-4">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-[24px] bg-white/5">
                <img
                  src={(game as Game).thumb}
                  loading="lazy"
                  alt={(game as Game).title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Play Overlay Signal */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 bg-aurora-primary rounded-[14px] sm:rounded-[18px] flex items-center justify-center transform group-hover:rotate-[15deg] group-hover:scale-110 transition-all shadow-[0_10px_30px_rgba(79,70,229,0.3)]">
                    <span className="text-white font-black text-xl sm:text-2xl">P</span>
                  </div>
                </div>

                {/* Favorite Node */}
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    toggleFavorite((game as Game).id);
                  }}
                  className={`absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center backdrop-blur-xl border transition-all duration-300 z-50 ${favorites.includes(String((game as Game).id))
                    ? 'bg-red-500 border-red-400 text-white shadow-[0_0_20px_rgba(239,68,68,0.4)]'
                    : 'bg-black/40 border-white/10 text-white/60 hover:text-white hover:bg-black/60'
                    }`}
                >
                  {favorites.includes(String((game as Game).id)) ? "❤️" : "🤍"}
                </button>
              </div>
            </div>

            {/* Solid Data Footer */}
            <div className="px-3 sm:px-6 pb-3 sm:pb-6 pt-0 space-y-1">
              <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-[0.2em] sm:tracking-[0.25em] text-indigo-400 opacity-80 group-hover:opacity-100 transition-opacity">
                {(game as Game).category || 'Arcade'}
              </p>
              <h3 className="text-xs sm:text-sm font-bold text-gray-200 line-clamp-1 group-hover:text-white transition-colors">
                {(game as Game).title}
              </h3>
            </div>

            {/* Hover Glow Edge */}
            <div className="absolute inset-0 border border-indigo-500 rounded-[32px] opacity-0 group-hover:opacity-10 pointer-events-none transition-opacity"></div>
          </Link>
        );
      })}
    </div>
  );
}
