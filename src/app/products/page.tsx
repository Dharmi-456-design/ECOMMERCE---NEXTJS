"use client";

import { useEffect, useState } from "react";
import { Heart, Package, Plus, Search, ShoppingCart, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import Sidebar from "@/components/Sidebar";
import type { Product } from "@/types/product";

const initialForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  image: "/next.svg",
  stock: "10",
  brand: "",
  rating: "4.5",
};

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    description:
      "Over-ear wireless headphones with noise cancellation and 30-hour battery life.",
    price: 2499,
    category: "Electronics",
    image: "/next.svg",
    stock: 15,
    brand: "SoundPro",
    rating: 4.5,
  },
  {
    name: "Smart Watch Series 5",
    description:
      "Smartwatch with fitness tracking, heart rate monitoring, and AMOLED display.",
    price: 3999,
    category: "Wearables",
    image: "/next.svg",
    stock: 12,
    brand: "TechTime",
    rating: 4.3,
  },
  {
    name: "Mechanical Keyboard",
    description:
      "RGB mechanical keyboard with tactile switches and a durable design.",
    price: 1899,
    category: "Accessories",
    image: "/next.svg",
    stock: 20,
    brand: "KeyCraft",
    rating: 4.7,
  },
  {
    name: "Wireless Gaming Mouse",
    description:
      "Ergonomic gaming mouse with adjustable DPI and customizable buttons.",
    price: 1299,
    category: "Accessories",
    image: "/next.svg",
    stock: 25,
    brand: "ProGear",
    rating: 4.2,
  },
  {
    name: "Portable Bluetooth Speaker",
    description:
      "Compact waterproof speaker with powerful sound and 12-hour battery life.",
    price: 1599,
    category: "Audio",
    image: "/next.svg",
    stock: 18,
    brand: "BoomBox",
    rating: 4.6,
  },
  {
    name: "Laptop Backpack",
    description:
      "Water-resistant backpack with laptop compartment and multiple storage pockets.",
    price: 999,
    category: "Bags",
    image: "/next.svg",
    stock: 30,
    brand: "UrbanCarry",
    rating: 4.1,
  },
  {
    name: "4K USB-C Monitor 27-inch",
    description:
      "Ultra-sharp IPS display with 99% sRGB color accuracy and 65W USB-C power delivery.",
    price: 24999,
    category: "Electronics",
    image: "/next.svg",
    stock: 8,
    brand: "VisionPro",
    rating: 4.8,
  },
  {
    name: "Noise Cancelling Earbuds",
    description:
      "True wireless earbuds with active noise cancellation and wireless charging case.",
    price: 3499,
    category: "Audio",
    image: "/next.svg",
    stock: 22,
    brand: "SoundPro",
    rating: 4.5,
  },
  {
    name: "Fitness Tracker Band 7",
    description:
      "Lightweight fitness band with SpO2 tracking, sleep analysis, and 14-day battery.",
    price: 2199,
    category: "Wearables",
    image: "/next.svg",
    stock: 19,
    brand: "TechTime",
    rating: 4.4,
  },
  {
    name: "Pro Gaming Headset",
    description:
      "7.1 surround sound gaming headset with detachable noise-cancelling mic.",
    price: 2899,
    category: "Gaming",
    image: "/next.svg",
    stock: 14,
    brand: "ProGear",
    rating: 4.6,
  },
  {
    name: "Aluminum Laptop Stand",
    description:
      "Ergonomic foldable laptop stand with ventilated aluminum alloy build.",
    price: 1199,
    category: "Accessories",
    image: "/next.svg",
    stock: 35,
    brand: "DeskCraft",
    rating: 4.7,
  },
  {
    name: "7-in-1 USB-C Hub",
    description:
      "Compact USB-C hub with 4K HDMI, 100W PD, SD card reader, and 3x USB 3.0 ports.",
    price: 1799,
    category: "Accessories",
    image: "/next.svg",
    stock: 28,
    brand: "PortLink",
    rating: 4.5,
  },
  {
    name: "RGB Gaming Mousepad XL",
    description:
      "Extended micro-woven cloth mousepad with 12 RGB lighting modes and non-slip base.",
    price: 899,
    category: "Gaming",
    image: "/next.svg",
    stock: 40,
    brand: "KeyCraft",
    rating: 4.3,
  },
  {
    name: "Travel Tech Organizer Pouch",
    description:
      "Compact water-repellent organizer for cables, power banks, SSDs, and adapters.",
    price: 749,
    category: "Bags",
    image: "/next.svg",
    stock: 24,
    brand: "UrbanCarry",
    rating: 4.4,
  },
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [search, setSearch] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setError(data.error || "Failed to load products");
          return;
        }
        setProducts(data.products ?? []);
      } catch {
        if (!cancelled) {
          setError("Could not connect to products API");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void loadProducts();
    return () => {
      cancelled = true;
    };
  }, []);

  function toggleWishlist(id: string) {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function addToCart(id: string) {
    setCart((prev) => ({
      ...prev,
      [id]: (prev[id] ?? 0) + 1,
    }));
  }

  function removeFromCart(id: string) {
    setCart((prev) => {
      const current = prev[id] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: current - 1 };
    });
  }

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          description: form.description,
          price: Number(form.price),
          category: form.category,
          image: form.image,
          stock: Number(form.stock),
          brand: form.brand || undefined,
          rating: Number(form.rating),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to create product");
        return;
      }
      setForm(initialForm);
      setProducts((prev) => [data.product, ...prev]);
      setShowAddForm(false);
    } catch {
      setError("Network error while creating product");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleSeedSamples() {
    setSeeding(true);
    setError(null);

    try {
      const created: Product[] = [];
      for (const sample of sampleProducts) {
        const res = await fetch("/api/products", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(sample),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Failed to seed sample products");
          break;
        }
        if (data.product) {
          created.push(data.product);
        }
      }
      if (created.length > 0) {
        setProducts((prev) => [...created, ...prev]);
      }
    } catch {
      setError("Network error while seeding sample products");
    } finally {
      setSeeding(false);
    }
  }

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const cartCount = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Sidebar />

      <main className="space-y-8 p-6 md:p-10 lg:ml-64">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">Products</h1>
            <p className="mt-1 text-sm text-slate-400">
              Browse products and manage your shopping cart.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 text-sm font-medium text-slate-200">
              <Heart size={18} className="text-rose-500" />
              <span>{wishlist.length}</span>
            </div>

            <button
              type="button"
              onClick={() => {
                setOrderPlaced(false);
                setShowCart(true);
              }}
              className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800/80 px-3 py-2 transition hover:border-indigo-500/50 hover:bg-slate-800"
            >
              <div className="relative">
                <ShoppingCart size={20} className="text-slate-300" />
                {cartCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-xs text-white">
                    {cartCount}
                  </span>
                )}
              </div>
              <span className="text-sm font-medium text-slate-300">
                {cartCount} Items
              </span>
            </button>

            <button
              type="button"
              onClick={() => setShowAddForm((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
            >
              {showAddForm ? <X size={16} /> : <Plus size={16} />}
              {showAddForm ? "Close Form" : "Add Product"}
            </button>
          </div>
        </div>

        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {showAddForm && (
          <section className="rounded-xl border bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-semibold">Add New Product</h2>

            <form onSubmit={handleCreate} className="grid gap-4 sm:grid-cols-2">
              <input
                type="text"
                required
                placeholder="Product name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Category (e.g. Electronics)"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <input
                type="number"
                required
                min={0}
                placeholder="Price (₹)"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <input
                type="number"
                required
                min={0}
                placeholder="Stock"
                value={form.stock}
                onChange={(e) => setForm({ ...form, stock: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Brand (optional)"
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <input
                type="number"
                min={0}
                max={5}
                step="0.1"
                placeholder="Rating (0 - 5)"
                value={form.rating}
                onChange={(e) => setForm({ ...form, rating: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Image URL"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                className="w-full rounded-lg border px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none sm:col-span-2"
              />
              <textarea
                required
                placeholder="Description"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                className="w-full rounded-lg border px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none sm:col-span-2"
                rows={3}
              />

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-50"
                >
                  {submitting ? "Saving..." : "Save Product"}
                </button>
              </div>
            </form>
          </section>
        )}

        {/* Search */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        {/* Product Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Showing {filteredProducts.length} products
          </p>
          <p className="text-sm text-gray-500">
            {wishlist.length} Wishlisted
          </p>
        </div>

        {/* Product Grid */}
        {loading ? (
          <p className="text-sm text-gray-500">Loading products...</p>
        ) : filteredProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isWishlisted={wishlist.includes(product._id)}
                toggleWishlist={toggleWishlist}
                quantity={cart[product._id] ?? 0}
                addToCart={addToCart}
                removeFromCart={removeFromCart}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
            <Package size={40} className="mx-auto text-gray-300" />
            <h3 className="mt-4 font-semibold text-gray-900">
              No products found
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {products.length === 0
                ? "Your MongoDB catalog is empty. Add a product or load sample products."
                : "Try searching with a different product name."}
            </p>
            {products.length === 0 && (
              <button
                type="button"
                onClick={handleSeedSamples}
                disabled={seeding}
                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-50"
              >
                <Plus size={16} />
                {seeding ? "Adding Sample Products..." : "Load Sample Products"}
              </button>
            )}
          </div>
        )}
      </main>

      {/* Slide-over Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-900 p-6 text-slate-100 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <ShoppingCart size={20} className="text-indigo-400" />
                <h2 className="text-lg font-bold text-white">
                  Your Cart ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowCart(false)}
                className="rounded-lg border border-slate-700 p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                aria-label="Close cart"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto py-5">
              {orderPlaced ? (
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                  <p className="text-lg font-bold text-emerald-300">
                    Order Placed Successfully!
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Your Cash on Delivery order has been confirmed. Thank you
                    for shopping with DashStore!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderPlaced(false);
                      setShowCart(false);
                    }}
                    className="mt-5 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cartCount === 0 ? (
                <div className="py-16 text-center">
                  <ShoppingCart
                    size={42}
                    className="mx-auto text-slate-600"
                  />
                  <p className="mt-3 text-base font-semibold text-white">
                    Your cart is empty
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Add products from the catalog to see them here.
                  </p>
                </div>
              ) : (
                Object.entries(cart).map(([id, qty]) => {
                  const item = products.find((p) => p._id === id);
                  if (!item) return null;
                  return (
                    <div
                      key={id}
                      className="flex items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-800/70 p-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-white">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          ₹{item.price.toLocaleString("en-IN")} × {qty}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => removeFromCart(id)}
                          className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-sm font-semibold text-slate-200 hover:bg-slate-700"
                        >
                          -
                        </button>
                        <span className="w-5 text-center text-sm font-semibold text-white">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => addToCart(id)}
                          className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-sm font-semibold text-slate-200 hover:bg-slate-700"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {cartCount > 0 && !orderPlaced && (
              <div className="border-t border-slate-800 pt-4">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Shipping</span>
                  <span className="text-emerald-400">Free</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-base font-bold text-white">
                  <span>Total (COD)</span>
                  <span>
                    ₹
                    {Object.entries(cart)
                      .reduce((sum, [id, qty]) => {
                        const item = products.find((p) => p._id === id);
                        return sum + (item ? item.price * qty : 0);
                      }, 0)
                      .toLocaleString("en-IN")}
                  </span>
                </div>
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setCart({})}
                    className="rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-700"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setCart({});
                      setOrderPlaced(true);
                    }}
                    className="flex-1 rounded-xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:bg-indigo-500"
                  >
                    Place Order (COD)
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
