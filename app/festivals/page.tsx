import Image from "next/image";
import Link from "next/link";

export default function FestivalsPage() {
  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-indigo-950/40 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-black text-white italic tracking-tighter">VIBE TICKETS</div>
          <div className="hidden md:flex items-center gap-8">
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/">Discover</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-cyan-400 border-b-2 border-cyan-400 pb-1" href="/festivals">Festivals</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/nightlife">Nightlife</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/my-tickets">My Tickets</Link>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex items-center bg-white/5 rounded-full px-4 py-2 border border-white/10">
              <span className="material-symbols-outlined text-slate-400 text-sm">search</span>
              <input className="bg-transparent border-none focus:ring-0 text-sm text-white placeholder-slate-500 ml-2 w-48 outline-none" placeholder="Search events..." type="text" />
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/5 rounded-full transition-all duration-300">
                <span className="material-symbols-outlined text-slate-300">shopping_cart</span>
              </button>
              <button className="p-2 hover:bg-white/5 rounded-full transition-all duration-300">
                <span className="material-symbols-outlined text-slate-300">account_circle</span>
              </button>
              <button className="ml-2 px-6 py-2 bg-primary-container text-white font-spline-sans font-bold rounded-full hover:brightness-110 active:scale-95 duration-100 ease-in-out glow-purple">
                Join Now
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative h-[614px] md:h-[768px] w-full overflow-hidden">
          <Image
            className="w-full h-full object-cover"
            alt="SUMMER SOLSTICE MUSIC FESTIVAL"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_7LaaOALzy5oPwrfJf6KBiVmFDyigVYG3aI7mbADGUJvDm0QV5XORT_jmNwdqSSPQjocKuf8GqnADXqJvDMJBcD6yyaMmBpp_5vvhm3AfBIbVNecPqhHNk3w8Z_MDWmVxcN3etdD9LfTc2kOKzr-2z2RrVZF_AveKF2rNYZzBQGdbh-9Bok8Sg9KleTMfgBuxm-J0kBZLSY0BYvfNQVIHAN_WUNtr7ljtaUvt3fJcgn_zG1m5qGQJu7StOgdv2UWSJzFUbZMZJsXa"
            fill
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full p-6 md:p-16 max-w-7xl mx-auto">
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-3 w-3 relative">
                <span className="pulse-pink absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-tertiary"></span>
              </span>
              <span className="text-tertiary font-label-md uppercase tracking-widest text-xs font-bold">Limited Tickets Remaining</span>
            </div>
            <h1 className="font-headline-xl text-headline-xl text-white mb-4">SUMMER SOLSTICE MUSIC FESTIVAL</h1>
            <div className="flex flex-wrap gap-4 text-slate-300 items-center">
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-secondary text-sm">calendar_today</span>
                <span className="font-label-md text-sm">JUNE 21-23, 2024</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-secondary text-sm">schedule</span>
                <span className="font-label-md text-sm">DOORS AT 2:00 PM</span>
              </div>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-secondary text-sm">location_on</span>
                <span className="font-label-md text-sm">ECHO CANYON AMPHITHEATER, AZ</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content Area */}
        <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-10 relative">
          {/* Left Column: Details */}
          <div className="lg:col-span-8 space-y-10">
            {/* About Section */}
            <section>
              <h2 className="font-headline-lg text-headline-lg text-white mb-4 border-l-4 border-primary-stitch pl-4">About the Event</h2>
              <div className="glass-card p-6 rounded-xl">
                <p className="text-body-lg text-slate-300 leading-relaxed mb-4">
                  Experience the magic of the longest day of the year at the Summer Solstice Music Festival. Set against the breathtaking backdrop of Echo Canyon, this three-day immersive experience blends high-energy electronic beats with soulful live performances.
                </p>
                <p className="text-body-md text-slate-400 leading-relaxed">
                  Beyond the music, explore interactive art installations, holistic wellness workshops, and a curated marketplace featuring local artisans. Join thousands of dreamers as we celebrate the peak of summer under the desert stars.
                </p>
              </div>
            </section>

            {/* Lineup Section */}
            <section>
              <div className="flex justify-between items-end mb-4">
                <h2 className="font-headline-lg text-headline-lg text-white border-l-4 border-secondary pl-4">The Lineup</h2>
                <Link className="text-secondary font-label-md hover:underline text-sm font-bold" href="#">View Full Schedule</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Artist Card 1 */}
                <div className="group relative aspect-[4/5] overflow-hidden rounded-xl glass-card">
                  <Image
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt="NEON VELOCITY"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0ofeYEYzpDZhOTCN-XG8AK4d4sOBrc_ICVftVuVAm3oRimgifoEmKBCjyzvYblUWJzNRIWi513WJLo2T0mcJjREN9-IJQlnyo9o2T4gf03ZdoFsDmr2fb0sBNmJ5W3IEUV0mmmRmM1h7_ceeI0qq2g7tHlwA8qLv9K-HGg5Qur1a1Y1lprYuhJ1J0vx6uEI8swlCv4nyMf1hKK_ttt_7fTgY6437jvmSdGVV46sjZ-svFshagxJdNa8DNx4JdIlxSCXWGNpGBmIIC"
                    fill
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6">
                    <span className="bg-primary/20 text-primary border border-primary/30 px-3 py-1 rounded-full text-xs font-bold uppercase mb-2 inline-block">Headliner</span>
                    <h3 className="font-headline-md text-headline-md text-white">NEON VELOCITY</h3>
                    <p className="text-secondary font-label-md text-sm font-bold">FRIDAY • 11:00 PM</p>
                  </div>
                </div>
                {/* Artist Card 2 */}
                <div className="group relative aspect-[4/5] overflow-hidden rounded-xl glass-card">
                  <Image
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    alt="LUNAR ECLIPSE"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAcXqKeY-GCF3l9qnIVDq0VIs1We89ncrR7JJAGLIqPnvddFGxf3kubbJ_n2F-ZFcOiHh71r-CjONjQUlzWmSwMX0meO34AEvW8AFYK4zDDeQFUqUWEjWuzeHVGf5LiNrkOaXGB6kFASCZQg6r-qO0mJpuVtavRq0I0cLIb5OwUvnFRvhwVHJcjrDdlt4XJFX0xnSAxfQTY5M-5FsIjvuqx1z5Q6UhmEDpQnNbeKeDQlwelyfEqOeR8-yiEns7SmTUzEHKXn8DtKvb0"
                    fill
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                  <div className="absolute bottom-0 left-0 p-6">
                    <span className="bg-secondary/20 text-secondary border border-secondary/30 px-3 py-1 rounded-full text-xs font-bold uppercase mb-2 inline-block">Main Stage</span>
                    <h3 className="font-headline-md text-headline-md text-white">LUNAR ECLIPSE</h3>
                    <p className="text-secondary font-label-md text-sm font-bold">SATURDAY • 9:30 PM</p>
                  </div>
                </div>
              </div>
              {/* Secondary Lineup Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="glass-card p-4 rounded-lg text-center group cursor-pointer hover:border-primary/50 transition-all">
                  <p className="text-white font-bold text-sm">COSMIC DUST</p>
                  <p className="text-slate-500 text-xs">Synthwave</p>
                </div>
                <div className="glass-card p-4 rounded-lg text-center group cursor-pointer hover:border-primary/50 transition-all">
                  <p className="text-white font-bold text-sm">VIBE MASTER</p>
                  <p className="text-slate-500 text-xs">Deep House</p>
                </div>
                <div className="glass-card p-4 rounded-lg text-center group cursor-pointer hover:border-primary/50 transition-all">
                  <p className="text-white font-bold text-sm">SOLAR FLARE</p>
                  <p className="text-slate-500 text-xs">Indie Pop</p>
                </div>
                <div className="glass-card p-4 rounded-lg text-center group cursor-pointer hover:border-primary/50 transition-all">
                  <p className="text-white font-bold text-sm">THE ECHOES</p>
                  <p className="text-slate-500 text-xs">Psychedelic Rock</p>
                </div>
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
              <div className="ticket-stub p-6 rounded-xl overflow-hidden">
                <h4 className="font-headline-md text-headline-md text-white mb-4">Ticket Summary</h4>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between items-center text-slate-300">
                    <span className="font-body-md">GA 3-Day Pass</span>
                    <span className="text-white font-bold">$249.00</span>
                  </div>
                  <div className="flex justify-between items-center text-slate-300">
                    <span className="font-body-md">Service Fee</span>
                    <span className="text-white font-bold">$12.50</span>
                  </div>
                  <div className="border-t border-white/10 pt-4 mt-4 flex justify-between items-center">
                    <span className="text-slate-100 font-bold">Total</span>
                    <span className="text-secondary font-headline-md text-headline-md">$261.50</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <Link href="/festivals/select-tickets" className="block text-center w-full py-4 bg-primary-container text-white font-headline-md text-headline-md rounded-xl hover:brightness-110 transition-all glow-purple active:scale-95">
                    Get Tickets
                  </Link>
                  <button className="w-full py-3 border border-secondary text-secondary font-label-md text-sm font-bold rounded-xl hover:bg-secondary/10 transition-all">
                    Payment Plans Available
                  </button>
                </div>

                <p className="text-center text-slate-500 text-xs mt-6">
                  Prices increase June 1st. <br /> All sales are final.
                </p>
              </div>

              {/* Venue Info Card */}
              <div className="glass-card p-6 rounded-xl">
                <h4 className="font-label-md text-xs font-bold text-white uppercase tracking-widest mb-4">Venue Location</h4>
                <div className="rounded-lg overflow-hidden h-40 mb-4 relative">
                  <Image
                    className="w-full h-full object-cover grayscale opacity-60"
                    alt="Echo Canyon Map"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIL0RnmGwnIAZjyW2iPtr3Wkq_cGcYyt_fRVP3HkoNhxXpBUHPaGq_FQZCExCa_wPfS0wuB_fg1uiFDv56-kOe9bjKPmHvMmUNJAk35NWi9RsPTPl2Ahx-AKQwfbD5kkHo0q8GjeRPf6nzPI0SUIoHGM6UBNUlqb-hGNR38_FD8g3ipeghUtMoJl4q72ExQoe088onfAkwav9yj4mqwUgfC34_4Wq4w-AStMzQclhY2USRQs8c4ZApgm2mr_lbsDjHO8yjbxGD_4vs"
                    fill
                  />
                </div>
                <p className="text-white font-bold mb-1">Echo Canyon Amphitheater</p>
                <p className="text-slate-400 text-sm">1200 Canyon View Rd, <br />Sedona, AZ 86336</p>
                <Link className="inline-flex items-center gap-1 text-secondary text-sm font-bold mt-4 hover:gap-2 transition-all" href="#">
                  Get Directions <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black w-full py-12 px-6 mt-10 border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between items-center max-w-7xl mx-auto">
          <div className="mb-6 lg:mb-0">
            <div className="text-lg font-black text-slate-300 uppercase italic mb-2">VIBE TICKETS</div>
            <p className="font-spline-sans text-xs font-medium tracking-normal text-slate-500">© 2024 VIBE TICKETS. LIVE THE KINETIC ENERGY.</p>
          </div>
          <div className="flex flex-wrap gap-6">
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Terms of Service</Link>
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Privacy Policy</Link>
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Support Center</Link>
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Partner Portal</Link>
          </div>
          <div className="mt-6 lg:mt-0 flex gap-4">
            <span className="material-symbols-outlined text-slate-500 hover:text-white cursor-pointer transition-colors">social_leaderboard</span>
            <span className="material-symbols-outlined text-slate-500 hover:text-white cursor-pointer transition-colors">brand_awareness</span>
            <span className="material-symbols-outlined text-slate-500 hover:text-white cursor-pointer transition-colors">movie</span>
          </div>
        </div>
      </footer>
    </>
  );
}
