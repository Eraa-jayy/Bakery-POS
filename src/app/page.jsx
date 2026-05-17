import Link from "next/link";
import { 
  ShoppingBag, 
  BarChart3, 
  Package, 
  ArrowRight, 
  ShieldCheck,
  Zap,
  Coffee
} from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white shadow-lg shadow-amber-200">
              <ShoppingBag size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Hela<span className="text-amber-500">POS</span></span>
          </div>
          <div className="hidden space-x-8 md:flex">
            <Link href="/" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Home</Link>
            <a href="/#features" className="text-sm font-medium text-slate-600 hover:text-amber-500 transition-colors">Features</a>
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
        <section className="relative overflow-hidden px-6 py-24 lg:py-32">
          <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 opacity-20 [mask-image:radial-gradient(closest-side,white,transparent)]">
            <div className="absolute inset-0 bg-gradient-to-r from-amber-300 to-orange-400" />
          </div>
          
          <div className="mx-auto max-w-7xl text-center">
            <div className="mb-6 inline-flex items-center rounded-full border border-amber-100 bg-amber-50 px-4 py-1.5 text-sm font-medium text-amber-700">
              <Zap size={16} className="mr-2" />
              Now powered by Next.js 16
            </div>
            <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-slate-900 sm:text-7xl">
              Modern Point of Sale for <span className="text-amber-500">Hela POS</span>
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">
              Streamline your retail and food operations with our lightning-fast POS system. 
              Manage inventory, track sales in real-time, and delight your customers with effortless checkout.
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link 
                href="/login" 
                className="group flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-amber-500 px-8 text-lg font-bold text-white shadow-xl shadow-amber-200 transition-all hover:bg-amber-600 hover:shadow-2xl sm:w-auto"
              >
                Get Started
                <ArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link 
                href="/pos" 
                className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-8 text-lg font-bold text-slate-700 transition-all hover:border-amber-200 hover:bg-amber-50 sm:w-auto"
              >
                Try POS Demo
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="bg-slate-50 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16 text-center">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Everything you need to grow</h2>
              <p className="mt-4 text-slate-600">Powerful tools designed specifically for the modern food & retail industry.</p>
            </div>
            
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <FeatureCard 
                icon={<ShoppingBag className="text-amber-500" />}
                title="Fast Checkout"
                description="Intuitive interface designed for speed. Process orders in seconds and keep lines moving."
              />
              <FeatureCard 
                icon={<BarChart3 className="text-amber-500" />}
                title="Real-time Analytics"
                description="Monitor your sales, top-performing products, and peak hours from anywhere."
              />
              <FeatureCard 
                icon={<Package className="text-amber-500" />}
                title="Inventory Tracking"
                description="Never run out of raw ingredients again. Track goods and finished dishes automatically."
              />
              <FeatureCard 
                icon={<ShieldCheck className="text-amber-500" />}
                title="Secure Payments"
                description="Integrated payment processing with industry-standard security and encryption."
              />
              <FeatureCard 
                icon={<Coffee className="text-amber-500" />}
                title="Recipe Management"
                description="Store and manage your secret ingredients while tracking costs per batch."
              />
              <FeatureCard 
                icon={<Zap className="text-amber-500" />}
                title="Cloud Sync"
                description="Your data is always backed up and accessible across all your devices."
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-100 bg-white py-12">
        <div className="mx-auto max-w-7xl px-6 text-center text-slate-500">
          <p>© 2026 HelaPOS Systems. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="rounded-3xl border border-white bg-white p-8 shadow-sm transition-all hover:shadow-md">
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 shadow-inner">
        {icon}
      </div>
      <h3 className="mb-3 text-xl font-bold text-slate-900">{title}</h3>
      <p className="leading-relaxed text-slate-600">{description}</p>
    </div>
  );
}
