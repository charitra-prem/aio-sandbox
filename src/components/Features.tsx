import { GitBranch, Sparkles, Globe } from 'lucide-react'

const features = [
  {
    icon: GitBranch,
    title: 'Auto-ingest from your codebase',
    body:
      'Aiodocs hooks into your GitHub or GitLab repository and watches every commit, pull request, and tag. Changes to source code, type signatures, or configuration files are detected instantly and queued for documentation review.',
  },
  {
    icon: Sparkles,
    title: 'AI-curated release notes',
    body:
      'Our pipeline reads your diffs, PR descriptions, and linked issues to produce concise, human-quality release notes on every merge. You get a structured changelog that your users will actually read — generated before the branch is even deployed.',
  },
  {
    icon: Globe,
    title: 'One-click publish to your docs site',
    body:
      'Connect Aiodocs to your existing Docusaurus, Mintlify, or custom static site in minutes. Approved documentation updates are committed back to your docs repository automatically, keeping production in sync with every release.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">
            Everything you need to keep docs fresh
          </h2>
          <p className="mt-4 text-gray-500 text-lg max-w-2xl mx-auto">
            Aiodocs is a fully autonomous pipeline — from code change to
            published page, no human intervention required.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="relative rounded-2xl border border-gray-100 bg-gray-50 p-8 hover:border-indigo-200 hover:bg-indigo-50/30 transition-colors group"
            >
              <div className="mb-5 inline-flex rounded-xl bg-indigo-100 p-3 group-hover:bg-indigo-200 transition-colors">
                <Icon className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
