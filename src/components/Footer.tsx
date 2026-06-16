const columns = [
  {
    title: 'Product',
    links: ['Features', 'Changelog', 'Roadmap', 'Status'],
  },
  {
    title: 'Developers',
    links: ['Documentation', 'API Reference', 'GitHub', 'CLI'],
  },
  {
    title: 'Company',
    links: ['About', 'Blog', 'Careers', 'Press kit'],
  },
  {
    title: 'Legal',
    links: ['Privacy Policy', 'Terms of Service', 'Security', 'Cookies'],
  },
]

export default function Footer() {
  return (
    <footer id="docs" className="bg-gray-900 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm hover:text-white transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-lg font-bold text-white">Aiodocs</span>
          <p className="text-xs text-gray-600 text-center">
            &copy; {new Date().getFullYear()} Aiodocs, Inc. All rights reserved.
            Built with an autonomous AI pipeline.
          </p>
        </div>
      </div>
    </footer>
  )
}
