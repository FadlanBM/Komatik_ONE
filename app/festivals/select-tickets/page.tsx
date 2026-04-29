import Image from "next/image";
import Link from "next/link";

export default function SelectTicketsPage() {
  return (
    <>
      {/* TopNavBar */}
      <nav className="bg-indigo-950/40 backdrop-blur-xl fixed top-0 w-full z-50 border-b border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
        <div className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-black text-white italic tracking-tighter">VIBE TICKETS</div>
          <div className="hidden md:flex items-center space-x-8">
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/">Discover</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/festivals">Festivals</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/nightlife">Nightlife</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-cyan-400 border-b-2 border-cyan-400 pb-1" href="/my-tickets">My Tickets</Link>
          </div>
          <div className="flex items-center space-x-4">
            <span className="material-symbols-outlined text-on-surface cursor-pointer hover:bg-white/5 p-2 rounded-full transition-all">shopping_cart</span>
            <span className="material-symbols-outlined text-on-surface cursor-pointer hover:bg-white/5 p-2 rounded-full transition-all">account_circle</span>
          </div>
        </div>
      </nav>

      <main className="flex-grow pt-24 pb-16 px-6 md:px-16 max-w-7xl mx-auto w-full">
        <div className="flex flex-col gap-10">
          {/* Header & Progress */}
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="font-headline-xl text-headline-xl text-white uppercase italic leading-tight">Summer Solstice Music Festival</h1>
                <p className="text-secondary font-label-md flex items-center gap-1 mt-2 text-sm font-bold">
                  <span className="material-symbols-outlined text-sm">calendar_today</span>
                  JUNE 21-23, 2024 • GOLDEN GATE PARK
                </p>
              </div>
            </div>
            {/* Progress Indicator */}
            <div className="flex items-center w-full max-w-2xl mx-auto py-8">
              <div className="flex flex-col items-center flex-1">
                <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-white font-bold ring-4 ring-primary-container/20">1</div>
                <span className="text-label-md font-label-md mt-2 text-primary-stitch text-xs font-bold">Select Tickets</span>
              </div>
              <div className="h-[2px] flex-1 bg-surface-container-highest mb-6"></div>
              <div className="flex flex-col items-center flex-1 opacity-50">
                <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant font-bold">2</div>
                <span className="text-label-md font-label-md mt-2 text-xs font-bold">Checkout</span>
              </div>
              <div className="h-[2px] flex-1 bg-surface-container-highest mb-6"></div>
              <div className="flex flex-col items-center flex-1 opacity-50">
                <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant font-bold">3</div>
                <span className="text-label-md font-label-md mt-2 text-xs font-bold">Confirmation</span>
              </div>
            </div>
          </div>

          {/* Main Layout: Tickets & Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <h2 className="font-headline-lg text-headline-lg text-white">Choose Your Access</h2>
              
              {/* Ticket Tier: Early Bird (Sold Out) */}
              <div className="glass-card rounded-xl p-6 opacity-60 grayscale relative overflow-hidden group">
                <div className="absolute top-4 right-4 bg-error-container text-on-error-container px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Sold Out</div>
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <h3 className="font-headline-md text-headline-md text-slate-400">Early Bird</h3>
                    <p className="text-body-md text-slate-500 max-w-lg">Full 3-day access for our most loyal fans. Limited quantities were available.</p>
                  </div>
                  <div className="text-right">
                    <div className="font-headline-md text-headline-md text-slate-400">$249</div>
                  </div>
                </div>
              </div>

              {/* Ticket Tier: General Admission (Active) */}
              <div className="glass-card rounded-xl p-6 relative overflow-hidden ring-1 ring-white/10 hover:ring-primary/40 transition-all duration-300">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-4 flex-grow">
                    <h3 className="font-headline-md text-headline-md text-white">General Admission</h3>
                    <ul className="space-y-1">
                      <li className="flex items-center gap-1 text-on-surface-variant text-body-md">
                        <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                        Full 3-day venue access
                      </li>
                      <li className="flex items-center gap-1 text-on-surface-variant text-body-md">
                        <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                        Standard entry to all 5 stages
                      </li>
                      <li className="flex items-center gap-1 text-on-surface-variant text-body-md">
                        <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                        Free shuttle service from downtown
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-col items-end gap-4 min-w-[140px]">
                    <div className="font-headline-md text-headline-md text-white">$329</div>
                    <div className="flex items-center bg-surface-container-highest rounded-full p-1 ring-1 ring-outline-variant">
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full text-white transition-colors">
                        <span className="material-symbols-outlined">remove</span>
                      </button>
                      <span className="w-10 text-center font-bold text-white">1</span>
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full text-white transition-colors">
                        <span className="material-symbols-outlined">add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ticket Tier: VIP Pass (Active / Premium) */}
              <div className="glass-card rounded-xl p-6 relative overflow-hidden ring-2 ring-primary-container shadow-[0_0_30px_rgba(124,58,237,0.15)]">
                <div className="absolute top-0 right-0 bg-primary-container text-white px-4 py-1 rounded-bl-xl text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                  <span className="material-symbols-outlined text-xs">star</span> Premium Choice
                </div>
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                  <div className="space-y-4 flex-grow">
                    <h3 className="font-headline-md text-headline-md text-white">VIP Pass</h3>
                    <ul className="space-y-1">
                      <li className="flex items-center gap-1 text-on-surface-variant text-body-md">
                        <span className="material-symbols-outlined text-primary-stitch text-sm">check_circle</span>
                        Everything in GA + Fast Track Entry
                      </li>
                      <li className="flex items-center gap-1 text-on-surface-variant text-body-md">
                        <span className="material-symbols-outlined text-primary-stitch text-sm">check_circle</span>
                        Exclusive VIP Lounge with private bar
                      </li>
                      <li className="flex items-center gap-1 text-on-surface-variant text-body-md">
                        <span className="material-symbols-outlined text-primary-stitch text-sm">check_circle</span>
                        Elevated viewing platforms at main stage
                      </li>
                      <li className="flex items-center gap-1 text-on-surface-variant text-body-md">
                        <span className="material-symbols-outlined text-primary-stitch text-sm">check_circle</span>
                        Private luxury restrooms
                      </li>
                    </ul>
                  </div>
                  <div className="flex flex-col items-end gap-4 min-w-[140px]">
                    <div className="font-headline-md text-headline-md text-white">$599</div>
                    <div className="flex items-center bg-surface-container-highest rounded-full p-1 ring-1 ring-outline-variant">
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full text-white transition-colors">
                        <span className="material-symbols-outlined">remove</span>
                      </button>
                      <span className="w-10 text-center font-bold text-white">0</span>
                      <button className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-full text-white transition-colors">
                        <span className="material-symbols-outlined">add</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <h2 className="font-headline-lg text-headline-lg text-white">Order Summary</h2>
              <div className="glass-card rounded-xl overflow-hidden ticket-stub flex flex-col">
                <div className="p-6 space-y-4 border-b border-dashed border-white/20">
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface-variant text-body-md">General Admission x 1</span>
                    <span className="text-white font-bold">$329.00</span>
                  </div>
                  <div className="flex justify-between items-center opacity-50">
                    <span className="text-on-surface-variant text-body-md">Fees & Processing</span>
                    <span className="text-white font-bold">$24.50</span>
                  </div>
                </div>
                <div className="p-6 bg-surface-container-high/50">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-white font-bold text-lg uppercase tracking-tight">Total Amount</span>
                    <span className="text-secondary font-black text-2xl">$353.50</span>
                  </div>
                  <Link href="/festivals/checkout" className="block text-center w-full bg-primary-container text-white py-4 rounded-lg font-bold text-label-md uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all glow-purple">
                    Continue to Checkout
                  </Link>

                  <p className="text-center text-slate-500 text-[10px] uppercase mt-4 tracking-tighter">
                    By clicking checkout you agree to our Terms of Purchase
                  </p>
                </div>
              </div>

              {/* Event Quick Look Card */}
              <div className="glass-card rounded-xl overflow-hidden group">
                <div className="h-32 w-full overflow-hidden relative">
                  <Image
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    alt="Event Crowd"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDevmxNaQecqE4t6WHBAfS3vg9cvFxQJRGvdEpwHQu5FwDRA0mSIA2XsYYj_-fDXWf6RhUpnuNGrM5kJ_0ZoC2ap8j2V36myVz9IATHg0NRi72uICE3JybbsJBS0pcARrOdCGBJMy58OYsuXqviZ9aoOTWfhLq42n33wMflu2jhyYc1s_0k6EimburFA6oQY6L0MSYlvAy9LcFI01OfU7Z8BS3sxwXdDiaefpzw1fzQmXwbwo45U45c_Nb6beaR8sanFnrnGwowg_G5"
                    fill
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent"></div>
                  <div className="absolute bottom-2 left-4">
                    <span className="bg-tertiary-container/30 backdrop-blur-md border border-white/10 text-[10px] font-bold px-2 py-0.5 rounded text-white flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-tertiary rounded-full animate-pulse"></span> SELLING FAST
                    </span>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <p className="text-on-surface-variant text-xs line-clamp-2">Golden Gate Park transforms into a sonic landscape with over 40 artists across 3 days of pure kinetic energy.</p>
                  <Link className="text-secondary text-xs font-bold hover:underline" href="#">View Lineup Details</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black w-full py-12 px-6 mt-auto border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between items-center max-w-7xl mx-auto gap-8">
          <div className="text-lg font-black text-slate-300">VIBE TICKETS</div>
          <div className="flex flex-wrap gap-6">
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors" href="/">Terms of Service</Link>
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors" href="/">Privacy Policy</Link>
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors" href="/">Support Center</Link>
            <Link className="font-spline-sans text-xs font-medium tracking-normal text-slate-500 hover:text-cyan-400 transition-colors" href="/">Partner Portal</Link>
          </div>
          <div className="font-spline-sans text-xs font-medium tracking-normal text-slate-500">
            © 2024 VIBE TICKETS. LIVE THE KINETIC ENERGY.
          </div>
        </div>
      </footer>
    </>
  );
}
