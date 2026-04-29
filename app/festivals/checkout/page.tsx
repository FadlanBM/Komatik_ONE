import Image from "next/image";
import Link from "next/link";

export default function CheckoutPage() {
  return (
    <>
      {/* TopNavBar */}
      <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-indigo-950/40 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.36)]">
        <nav className="flex justify-between items-center w-full px-6 py-4 max-w-7xl mx-auto">
          <div className="text-2xl font-black text-white italic tracking-tighter">VIBE TICKETS</div>
          <div className="hidden md:flex items-center space-x-8">
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/">Discover</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/festivals">Festivals</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-slate-300 hover:text-white transition-colors" href="/nightlife">Nightlife</Link>
            <Link className="font-spline-sans uppercase tracking-wider text-sm font-bold text-cyan-400 border-b-2 border-cyan-400 pb-1" href="/my-tickets">My Tickets</Link>
          </div>
          <div className="flex items-center space-x-4">
            <button className="material-symbols-outlined text-slate-300 hover:text-white transition-all">shopping_cart</button>
            <button className="material-symbols-outlined text-slate-300 hover:text-white transition-all">account_circle</button>
          </div>
        </nav>
      </header>

      {/* Checkout Content */}
      <main className="flex-grow pt-24 pb-16 px-6 max-w-7xl mx-auto w-full">
        <div className="mb-10">
          <Link href="/festivals/select-tickets" className="flex items-center text-secondary hover:text-primary-stitch transition-colors mb-2 group">
            <span className="material-symbols-outlined mr-2 group-hover:-translate-x-1 transition-transform">arrow_back</span>
            <span className="font-label-md text-sm uppercase font-bold">Back to Selection</span>
          </Link>
          <h1 className="font-headline-xl text-headline-xl text-white italic">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Forms */}
          <div className="lg:col-span-7 space-y-10">
            {/* Contact Information */}
            <section className="glass-surface p-10 rounded-xl">
              <div className="flex items-center mb-6">
                <span className="material-symbols-outlined text-secondary mr-2">contact_mail</span>
                <h2 className="font-headline-md text-headline-md text-white">Contact Information</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1 md:col-span-2">
                  <label className="font-label-md text-xs text-on-surface-variant uppercase font-bold tracking-widest">Full Name</label>
                  <input className="w-full bg-surface-container-highest border-white/10 focus:border-secondary focus:ring-1 focus:ring-secondary text-white rounded-lg p-3 transition-all outline-none" placeholder="John Doe" type="text" />
                </div>
                <div className="space-y-1">
                  <label className="font-label-md text-xs text-on-surface-variant uppercase font-bold tracking-widest">Email Address</label>
                  <input className="w-full bg-surface-container-highest border-white/10 focus:border-secondary focus:ring-1 focus:ring-secondary text-white rounded-lg p-3 transition-all outline-none" placeholder="john@example.com" type="email" />
                </div>
                <div className="space-y-1">
                  <label className="font-label-md text-xs text-on-surface-variant uppercase font-bold tracking-widest">Phone Number</label>
                  <input className="w-full bg-surface-container-highest border-white/10 focus:border-secondary focus:ring-1 focus:ring-secondary text-white rounded-lg p-3 transition-all outline-none" placeholder="+1 (555) 000-0000" type="tel" />
                </div>
              </div>
            </section>

            {/* Payment Selection */}
            <section className="glass-surface p-10 rounded-xl">
              <div className="flex items-center mb-6">
                <span className="material-symbols-outlined text-secondary mr-2">payments</span>
                <h2 className="font-headline-md text-headline-md text-white">Payment Method</h2>
              </div>
              <div className="space-y-6">
                {/* Credit Card Option */}
                <div className="border border-secondary bg-surface-container-high/50 p-6 rounded-xl cursor-pointer group transition-all">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex items-center">
                      <span className="material-symbols-outlined text-secondary mr-2" style={{ fontVariationSettings: "'FILL' 1" }}>radio_button_checked</span>
                      <span className="font-label-md text-sm text-white font-bold uppercase tracking-wide">Credit / Debit Card</span>
                    </div>
                    <div className="flex space-x-2 opacity-60">
                      <span className="material-symbols-outlined">credit_card</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-1 md:col-span-2">
                      <input className="w-full bg-surface-container-highest border-white/10 focus:border-secondary focus:ring-1 focus:ring-secondary text-white rounded-lg p-3 transition-all outline-none" placeholder="Card Number" type="text" />
                    </div>
                    <div className="space-y-1">
                      <input className="w-full bg-surface-container-highest border-white/10 focus:border-secondary focus:ring-1 focus:ring-secondary text-white rounded-lg p-3 transition-all outline-none" placeholder="MM/YY" type="text" />
                    </div>
                    <div className="space-y-1 relative">
                      <input className="w-full bg-surface-container-highest border-white/10 focus:border-secondary focus:ring-1 focus:ring-secondary text-white rounded-lg p-3 transition-all outline-none" placeholder="CVV" type="text" />
                      <span className="material-symbols-outlined absolute right-3 top-3 text-on-surface-variant cursor-help">help_outline</span>
                    </div>
                  </div>
                </div>
                {/* Digital Wallet Option */}
                <div className="border border-white/10 bg-white/5 p-6 rounded-xl cursor-pointer hover:bg-white/10 transition-all flex items-center justify-between">
                  <div className="flex items-center">
                    <span className="material-symbols-outlined text-on-surface-variant mr-2">radio_button_unchecked</span>
                    <span className="font-label-md text-sm text-on-surface-variant font-bold uppercase tracking-wide">Digital Wallet (Apple Pay / Google Pay)</span>
                  </div>
                  <div className="flex space-x-2">
                    <span className="material-symbols-outlined text-on-surface-variant">account_balance_wallet</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Privacy & Terms Notice */}
            <div className="flex items-start space-x-3 px-1">
              <input className="mt-1.5 rounded bg-surface-container-highest border-white/10 text-secondary focus:ring-secondary cursor-pointer" type="checkbox" />
              <p className="text-on-surface-variant text-sm leading-relaxed">
                I agree to the <Link className="text-secondary hover:underline" href="#">Terms of Service</Link> and <Link className="text-secondary hover:underline" href="#">Privacy Policy</Link>. VIBE TICKETS ensures your payment is processed securely via 256-bit encryption.
              </p>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="ticket-stub rounded-xl overflow-hidden sticky top-24">
              {/* Event Header */}
              <div className="relative h-44">
                <Image
                  className="w-full h-full object-cover"
                  alt="NEON VELOCITY FESTIVAL"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5H9dQ4TlFn17MlvDqUuwHeGFBrGeRdLrYyE96pb92mJTRH0tobwdWMGPT0Oyv9RZRJ4DJgaCJt4aXrrR1EpU2DCJ4_gyVrdv-E2_XDcjNHabsanWwFP_05do9G97lxRxFnIzYeO5XEtYdIOossgTbHdgH9R4KZSm1m6MzQ1lQYQebKQ_au437XCu_MCjq7ES0kJUgQsmnU3G0-_VBDOJr5dDd1anV_0Pcfnn17mHBsXQl6a87ZhJ9uFI5u2oKqLKelnX1jeE_W22c"
                  fill
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1326] to-transparent"></div>
                <div className="absolute bottom-4 left-6 right-6">
                  <span className="inline-block bg-tertiary-container text-on-tertiary-container text-[10px] font-bold px-2 py-0.5 rounded-full mb-2 uppercase tracking-widest">Live Event</span>
                  <h3 className="font-headline-md text-headline-md text-white uppercase italic">NEON VELOCITY FESTIVAL</h3>
                  <p className="text-secondary text-xs font-bold flex items-center mt-1">
                    <span className="material-symbols-outlined text-xs mr-1">calendar_month</span> Oct 24, 2024 • 9:00 PM
                  </p>
                </div>
              </div>

              {/* Order Details */}
              <div className="p-10 space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-white">
                    <span className="font-body-md text-sm">2x General Admission</span>
                    <span className="font-body-md text-sm font-bold">$158.00</span>
                  </div>
                  <div className="flex justify-between items-center text-on-surface-variant text-xs font-bold uppercase tracking-wide">
                    <span className="font-body-md">Service Fee</span>
                    <span className="font-body-md">$12.50</span>
                  </div>
                  <div className="flex justify-between items-center text-on-surface-variant text-xs font-bold uppercase tracking-wide">
                    <span className="font-body-md">Facility Charge</span>
                    <span className="font-body-md">$4.00</span>
                  </div>
                </div>

                {/* Punch line separator */}
                <div className="dashed-line my-10"></div>

                <div className="space-y-6 pt-2">
                  <div className="flex justify-between items-center text-white">
                    <span className="font-headline-md text-headline-md">Total</span>
                    <span className="font-headline-md text-headline-md text-secondary">$174.50</span>
                  </div>
                  <button className="w-full bg-primary-container hover:bg-primary-stitch py-4 rounded-xl font-headline-md text-white transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)] active:scale-95 duration-100 flex items-center justify-center group">
                    COMPLETE PURCHASE
                    <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform">lock</span>
                  </button>
                  <div className="flex items-center justify-center space-x-2 text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">
                    <span className="material-symbols-outlined text-sm">verified_user</span>
                    <span>SECURE CHECKOUT</span>
                  </div>
                </div>
              </div>

              {/* Decorative Stub Bottom */}
              <div className="bg-surface-container-low p-4 flex justify-between items-center border-t border-white/5">
                <div className="flex space-x-1 opacity-20">
                  <div className="w-1 h-6 bg-white"></div>
                  <div className="w-2 h-6 bg-white"></div>
                  <div className="w-0.5 h-6 bg-white"></div>
                  <div className="w-1 h-6 bg-white"></div>
                  <div className="w-3 h-6 bg-white"></div>
                  <div className="w-1 h-6 bg-white"></div>
                </div>
                <div className="text-[10px] text-on-surface-variant font-mono uppercase tracking-tighter">ORDER ID: VT-8829-PX-01</div>
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-12 px-6 mt-auto bg-black border-t border-white/5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:justify-between items-center max-w-7xl mx-auto">
          <div className="mb-6 lg:mb-0">
            <div className="text-lg font-black text-slate-300 mb-2 italic">VIBE TICKETS</div>
            <p className="font-spline-sans text-[10px] font-bold tracking-widest text-slate-500 uppercase">© 2024 VIBE TICKETS. LIVE THE KINETIC ENERGY.</p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-4">
            <Link className="font-spline-sans text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Terms of Service</Link>
            <Link className="font-spline-sans text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Privacy Policy</Link>
            <Link className="font-spline-sans text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Support Center</Link>
            <Link className="font-spline-sans text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200" href="/">Partner Portal</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
