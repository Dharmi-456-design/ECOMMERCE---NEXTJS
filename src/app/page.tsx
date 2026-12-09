import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Headphones,
  Laptop,
  Package,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Watch,
  Gamepad2,
  Backpack,
  Zap,
  Quote,
} from "lucide-react";

const categories = [
  {
    name: "Electronics",
    description: "Headphones, monitors & smart gadgets",
    icon: Laptop,
    href: "/products?category=Electronics",
    accent: "from-indigo-500/20 to-blue-500/10 text-indigo-400 border-indigo-500/30",
  },
  {
    name: "Wearables",
    description: "Smartwatches & fitness trackers",
    icon: Watch,
    href: "/products?category=Wearables",
    accent: "from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/30",
  },
  {
    name: "Audio",
    description: "Speakers, earbuds & studio sound",
    icon: Headphones,
    href: "/products?category=Audio",
    accent: "from-violet-500/20 to-purple-500/10 text-violet-400 border-violet-500/30",
  },
  {
    name: "Gaming",
    description: "Keyboards, mice & pro accessories",
    icon: Gamepad2,
    href: "/products?category=Gaming",
    accent: "from-rose-500/20 to-pink-500/10 text-rose-400 border-rose-500/30",
  },
  {
    name: "Bags & Travel",
    description: "Laptop backpacks & everyday carry",
    icon: Backpack,
    href: "/products?category=Bags",
    accent: "from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/30",
  },
  {
    name: "Accessories",
    description: "Hubs, stands, cables & chargers",
    icon: Package,
    href: "/products?category=Accessories",
    accent: "from-cyan-500/20 to-sky-500/10 text-cyan-400 border-cyan-500/30",
  },
];

const featuredProducts = [
  {
    name: "4K USB-C Monitor 27-inch",
    category: "Electronics",
    price: 24999,
    rating: 4.8,
    tag: "Best Seller",
  },
  {
    name: "Wireless Bluetooth Headphones",
    category: "Audio",
    price: 2499,
    rating: 4.5,
    tag: "Popular",
  },
  {
    name: "Smart Watch Series 5",
    category: "Wearables",
    price: 3999,
    rating: 4.3,
    tag: "New Arrival",
  },
  {
    name: "Mechanical Keyboard RGB",
    category: "Gaming",
    price: 1899,
    rating: 4.7,
    tag: "Top Rated",
  },
];

const highlights = [
  {
    title: "Cash on Delivery",
    desc: "Pay only when your order arrives safely at your doorstep.",
    icon: Truck,
  },
  {
    title: "7-Day Easy Returns",
    desc: "Hassle-free return requests directly from your orders page.",
    icon: ShieldCheck,
  },
  {
    title: "Verified Reviews",
    desc: "Honest ratings from customers who actually bought the item.",
    icon: Star,
  },
];

const steps = [
  {
    step: "01",
    title: "Browse & Pick",
    desc: "Explore curated tech, wearables, and accessories with real-time stock.",
  },
  {
    step: "02",
    title: "Quick Checkout",
    desc: "Add to cart, sign in seamlessly, and place your Cash on Delivery order.",
  },
  {
    step: "03",
    title: "Track & Enjoy",
    desc: "Follow your order status from Pending to Delivered with 7-day returns.",
  },
];

