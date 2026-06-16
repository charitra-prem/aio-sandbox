const customers = ['Vercel', 'Stripe', 'Linear', 'Notion', 'Supabase']

export default function TrustStrip() {
  return (
    <section className="border-y border-gray-100 bg-gray-50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-400 mb-8">
          Trusted by engineering teams at
        </p>
        <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-4">
          {customers.map((name) => (
            <span
              key={name}
              className="text-xl font-bold text-gray-300 hover:text-gray-400 transition-colors select-none tracking-tight"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
