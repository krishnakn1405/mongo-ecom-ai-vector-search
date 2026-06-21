"use client"
import Link from "next/link";
import { useEffect, useState } from "react";
import AddToCartButton from "@/app/components/AddToCartButton";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");
  const [keywords, setKeywords] = useState([]);

  useEffect(() => {
    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load products");
        return res.json();
      })
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message || "Unexpected error"))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = async () => {
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/ai-search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query })
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.error || "Search request failed.");
      }

      // API returns { results } from the AI search route.
      // Keep fallback support for older response shapes.
      setProducts(data.results || data.topProducts || data.products || []);
      setKeywords(data.keywords || []);
      console.log("Search results:", data);
    } catch (err) {
      setError(err.message || "Search failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Noida Society Marketplace</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Shop locally from your society community
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Discover products listed by neighbours and local vendors in your Noida society. Search, browse, and checkout in just a few clicks.
          </p>

          <div className="mx-auto mt-6 flex w-full max-w-3xl flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <input
              onChange={(e) => setQuery(e.target.value)}
              value={query}
              type="text"
              placeholder="Search products..."
              className="w-full flex-1 rounded-md border border-slate-300 bg-white px-4 py-2 text-sm text-black shadow-sm focus:border-gray-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 sm:max-w-xl"
            />

            <button
              className="w-full rounded-md bg-gray-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-700 sm:w-auto"
              onClick={handleSearch}
            >
              Search
            </button>
          </div>

          {keywords.length > 0 && (
            <div className="mx-auto mt-3 flex flex-wrap gap-2 justify-center">
              {keywords.map((k) => (
                <span key={k} className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">
                  {k}
                </span>
              ))}
            </div>
          )}

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
            Browse the full catalog of items fetched from the API. Tap a product card to see the description, category, and price.
          </p>
        </header>

        {loading ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <p className="text-lg font-medium text-slate-700">Loading products…</p>
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-rose-200 bg-rose-50 p-10 text-center text-rose-700 shadow-sm">
            <p className="text-lg font-medium">{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <p className="text-lg font-medium text-slate-700">No products found.</p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <article
                key={product._id}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <Link href={`/product/${product._id}`} className="block h-72 w-full overflow-hidden bg-slate-100">
                  <img
                    src={product.image || "https://via.placeholder.com/400x300?text=No+Image"}
                    alt={product.title}
                    className="h-full w-full object-cover object-center"
                  />
                </Link>
                <div className="space-y-4 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
                      {product.category || "Uncategorized"}
                    </p>
                    <p className="text-lg font-semibold text-slate-900">₹{product.price?.toFixed(2)}</p>
                  </div>
                  <div>
                    <Link href={`/product/${product._id}`} className="text-xl font-semibold text-slate-900 hover:text-indigo-600">
                      {product.title}
                    </Link>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{product.description}</p>
                  </div>
                  <div className="space-y-3">
                    <AddToCartButton product={product} />
                    <Link href={`/product/${product._id}`} className="inline-flex w-full items-center justify-center rounded-2xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-50">
                      View details
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