const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Verified Buyer",
    quote:
      "Super fast delivery and the 4K monitor arrived in perfect condition. Love the dark UI!",
  },
  {
    name: "Priya Patel",
    role: "Verified Buyer",
    quote:
      "Cash on Delivery made it so easy to order. The mechanical keyboard feels amazing.",
  },
  {
    name: "Rohan Verma",
    role: "Verified Buyer",
    quote:
      "Cleanest shopping experience. Tracking my order status in real time is super helpful.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-900/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/25">
              <ShoppingBag size={20} />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Dash<span className="text-indigo-400">Store</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex">
            <Link href="/products" className="transition hover:text-white">
              Products
            </Link>
            <Link href="/dashboard" className="transition hover:text-white">
              Dashboard
            </Link>
            <Link href="/users" className="transition hover:text-white">
              Users
            </Link>
            <Link href="/settings" className="transition hover:text-white">
              Settings
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="rounded-lg border border-slate-700 bg-slate-800/80 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
            >
              Login
            </Link>
            <Link
              href="/products"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition hover:bg-indigo-500"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-500/20 via-slate-900 to-slate-900" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
              <Sparkles size={14} />
              <span>Next-Gen Tech &amp; Lifestyle Store</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl">
              Elevate Your Everyday{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                Tech &amp; Gear
              </span>
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">
              Discover curated electronics, wearables, audio gear, and everyday
              essentials. Built with fast checkout, Cash on Delivery, and
              real-time order tracking.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-500"
              >
                Explore Products
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
              >
                Go to Dashboard
              </Link>
            </div>
          </div>

          {/* Stats Bar */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-slate-800 bg-slate-800/40 p-6 backdrop-blur-sm sm:grid-cols-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-white sm:text-3xl">10K+</p>
              <p className="mt-1 text-xs text-slate-400">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-indigo-400 sm:text-3xl">500+</p>
              <p className="mt-1 text-xs text-slate-400">Curated Products</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-emerald-400 sm:text-3xl">4.9★</p>
              <p className="mt-1 text-xs text-slate-400">Average Rating</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-violet-400 sm:text-3xl">24/7</p>
              <p className="mt-1 text-xs text-slate-400">Order Support</p>
            </div>
          </div>

          {/* Trust / Feature Highlights */}
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-800 bg-slate-800/50 p-6 backdrop-blur-sm transition hover:border-slate-700"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
                    <Icon size={20} />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Shop by Category
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Browse our curated collections across top tech &amp; lifestyle
              categories.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 transition hover:text-indigo-300"
          >
            View all products <ArrowRight size={15} />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={cat.href}
                className="group rounded-2xl border border-slate-800 bg-slate-800/50 p-6 transition hover:-translate-y-0.5 hover:border-slate-700 hover:bg-slate-800/80"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border bg-gradient-to-br ${cat.accent}`}
                >
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white group-hover:text-indigo-300">
                  {cat.name}
                </h3>
                <p className="mt-1 text-sm text-slate-400">{cat.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="border-y border-slate-800/80 bg-slate-950/30 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-400">
                <Zap size={14} />
                <span>Trending Now</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Featured Products
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 transition hover:text-indigo-300"
            >
              Browse full catalog <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((item) => (
              <Link
                key={item.name}
                href="/products"
                className="group rounded-2xl border border-slate-800 bg-slate-800/60 p-5 transition hover:-translate-y-1 hover:border-indigo-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                    {item.tag}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-slate-300">
                    <Star size={13} className="fill-amber-400 text-amber-400" />
                    {item.rating}
                  </div>
                </div>
                <div className="my-6 flex h-28 items-center justify-center rounded-xl bg-slate-900/70">
                  <Package
                    size={44}
                    className="text-slate-600 transition group-hover:scale-105 group-hover:text-indigo-400"
                  />
                </div>
                <p className="text-xs text-slate-400">{item.category}</p>
                <h3 className="mt-1 font-semibold text-white group-hover:text-indigo-300">
                  {item.name}
                </h3>
                <p className="mt-2 text-lg font-bold text-white">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            How DashStore Works
          </h2>
          <p className="mt-2 text-sm text-slate-400">
            Simple, fast, and transparent from cart to doorstep.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div
              key={s.step}
              className="rounded-2xl border border-slate-800 bg-slate-800/40 p-6"
            >
              <span className="text-3xl font-extrabold text-indigo-500/40">
                {s.step}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-slate-800/80 bg-slate-950/30 py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Loved by Tech Enthusiasts
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              See what our verified customers say about shopping with us.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl border border-slate-800 bg-slate-800/50 p-6"
              >
                <Quote size={20} className="text-indigo-400/60" />
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-5 flex items-center gap-2 border-t border-slate-700/60 pt-4">
                  <CheckCircle2 size={16} className="text-emerald-400" />
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="relative overflow-hidden rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-600/20 via-slate-800 to-violet-600/20 p-8 text-center md:p-14">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to Upgrade Your Setup?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300">
            Create an account to save your cart, track orders, and unlock
            verified buyer reviews.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              href="/products"
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-500"
            >
              Start Shopping
            </Link>
            <Link
              href="/login"
              className="rounded-xl border border-slate-600 bg-slate-800/80 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950/50 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-400 sm:flex-row">
          <div className="flex items-center gap-2 font-semibold text-slate-200">
            <ShoppingBag size={18} className="text-indigo-400" />
            <span>DashStore</span>
          </div>
          <p>© 2026 DashStore. Built with Next.js &amp; MongoDB.</p>
          <div className="flex gap-5">
            <Link href="/products" className="hover:text-white">
              Products
            </Link>
            <Link href="/login" className="hover:text-white">
              Login
            </Link>
            <Link href="/dashboard" className="hover:text-white">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
