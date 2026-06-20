"use client";

import { useState } from "react";
import { useCart } from "@/app/context/cart-context";

const initialFormState = {
  customerName: "",
  societyBlock: "",
  flatNumber: "",
  contactNumber: "",
};

export default function CheckoutPage() {
  const { cart, total, clearCart } = useCart();
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const placeOrder = async (event) => {
    event.preventDefault();

    if (cart.length === 0 || isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          items: cart.map((item) => ({
            productId: item._id,
            title: item.title,
            price: item.price,
            quantity: item.quantity ?? 1,
            image: item.image,
          })),
          totalAmount: total,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to place order.");
      }

      clearCart();
      setFormData(initialFormState);
      alert("Thank you! Your order has been placed successfully.");
    } catch (error) {
      alert(error.message || "Failed to place order.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Checkout</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Complete your order for society delivery
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Enter your society details and delivery preferences below. After checkout, a local seller will confirm your order and delivery timings.
          </p>
        </section>

        <form onSubmit={placeOrder} className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Shipping details</h2>
            <div className="mt-6 space-y-5">
              <label className="block text-sm font-medium text-slate-700">
                Full name
                <input
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  type="text"
                  required
                  placeholder="Aarti Sharma"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring focus:ring-indigo-200/50"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Society block / tower
                <input
                  name="societyBlock"
                  value={formData.societyBlock}
                  onChange={handleChange}
                  type="text"
                  required
                  placeholder="Block A, Tower 2"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring focus:ring-indigo-200/50"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Flat / apartment no.
                <input
                  name="flatNumber"
                  value={formData.flatNumber}
                  onChange={handleChange}
                  type="text"
                  required
                  placeholder="Flat 305"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring focus:ring-indigo-200/50"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Contact number
                <input
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring focus:ring-indigo-200/50"
                />
              </label>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Order summary</h2>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-900">Items</p>
                <p className="mt-2 text-sm text-slate-600">{cart.length} product{cart.length === 1 ? "" : "s"} in cart</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-900">Estimated delivery</p>
                <p className="mt-2 text-sm text-slate-600">Within 24 hours inside your society</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-900">Payment</p>
                <p className="mt-2 text-sm text-slate-600">Cash on delivery or online payment after seller confirmation.</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-900">Total</p>
                <p className="mt-2 text-sm text-slate-600">₹{total.toFixed(2)}</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-sm font-medium text-slate-900">Community note</p>
                <p className="mt-2 text-sm text-slate-600">Local sellers will coordinate delivery within the society gate.</p>
              </div>
              <button
                type="submit"
                disabled={isSubmitting || cart.length === 0}
                className="mt-4 w-full cursor-pointer rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Placing order..." : "Place order"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
