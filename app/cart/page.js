"use client";
import Link from "next/link";
import { useCart } from "@/app/context/cart-context";

export default function CartPage() {
  const { cart, total, updateQuantity, removeItem, clearCart, count } = useCart();

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Your cart</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Review items before checkout
              </h1>
            </div>
            <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
              {count} item{count === 1 ? "" : "s"}
            </div>
          </div>
        </section>

        {cart.length === 0 ? (
          <section className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <p className="text-lg font-medium text-slate-700">Your cart is empty.</p>
            <Link href="/" className="mt-4 inline-flex rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
              Browse products
            </Link>
          </section>
        ) : (
          <section className="grid gap-8 lg:grid-cols-[2fr_1fr]">
            <div className="space-y-6">
              {cart.map((item) => (
                <div key={item._id} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="h-28 w-28 overflow-hidden rounded-3xl bg-slate-100">
                      <img
                        src={item.image || "https://via.placeholder.com/200x200?text=No+image"}
                        alt={item.title}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
                      <p className="mt-2 text-sm text-slate-600">₹{item.price?.toFixed(2)}</p>
                      <div className="mt-4 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item._id, item.quantity - 1)}
                          className="rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-700"
                        >
                          −
                        </button>
                        <span className="inline-flex min-w-10 items-center justify-center rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-900">
                          {item.quantity ?? 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item._id, item.quantity + 1)}
                          className="rounded-xl border border-slate-300 px-3 py-2 text-sm text-slate-700"
                        >
                          +
                        </button>
                        <button
                          type="button"
                          onClick={() => removeItem(item._id)}
                          className="ml-auto text-sm font-medium text-rose-600 hover:text-rose-700"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between text-sm text-slate-600">
                  <span>Subtotal</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-600">
                  Delivery will be coordinated by local sellers within the Noida society.
                </div>
                <Link href="/checkout" className="inline-flex w-full items-center justify-center rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700">
                  Proceed to checkout
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="w-full rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold cursor-pointer text-slate-700 transition hover:bg-slate-50"
                >
                  Clear cart
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
