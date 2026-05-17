import Link from "next/link";
import { ShoppingBag, Mail, Phone, MapPin, Send } from "lucide-react";

export default function ContactPage() {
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
        <section className="relative overflow-hidden px-6 py-24 lg:py-32 bg-slate-50 border-b border-slate-100">
          <div className="mx-auto max-w-7xl text-center">
            <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
              Get in <span className="text-amber-500">Touch</span>
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-600">
              Have questions about how Bakery POS can transform your business? Our team is ready to help you find the perfect solution.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
              
              {/* Contact Info */}
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-8">
                  We'd love to hear from you
                </h2>
                
                <div className="space-y-8">
                  <div className="flex items-start">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-500 shadow-sm mr-6 shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">Email Us</h3>
                      <p className="mt-2 text-slate-600">Our friendly team is here to help.</p>
                      <a href="mailto:hello@bakerypos.com" className="mt-2 inline-block font-medium text-amber-600 hover:text-amber-500">hello@bakerypos.com</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-500 shadow-sm mr-6 shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">Visit Us</h3>
                      <p className="mt-2 text-slate-600">Come say hello at our office HQ.</p>
                      <p className="mt-2 font-medium text-slate-900">100 Baker Street<br/>San Francisco, CA 94104</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-500 shadow-sm mr-6 shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-900">Call Us</h3>
                      <p className="mt-2 text-slate-600">Mon-Fri from 8am to 5pm.</p>
                      <a href="tel:+15550000000" className="mt-2 inline-block font-medium text-amber-600 hover:text-amber-500">+1 (555) 000-0000</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="rounded-3xl bg-white p-8 shadow-xl border border-slate-100">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="first-name" className="block text-sm font-medium text-slate-700">First name</label>
                      <input type="text" id="first-name" className="mt-2 block w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-amber-500" placeholder="Jane" />
                    </div>
                    <div>
                      <label htmlFor="last-name" className="block text-sm font-medium text-slate-700">Last name</label>
                      <input type="text" id="last-name" className="mt-2 block w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-amber-500" placeholder="Smith" />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email address</label>
                    <input type="email" id="email" className="mt-2 block w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-amber-500" placeholder="jane@bakery.com" />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700">Message</label>
                    <textarea id="message" rows={4} className="mt-2 block w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-amber-500 focus:outline-none focus:ring-amber-500" placeholder="How can we help you?"></textarea>
                  </div>
                  
                  <button type="button" className="group flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-amber-200 transition-all hover:bg-amber-600 hover:shadow-xl active:scale-95">
                    Send Message
                    <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </button>
                </form>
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
