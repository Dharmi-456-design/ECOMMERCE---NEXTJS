"use client";

import { Product } from "@/types/product";
import { Heart, Minus, Package, Plus, ShoppingCart, Star } from "lucide-react";

interface ProductCardInterface {
  product: Product;
  isWishlisted: boolean;
  toggleWishlist: (id: string) => void;
  quantity: number;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
}

const ProductCard = ({
  product,
  isWishlisted,
  toggleWishlist,
  quantity,
  addToCart,
  removeFromCart,
}: ProductCardInterface) => {
  return (
    <div
      key={product._id}
      className="group overflow-hidden rounded-2xl border border-slate-700/70 bg-slate-800/80 shadow-sm transition hover:-translate-y-1 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/5"
    >
      {/* Product Image Placeholder */}
      <div className="relative flex h-52 items-center justify-center bg-slate-900/70">
        <Package size={64} className="text-slate-600 transition group-hover:scale-105 group-hover:text-slate-500" />

        {product.category && (
          <span className="absolute left-4 top-4 rounded-full border border-slate-700 bg-slate-800/90 px-2.5 py-1 text-xs font-medium text-slate-300">
            {product.category}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWishlist(product._id)}
          aria-label={
            isWishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          className="absolute right-4 top-4 rounded-full border border-slate-700 bg-slate-800/90 p-2 shadow-sm transition hover:scale-110"
        >
          <Heart
            size={18}
            className={
              isWishlisted ? "fill-rose-500 text-rose-500" : "text-slate-400"
            }
          />
        </button>
      </div>

      {/* Product Details */}
      <div className="p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star size={15} className="fill-amber-400 text-amber-400" />
            <span className="text-sm font-medium text-slate-200">
              {product.rating}
            </span>
            <span className="text-xs text-slate-500">/ 5</span>
          </div>
          {product.brand && (
            <span className="text-xs font-medium text-slate-400">
              {product.brand}
            </span>
          )}
        </div>

        <h3 className="mt-3 text-base font-semibold text-white">
          {product.name}
        </h3>

        <p className="mt-2 min-h-10 line-clamp-2 text-sm leading-5 text-slate-400">
          {product.description}
        </p>

        <div className="mt-5 flex items-center justify-between">
          <p className="text-xl font-bold text-white">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          {quantity > 0 && (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => removeFromCart(product._id)}
                className="rounded-lg border border-slate-600 bg-slate-700/60 p-1.5 text-slate-200 hover:bg-slate-700"
                aria-label="Decrease quantity"
              >
                <Minus size={14} />
              </button>

              <span className="text-sm font-semibold text-white">{quantity}</span>

              <button
                type="button"
                onClick={() => addToCart(product._id)}
                className="rounded-lg border border-slate-600 bg-slate-700/60 p-1.5 text-slate-200 hover:bg-slate-700"
                aria-label="Increase quantity"
              >
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => addToCart(product._id)}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500"
        >
          <ShoppingCart size={17} />
          {quantity > 0 ? "Add More" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
