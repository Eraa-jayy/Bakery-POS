import Link from "next/link";
import { ShoppingBag, Users, Heart, Award } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white shadow-lg shadow-amber-200">
              <ShoppingBag size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Bakery<span className="text-amber-500">POS</span></span>
          </div>
          <div className="hidden space-x-8 md:flex">
            <Link href="/" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Home</Link>
            <Link href="/#features" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Features</Link>
            <Link href="/about" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">About</Link>
            <Link href="/contact" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Contact Us</Link>
          </div>
          <Link 
            href="/login" 
            className="rounded-full bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-slate-800 hover:shadow-xl active:scale-95"
          >
            Sign In
          </Link>
        </div>
      </nav>

      <main className="flex-1 pt-20">
        {/* Hero Section */}
        <section className="relative overflow-hidden px-6 py-24 lg:py-32 bg-slate-50">
          <div className="mx-auto max-w-7xl text-center">
            <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
              Our <span className="text-amber-500">Story</span>
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">
              We built Bakery POS with a simple mission: to empower local bakeries with the modern tools they need to thrive in a digital world without losing their artisanal touch.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 items-center">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-6">
                  Made for bakers, by tech enthusiasts who love bread.
                </h2>
                <p className="text-lg text-slate-600 mb-6">
                  Running a bakery is hard work. Early mornings, precise measurements, and constant customer interaction leave little time to worry about complex software.
                </p>
                <p className="text-lg text-slate-600 mb-6">
                  That's why we designed Bakery POS to be intuitive, fast, and reliable. Whether you're managing a sudden rush of customers or taking complex custom cake preorders, our system is built to handle it effortlessly.
                </p>
                <div className="grid grid-cols-2 gap-6 mt-10">
                  <div className="flex flex-col items-start">
                     <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600 mb-4">
                       <Users size={24} />
                     </div>
                     <h3 className="text-xl font-bold text-slate-900">Community</h3>
                     <p className="text-slate-600 mt-2">Built for local businesses.</p>
                  </div>
                  <div className="flex flex-col items-start">
                     <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600 mb-4">
                       <Heart size={24} />
                     </div>
                     <h3 className="text-xl font-bold text-slate-900">Passion</h3>
                     <p className="text-slate-600 mt-2">Crafted with care and precision.</p>
                  </div>
                </div>
              </div>
              <div className="relative h-[500px] rounded-3xl bg-slate-200 overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/20 to-orange-400/20 mix-blend-multiply" />
                <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 p-8 text-center text-slate-500">
                  <Award size={64} className="mb-4 text-amber-300" />
                  <p className="text-xl font-medium">Empowering local bakeries since 2026</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 text-center text-slate-500">
          <p>© 2026 BakeryPOS Systems. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
