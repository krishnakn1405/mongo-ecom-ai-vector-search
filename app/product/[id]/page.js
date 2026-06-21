import connectDB from "@/lib/db";
import Product from "@/models/Product";
import AddToCartButton from "@/app/components/AddToCartButton";
import Link from "next/link";

export default async function ProductPage({ params }) {
  const resolvedParams = await params;
  const { id } = resolvedParams || {};
  await connectDB();

  const product = await Product.findById(id).lean();
  if (!product) {
    return (
      <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <section className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Product unavailable</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
              We could not find this product.
            </h1>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              The link may be stale, or this product may have been removed from the catalog.
            </p>
            <Link
              href="/"
              className="mt-6 inline-flex items-center justify-center rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Back to marketplace
            </Link>
          </section>
        </div>
      </main>
    );
  }

  const serializableProduct = JSON.parse(JSON.stringify(product));

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start">
            <div className="h-90 w-full overflow-hidden rounded-3xl bg-slate-100 lg:w-1/2">
              <img
                src={serializableProduct.image || "https://via.placeholder.com/600x450?text=No+image"}
                alt={serializableProduct.title}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="lg:w-1/2">
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">{serializableProduct.category || "Product"}</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                {serializableProduct.title}
              </h1>
              <p className="mt-4 text-lg font-semibold text-slate-900">₹{serializableProduct.price?.toFixed(2)}</p>
              <p className="mt-6 text-sm leading-7 text-slate-600">{serializableProduct.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <AddToCartButton product={serializableProduct} />
                <Link href="/cart" className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-100">
                  Go to cart
                </Link>
              </div>
            </div>
          </div>
          <Link href="/" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">
            ← Back to marketplace
          </Link>
        </section>
      </div>
    </main>
  );
}
