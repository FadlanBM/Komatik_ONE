import Image from "next/image";
import Link from "next/link";

export default function EventsPage() {
  return (
    <>
      {/* TopNavBar */}
      <header className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 h-20 bg-indigo-950/40 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
        <div className="flex items-center gap-8 max-w-7xl mx-auto w-full">
          <div className="text-2xl font-black italic tracking-tighter text-white font-spline-sans">VIBE TICKETS</div>
          <nav className="hidden md:flex items-center gap-8">
            <Link className="text-slate-300 font-bold font-spline-sans hover:text-white transition-colors uppercase tracking-wider text-sm" href="/">Discover</Link>
            <Link className="text-cyan-400 font-bold font-spline-sans border-b-2 border-cyan-400 pb-1 uppercase tracking-wider text-sm" href="/events">Events</Link>
            <Link className="text-slate-300 font-bold font-spline-sans hover:text-white transition-colors uppercase tracking-wider text-sm" href="/festivals">Festivals</Link>
            <Link className="text-slate-300 font-bold font-spline-sans hover:text-white transition-colors uppercase tracking-wider text-sm" href="/nightlife">Nightlife</Link>
          </nav>
          <div className="flex-grow"></div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-white hover:bg-white/10 transition-colors rounded-full active:scale-95 duration-200">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="p-2 text-white hover:bg-white/10 transition-colors rounded-full active:scale-95 duration-200">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </div>
        </div>
      </header>

      <main className="pt-28 pb-32 px-6 md:px-16 max-w-7xl mx-auto">
        {/* Search Section */}
        <section className="mb-16">
          <div className="relative w-full max-w-3xl mx-auto neon-border-focus transition-all duration-300 rounded-xl overflow-hidden glass-card">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input className="w-full bg-transparent border-none py-5 pl-14 pr-6 text-xl text-white placeholder:text-slate-500 focus:ring-0 focus:outline-none font-spline-sans font-bold italic" placeholder="Search for artists, festivals, or vibes..." type="text" />
          </div>
        </section>

        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <h1 className="font-headline-xl text-white mb-2 uppercase italic leading-tight">Trending Now</h1>
            <p className="text-on-surface-variant font-body-md text-slate-400">The hottest events happening this weekend and beyond.</p>
          </div>
          <div className="hidden md:flex gap-2">
            <span className="flex items-center gap-2 px-4 py-2 rounded-full glass-card border-secondary/30 text-secondary text-xs font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              LIVE UPDATES
            </span>
          </div>
        </div>

        {/* Genre Filters */}
        <div className="mb-10 flex flex-wrap gap-4">
          <button className="px-6 py-2 rounded-full glass-card border-primary-stitch text-white font-bold text-xs uppercase tracking-widest transition-all active-glow">All Genres</button>
          <button className="px-6 py-2 rounded-full glass-card border-white/10 text-slate-400 font-bold text-xs uppercase tracking-widest hover:border-secondary hover:text-secondary transition-all">Techno</button>
          <button className="px-6 py-2 rounded-full glass-card border-white/10 text-slate-400 font-bold text-xs uppercase tracking-widest hover:border-secondary hover:text-secondary transition-all">Indie Rock</button>
          <button className="px-6 py-2 rounded-full glass-card border-white/10 text-slate-400 font-bold text-xs uppercase tracking-widest hover:border-secondary hover:text-secondary transition-all">Hip Hop</button>
          <button className="px-6 py-2 rounded-full glass-card border-white/10 text-slate-400 font-bold text-xs uppercase tracking-widest hover:border-secondary hover:text-secondary transition-all">Jazz Fusion</button>
          <button className="px-6 py-2 rounded-full glass-card border-white/10 text-slate-400 font-bold text-xs uppercase tracking-widest hover:border-secondary hover:text-secondary transition-all">Art Expo</button>
        </div>

        {/* Bento Grid Discovery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Feature Card 1 (Large) */}
          <div className="md:col-span-8 group relative overflow-hidden rounded-xl glass-card border-none h-[450px]">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10"></div>
            <Image
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              alt="Neon Pulse"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuSfS_VnZz84rP8j49Y0zGBLrQcYBjbLJUvdzu-Cel2LXBBR7PjZCSygptmuwx7Ru7SKhbzkPrXZ1g-21PiEdS5GLYVvRmBOuy6GirPOGwJXkm2iOZzCZs5XbjzjCvM2twXQ8Aj__b_3-BDv8jt2_VfFe07mR7czPmcrKJX0Dkz5RwJVBMlTxAic3zP_nt5zKLVL59EpecaOZ3If-8IkxNrH1FGixWRe3clmy6x_4PJCa8HUu-NRxwu7GtSTjgCENEXf1ghF07vA89"
              fill
            />
            <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
              <div className="flex gap-2 mb-6">
                <span className="px-3 py-1 rounded-full glass-card border-primary/40 text-primary-stitch text-[10px] font-bold uppercase tracking-widest">Festival</span>
                <span className="px-3 py-1 rounded-full glass-card border-secondary/40 text-secondary text-[10px] font-bold uppercase tracking-widest">Trending</span>
              </div>
              <h2 className="font-headline-xl text-headline-xl text-white mb-2 italic uppercase">Neon Pulse: Underground</h2>
              <div className="flex flex-wrap items-center gap-6 text-slate-400 font-bold text-xs uppercase tracking-widest">
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">calendar_today</span> Oct 24, 2024</span>
                <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">location_on</span> Berlin Techno Bunker</span>
                <span className="flex items-center gap-1 text-secondary"><span className="material-symbols-outlined text-sm">payments</span> From $45</span>
              </div>
            </div>
            <button className="absolute top-6 right-6 z-20 w-12 h-12 flex items-center justify-center rounded-full glass-card border-white/20 text-white hover:text-tertiary transition-colors active:scale-90 duration-100">
              <span className="material-symbols-outlined">favorite</span>
            </button>
          </div>

          {/* Card 2 */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl glass-card border-none h-[450px] ticket-cutout">
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent z-10"></div>
            <Image
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              alt="Celestial Waves"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBw04_rrovi-PRJmzxZd84kbsWiGBkx9OvS9rGz3ORwwC4SQsdATdhPt5PFYXlU-kVu6McsSy1CGv1_-Mv1dXmDWWjmdJqjJQ0u1CPvuPZfHd4FKsOvfcrU5icF4ewbVzCJsdmLrd-qR-8lM2jZE-KqUFtt20rHn8aGuelFcRp4pg-U9X0IiPPkM1rX_jKqTeh5PT6LF1C3Z4CV01UP2VAu1E2W0TsT8KwffRj7kKxZ1PxmNZhffdpK99FArFKZStFFitRH2adJiP25"
              fill
            />
            <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
              <h3 className="font-headline-lg text-white mb-2 italic uppercase">Celestial Waves</h3>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-6">Ambience & Visuals Experience</p>
              <div className="pt-6 border-t border-white/10 flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Starts at</span>
                  <span className="text-2xl text-white font-black italic">$29</span>
                </div>
                <button className="bg-primary-container text-white px-6 py-3 rounded-lg font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary-container/20 hover:scale-105 active:scale-95 transition-all">
                  GET TICKETS
                </button>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl glass-card border-none h-[380px]">
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent z-10"></div>
            <Image
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              alt="Synthetica 3000"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYET_yvXaqhvHiPLa6NAfzVUrxAGIazuedVHmVufAlbTwSWT4953xJC52GIuirz0NPSYY9NcjAagczB8oSemQCxdQDymXQzct-gA2yhxRpA-_0XwAFb-CdQIzBisOBSL_WbrI2nAy99pFmWgJxyvskHb2w-Wz0WxhU-bKyXzHteurgkMZCr4w0R9XE5U8lIHQSVg2BnAZSMZgY2OVZmtslE20ozRXNMGoAMboQPrJA2-Fe7bfml15_h9g_MjkOwNDTgwJgdyGXNX8x"
              fill
            />
            <div className="absolute bottom-0 left-0 p-6 z-20">
              <h3 className="font-headline-md text-white mb-2 uppercase italic">Synthetica 3000</h3>
              <div className="flex items-center gap-4 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                <span>Fri, 10 PM</span>
                <span className="text-tertiary">Limited Spots!</span>
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl glass-card border-none h-[380px]">
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent z-10"></div>
            <Image
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              alt="Afterglow Summer"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmjv6IHHMzLo2c0GSRk766oB-9fGOs8G7-BH1fLJo_Q9OiMkyzu_I9qafJq6ssJydIIp_KVw_qlWnxEXuhxkiLVqy7gTmOmzXWqW3g_TGj3plTgKdvls4D2iFYBg2FdXalxDv0wluzRRX3G0_69PozC62z01nAbEhXqG5aRQFqZANtj8omVoh3YpFdS4LPs4buv6aQjBS57A9B6Na5MlmHorzb_uX5EISSI6mGhIk3eFm0mwX5ZBSICdaoHleILgQOwvBP8WhnrHlz"
              fill
            />
            <div className="absolute bottom-0 left-0 p-6 z-20">
              <h3 className="font-headline-md text-white mb-2 uppercase italic">Afterglow Summer</h3>
              <div className="flex items-center gap-4 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                <span>Sat, 4 PM</span>
                <span className="text-secondary">$15 Entry</span>
              </div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="md:col-span-4 group relative overflow-hidden rounded-xl glass-card border-none h-[380px]">
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent z-10"></div>
            <Image
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              alt="Midnight Rockers"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGurc74CM5yKr2Ojv0qObBTB-m_Jt06TUKYo03uoNW-PDcn-YTAVhBurdgdcJwv6iZVB6BA15yBJQBe5EHqMISPc8hM5yRuTLqvXFpjtdUImfsp7vUuz7LEysumJPnQThFmNEv3AmRxdbEODUt9XPzsl3hGsgNFpX7N36kaUu9rTOFP5t1J7clQi8Cp8QMN9l0ijh-vQuxVtFM-mEMqvcJuZps9OwoYYarfCNTb0Bg2Rzf5cfV7Itb1n6_H5rpRTMoLUONrU8lRTvy"
              fill
            />
            <div className="absolute bottom-0 left-0 p-6 z-20">
              <h3 className="font-headline-md text-white mb-2 uppercase italic">Midnight Rockers</h3>
              <div className="flex items-center gap-4 text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                <span>Sun, 9 PM</span>
                <span className="text-primary-stitch">New Venue</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* BottomNavBar (Mobile) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 pb-safe bg-slate-950/40 backdrop-blur-2xl border-t border-white/10 shadow-[0_-10px_30px_rgba(0,0,0,0.5)] md:hidden">
        <Link className="flex flex-col items-center justify-center text-violet-400 drop-shadow-[0_0_8px_rgba(124,58,237,0.8)] transform -translate-y-1 transition-transform" href="/events">
          <span className="material-symbols-outlined">explore</span>
          <span className="font-spline-sans text-[10px] font-bold uppercase tracking-widest mt-1">Explore</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-slate-500 hover:text-cyan-400 transition-all" href="/my-tickets">
          <span className="material-symbols-outlined">confirmation_number</span>
          <span className="font-spline-sans text-[10px] font-bold uppercase tracking-widest mt-1">Tickets</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-slate-500 hover:text-cyan-400 transition-all" href="/saved">
          <span className="material-symbols-outlined">favorite</span>
          <span className="font-spline-sans text-[10px] font-bold uppercase tracking-widest mt-1">Saved</span>
        </Link>
        <Link className="flex flex-col items-center justify-center text-slate-500 hover:text-cyan-400 transition-all" href="/profile">
          <span className="material-symbols-outlined">person</span>
          <span className="font-spline-sans text-[10px] font-bold uppercase tracking-widest mt-1">Profile</span>
        </Link>
      </nav>
    </>
  );
}
