export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm">
          <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative bg-[radial-gradient(circle_at_top_left,rgba(79,70,229,0.18),transparent_42%),linear-gradient(135deg,#0f172a_0%,#111827_48%,#1e293b_100%)] px-8 py-12 text-white sm:px-10 lg:px-12 lg:py-16">
              <p className="text-sm uppercase tracking-[0.35em] text-indigo-200">About us</p>
              <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight sm:text-5xl">
                A neighborhood marketplace built for everyday life.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                We help residents discover local products, support nearby sellers, and shop with the kind of convenience that makes community life easier. From home essentials to last-minute gifts, everything is designed to feel close, familiar, and reliable.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold">240+</p>
                  <p className="mt-1 text-sm text-slate-300">dummy products listed</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold">18 min</p>
                  <p className="mt-1 text-sm text-slate-300">average seller response</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold">99%</p>
                  <p className="mt-1 text-sm text-slate-300">community-led orders</p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 bg-slate-100 p-4 sm:p-6 lg:grid-cols-2 lg:gap-5">
              <img
                src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=900&q=80"
                alt="Community shopping scene"
                className="h-64 w-full rounded-3xl object-cover shadow-sm lg:h-full"
              />
              <div className="grid gap-4">
                <img
                  src="https://images.unsplash.com/photo-1506634572416-48cdfe530110?auto=format&fit=crop&w=900&q=80"
                  alt="Fresh local produce"
                  className="h-48 w-full rounded-3xl object-cover shadow-sm"
                />
                <img
                  src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80"
                  alt="Shopping bags and delivery items"
                  className="h-48 w-full rounded-3xl object-cover shadow-sm"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Our story</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
              Built around the way societies actually shop.
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              The idea started with a simple observation: people already trust their neighbors for recommendations, quick deliveries, and everyday essentials. This platform turns that trust into a smoother shopping experience, with cleaner discovery, faster checkout, and better visibility for local sellers.
            </p>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Dummy example: a resident can order groceries before dinner, a vendor can list a new product in minutes, and a society volunteer can help coordinate drop-offs at the gate. The result is less friction and more community value.
            </p>
          </div>

          <div className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">What we do</p>
            <div className="mt-5 space-y-4">
              <div className="rounded-3xl bg-slate-50 p-5">
                <h3 className="font-semibold text-slate-900">Local discovery</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Show nearby products with clear titles, prices, and images so shoppers can decide quickly.</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <h3 className="font-semibold text-slate-900">Fast coordination</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Help buyers and sellers coordinate delivery around society gates, towers, and flat numbers.</p>
              </div>
              <div className="rounded-3xl bg-slate-50 p-5">
                <h3 className="font-semibold text-slate-900">Trust and simplicity</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Keep the experience lightweight, mobile-friendly, and easy to understand for everyone in the community.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-4xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-indigo-600">Why people use it</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                A better experience than generic marketplaces.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-6 text-slate-600">
              This is dummy content for a polished demo page, but the structure mirrors a real community storefront: local listings, meaningful imagery, and a clear value proposition.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <article className="rounded-3xl bg-slate-50 p-6">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
                alt="People discussing in a modern cafe"
                className="h-48 w-full rounded-2xl object-cover"
              />
              <h3 className="mt-5 text-lg font-semibold text-slate-900">Neighbourhood trust</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">People buy from sellers they already know through the society, which makes discovery feel familiar and personal.</p>
            </article>

            <article className="rounded-3xl bg-slate-50 p-6">
              <img
                src="https://images.unsplash.com/photo-1556741533-6e6a62bd8b49?auto=format&fit=crop&w=900&q=80"
                alt="Delivery packages ready for dispatch"
                className="h-48 w-full rounded-2xl object-cover"
              />
              <h3 className="mt-5 text-lg font-semibold text-slate-900">Simple fulfillment</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Orders are easy to coordinate with flat numbers, contact details, and quick confirmation from sellers.</p>
            </article>

            <article className="rounded-3xl bg-slate-50 p-6">
              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80"
                alt="Team working on a laptop"
                className="h-48 w-full rounded-2xl object-cover"
              />
              <h3 className="mt-5 text-lg font-semibold text-slate-900">Built for growth</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">The marketplace can expand to more towers, more sellers, and more categories without changing the core experience.</p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
