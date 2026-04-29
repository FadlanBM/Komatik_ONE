import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-indigo-950/40 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-black text-white italic tracking-tighter">VIBE TICKETS</div>
          <div className="hidden md:flex items-center space-x-8">
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-cyan-400 border-b-2 border-cyan-400 pb-1" href="/">Discover</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/festivals">Festivals</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/events">Events</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/my-tickets">My Tickets</Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link href="/events" className="hidden lg:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5 focus-within:border-secondary transition-all">
              <span className="material-symbols-outlined text-sm text-slate-400 mr-2">search</span>
              <span className="text-sm w-48 text-slate-500">Search events...</span>
            </Link>
            <button className="material-symbols-outlined text-slate-300 hover:text-white transition-all">shopping_cart</button>
            <button className="material-symbols-outlined text-slate-300 hover:text-white transition-all">account_circle</button>
            <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-full font-label-md text-label-md hover:brightness-110 active:scale-95 transition-all">Join Now</button>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="relative h-[870px] w-full overflow-hidden flex items-center px-6">
          <div className="absolute inset-0 z-0">
            <Image
              alt="Featured Concert"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbWY-KNk4c0nGQeAvevmEu0Lfz1_WjSuImR06F2L4N6vjAjytzDcgX_j3ngruRZRC8Wx6T90NcM1UfDax99Gpk_Ix7HSWaPzSfUigZNisNYbs-E8i_YDxpQ-WutwZRfE8AAhyCZJg-2gGAXgyLLdbZzkrzd80csejrY-XnunpeAisPdWQ32eZLR1jU4o_XOSoSnNH27A_uJ7UjbBOX8ED8dFNgyonFBq86SZGTE_3tLypRcHnEd40IlWA8mFm2_6K3MuKkJLpfSWDQ"
              fill
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/60 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto w-full">
            <div className="max-w-2xl space-y-6">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-tertiary-container/30 border border-tertiary/30 text-tertiary text-xs font-bold uppercase tracking-widest">
                <span className="relative flex h-2 w-2 mr-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-tertiary"></span>
                </span>
                Live Now: Kinetic Festival 2024
              </div>
              <h1 className="font-headline-xl text-headline-xl text-white">Feel the Pulse of <br /><span className="text-secondary italic">Every Beat.</span></h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">Unlock exclusive access to the world&apos;s most electrifying performances, underground clubs, and immersive festivals.</p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/events" className="relative flex-grow max-w-md group">
                  <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-secondary">search</span>
                  </div>
                  <div className="w-full bg-surface-container-low/80 backdrop-blur-md border border-white/10 rounded-xl py-4 pl-12 pr-4 group-hover:border-secondary transition-all text-slate-400">
                    Find your next vibe...
                  </div>
                </Link>
                <Link href="/events" className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-label-md text-label-md flex items-center justify-center gap-2 neon-glow-cyan transition-all whitespace-nowrap">
                  Explore All <span className="material-symbols-outlined">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>
        </section>


        {/* Category Filters */}
        <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
          <div className="flex flex-wrap gap-4 overflow-x-auto pb-4 scrollbar-hide">
            <button className="glass-card px-8 py-4 rounded-2xl flex items-center gap-3 border-secondary/40 text-secondary transition-all">
              <span className="material-symbols-outlined">music_note</span>
              <span className="font-label-md">Music</span>
            </button>
            <button className="glass-card px-8 py-4 rounded-2xl flex items-center gap-3 hover:border-secondary/40 transition-all">
              <span className="material-symbols-outlined">festival</span>
              <span className="font-label-md">Festivals</span>
            </button>
            <button className="glass-card px-8 py-4 rounded-2xl flex items-center gap-3 hover:border-secondary/40 transition-all">
              <span className="material-symbols-outlined">memory</span>
              <span className="font-label-md">Tech</span>
            </button>
            <button className="glass-card px-8 py-4 rounded-2xl flex items-center gap-3 hover:border-secondary/40 transition-all">
              <span className="material-symbols-outlined">sports_esports</span>
              <span className="font-label-md">Sports</span>
            </button>
            <button className="glass-card px-8 py-4 rounded-2xl flex items-center gap-3 hover:border-secondary/40 transition-all">
              <span className="material-symbols-outlined">nightlife</span>
              <span className="font-label-md">Nightlife</span>
            </button>
          </div>
        </section>

        {/* Trending Now */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-white mb-2">Trending Now</h2>
              <p className="text-on-surface-variant font-body-md">The hottest tickets in town, selling fast.</p>
            </div>
            <button className="text-secondary font-label-md flex items-center gap-1 hover:gap-2 transition-all">
              View all trending <span className="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Trending Card 1 */}
            <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer">
              <div className="relative h-64">
                <Image
                  alt="Neon Pulse"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDW0pZZcc7tX0VodnLd3sWnhuyp-B09JUYxme3WMGzAin9XIEoJPQDRuLzX_3JoEibePrRuCKhm5E78xUadFfqWfX4TaGmyL94VhMUFGBAxH6-8mvwsml4qK8cbWMN7hTNj4_u5BtZvIeVQBGSOX1ii3mGZ8CcdU-lN8z5kd3Ic_18U52-oAgwSrgkeHWLyDPPYjxy4LpWpLenf6kNQjEgao8xc0wTTLj9U8Qzsqtlxf3jTb0V7IQCRTKVnb4uUyUz3TDn2vtSoYUrs"
                  fill
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 bg-secondary-container/90 text-on-secondary-container px-3 py-1 rounded-lg text-xs font-bold uppercase">Trending</div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <p className="text-xs text-secondary font-bold uppercase tracking-widest">Oct 24 • 9:00 PM</p>
                    <h3 className="font-headline-md text-headline-md text-white mt-1">Neon Pulse: Underground</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-4">
                  <span className="material-symbols-outlined text-xs">location_on</span>
                  The Void District, Berlin
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-white">
                    <span className="text-xs text-slate-400">From</span>
                    <span className="font-headline-md text-white block">€45.00</span>
                  </div>
                  <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-xl font-label-md neon-glow-purple transition-all">Buy Ticket</button>
                </div>
              </div>
            </div>

            {/* Trending Card 2 */}
            <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer">
              <div className="relative h-64">
                <Image
                  alt="Celestial Waves"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCa2Uqs6DbitPOfu2cfPF2zI1qa9gthULvpsPICfvgGhC-qF9YxdrNaizTOwR8MWcJQs2TSrtb--FDbdSitthsgNjiq4pf7UqSpQ75LDk9ubvMJ-SxDlvKbtio0P9bXDcDHcBL2cIbDJ1Ji5KtYbPpFqFutyDw9uPH6LN0NP6Xd-gLALOT0rBLhJoBe3_hDLJs7nNNPA5cC01y-VX9t21W5qnALzkrr_Kf06PCaC3ptmPaVhj3OEoyhjRMJiFG7vhyPMgrLUshZIPdB"
                  fill
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 bg-tertiary-container/90 text-on-tertiary-container px-3 py-1 rounded-lg text-xs font-bold uppercase">Selling Fast</div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <p className="text-xs text-secondary font-bold uppercase tracking-widest">Nov 02 • 7:30 PM</p>
                    <h3 className="font-headline-md text-headline-md text-white mt-1">Celestial Waves</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-4">
                  <span className="material-symbols-outlined text-xs">location_on</span>
                  Sphere Arena, London
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-white">
                    <span className="text-xs text-slate-400">From</span>
                    <span className="font-headline-md text-white block">£82.50</span>
                  </div>
                  <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-xl font-label-md neon-glow-purple transition-all">Buy Ticket</button>
                </div>
              </div>
            </div>

            {/* Trending Card 3 */}
            <div className="glass-card rounded-2xl overflow-hidden group cursor-pointer">
              <div className="relative h-64">
                <Image
                  alt="Synthetica 3000"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrqvTJIJ5VY3Zwo5sm90OBho5RpwVqGONDxnzDTXAjB1SG6IKlBwPvm-4IAqMEbtwXWYZFPdnQGab9pLTjApcN7OWlmBqPEn7YDl-M9wJHNlsRmoVfPv5hHcfoMf-mKtX2hWPyapVjeeq9FCpdUgS70j051BTIk9wAsAvxpumwyrN2s3JjW8gMsQiC5hoKIFCQPeOb5gxC_YqL9bjLCChZArH0qQq93DByfmT7KWL7eJHUmqPCOPpRC0bCnFN2JV_5SMJo8sfhIofz"
                  fill
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-container via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4 bg-secondary-container/90 text-on-secondary-container px-3 py-1 rounded-lg text-xs font-bold uppercase">New Release</div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <p className="text-xs text-secondary font-bold uppercase tracking-widest">Dec 15 • 10:00 PM</p>
                    <h3 className="font-headline-md text-headline-md text-white mt-1">Synthetica 3000</h3>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-4">
                  <span className="material-symbols-outlined text-xs">location_on</span>
                  MegaDome, Tokyo
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-white">
                    <span className="text-xs text-slate-400">From</span>
                    <span className="font-headline-md text-white block">¥12,000</span>
                  </div>
                  <button className="bg-primary-container text-on-primary-container px-6 py-2 rounded-xl font-label-md neon-glow-purple transition-all">Buy Ticket</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Coming Up Soon (Asymmetric Bento Grid) */}
        <section className="max-w-7xl mx-auto px-6 py-20 border-t border-white/5">
          <h2 className="font-headline-lg text-headline-lg text-white mb-10">Coming Up Soon</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:h-[600px]">
            {/* Main Featured Upcoming */}
            <div className="md:col-span-2 md:row-span-2 glass-card rounded-3xl overflow-hidden relative group">
              <Image
                alt="Main Upcoming"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDYkcybWJJAG1Rkf3xP1Klqan028SmRlkMx500RENTHrbDCt1Dmyvj0TvhcQ_60Py9QwSQJlphlWZG99rK29ILPiY_Txp9QqoPeG7QLyWHlznpaoIRKgnrc9DSbpvmdePhztXUjEhSOCWZSJhEYUa-GGYL7BjRzqoR_LJtcC1XsWUpeHL0FV0Elhfvo58AobU2RWv48LkNJVKWAeFCQjwjXKEdvVSL7iZc7aIL3d5egwbUaYfhupNZyef6JbjOkZ5ZUTmz-fYoasHQ"
                fill
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-lg text-white font-bold text-lg text-center">
                    <span className="block leading-none">28</span>
                    <span className="text-[10px] uppercase">Oct</span>
                  </div>
                  <div>
                    <h3 className="font-headline-lg text-white leading-tight">Afterglow World Tour</h3>
                    <p className="text-slate-300 text-sm">Metropolis Arena • 5,000 Seats Remaining</p>
                  </div>
                </div>
                <button className="w-full bg-white text-black py-4 rounded-2xl font-label-md hover:bg-secondary transition-all">Pre-register Now</button>
              </div>
            </div>

            {/* Secondary 1 */}
            <div className="md:col-span-2 glass-card rounded-3xl overflow-hidden relative group">
              <Image
                alt="Jazz Night"
                className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhuPQyQyxG0cxvzxHQ2oRHHrsGDDVR5k0URxEAzrtlz0B-JsMcEVSUPFNiGF0U09Qt7iM7yg0p0n3E4GmngEwJxwTW-GNvlW1kyALOSVoXYxuAo4agnr_otsIqxhCtOfwvY05AOlU9ORBHpHzvTzleP5vc-lDJ_Bmrg2I8uaU7uRfCqnltrZnG4tDEVJ-8FTvjSL-GI9SNkJ5WQu0bHTDHicRyx5BLJshEysUzDzTdssK7_J6kBFlI2Cx6EN2yhwqQr5epQJzAVUUj"
                fill
              />
              <div className="absolute inset-0 bg-gradient-to-l from-black/80 to-transparent"></div>
              <div className="relative h-full flex flex-col justify-center items-end p-8 text-right">
                <h4 className="font-headline-md text-white">Midnight Soul Sessions</h4>
                <p className="text-secondary font-bold text-sm mb-4">Oct 30 • 11:30 PM</p>
                <button className="border border-white/20 hover:border-white px-6 py-2 rounded-xl text-sm transition-all">Remind Me</button>
              </div>
            </div>

            {/* Secondary 2 */}
            <div className="md:col-span-1 glass-card rounded-3xl overflow-hidden relative group">
              <Image
                alt="Acoustic"
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWCNXVZciWuFC-j9Y7p89g1kH2q4y4XIzkOaV3Q18tznYuRxqBvZlZapOOucUtEk0aOTn6jWzlH1FCKKcJaBYpBn8CzKK0gJxiF36lOUG5hcP6FDh8XTowKIV1mNFKZ1v-nh2Db2ZKsp7G_DC0D5fc9htoXZqdWnuymGhaCLNI5ATUOli2Y5Sk6AszEfvOJHQrYO_c1d-eyj-KTQh2C8XdTXEKCLvaVzzBL_JKBsFXP0tkkznOqyzWGWVqUMTW-b1cZ0Y9SjtkFOn8"
                fill
              />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h4 className="text-white font-bold">Unplugged Rooftop</h4>
                <p className="text-slate-400 text-xs mt-1">Los Angeles, CA</p>
              </div>
            </div>

            {/* Secondary 3 */}
            <div className="md:col-span-1 glass-card rounded-3xl overflow-hidden relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-primary/20"></div>
              <div className="relative h-full flex flex-col justify-center items-center p-6 text-center">
                <span className="material-symbols-outlined text-4xl text-secondary mb-2">confirmation_number</span>
                <h4 className="text-white font-bold leading-tight">VIBE Pass 2025</h4>
                <p className="text-slate-400 text-xs mt-2">Unlimited festival access. Early bird open.</p>
                <button className="mt-4 text-xs font-bold text-secondary border-b border-secondary/40 pb-0.5">Learn more</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-6 mt-auto bg-black border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between items-center max-w-7xl mx-auto gap-8">
          <div className="space-y-4">
            <div className="text-lg font-black text-slate-300">VIBE TICKETS</div>
            <p className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 max-w-xs">
              © 2024 VIBE TICKETS. LIVE THE KINETIC ENERGY.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Terms of Service</Link>
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Privacy Policy</Link>
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Support Center</Link>
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Partner Portal</Link>
          </div>
          <div className="flex gap-4">
            <Link className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary/20 transition-all" href="/">
              <span className="material-symbols-outlined text-slate-400">public</span>
            </Link>
            <Link className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary/20 transition-all" href="/">
              <span className="material-symbols-outlined text-slate-400">share</span>
            </Link>
          </div>
        </div>
      </footer>

      {/* FAB for mobile mainly */}
      <div className="fixed bottom-8 right-8 z-40 md:hidden">
        <button className="w-14 h-14 rounded-full bg-secondary shadow-lg shadow-secondary/40 flex items-center justify-center text-on-secondary active:scale-90 transition-all">
          <span className="material-symbols-outlined">search</span>
        </button>
      </div>
    </>
  );
}
