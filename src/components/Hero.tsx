export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99,102,241,0.18) 0%, transparent 70%), #fff',
      }}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200 mb-6">
          Now in public beta
        </span>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 leading-tight">
          Documentation that{' '}
          <span className="text-indigo-600">updates itself.</span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
          Aiodocs connects to your codebase, listens to every merge, and
          publishes accurate, up-to-date docs automatically — so your team
          never ships stale documentation again.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#"
            className="w-full sm:w-auto rounded-xl bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-colors"
          >
            Get started — it's free
          </a>
          <a
            href="#docs"
            className="w-full sm:w-auto rounded-xl border border-gray-300 px-8 py-3.5 text-base font-semibold text-gray-700 hover:border-indigo-400 hover:text-indigo-600 transition-colors"
          >
            See the docs
          </a>
        </div>

        <p className="mt-5 text-xs text-gray-400">
          No credit card required. Set up in under 5 minutes.
        </p>
      </div>
    </section>
  )
}
