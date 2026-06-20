"use client";
import { useCart } from "@/app/context/cart-context";

export default function AddToCartButton({ product }) {
  const { addItem } = useCart();

  return (
    <button
      type="button"
      onClick={() => addItem(product)}
      className="inline-flex w-full items-center justify-center rounded-2xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700"
    >
      Add to cart
    </button>
  );
}
