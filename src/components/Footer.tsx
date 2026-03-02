export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold text-slate-900 mb-2">Future of Software</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              A deep research report on how software will be built, deployed, extended,
              monetized, and interacted with in an AI-native world.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 mb-2">Report Sections</h3>
            <ul className="space-y-1">
              {[
                ['/', 'Executive Summary'],
                ['/paradigm-shifts', 'Paradigm Shifts'],
                ['/business', 'Business & Economics'],
                ['/risks', 'Risks & Governance'],
                ['/startups', 'Startup Opportunities'],
                ['/sources', 'Source Library'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} className="text-sm text-slate-500 hover:text-slate-900 transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 mb-2">Methodology</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Synthesized from 45+ Reddit threads, 20+ X/Twitter posts, and 30+ academic
              and industry publications. Research conducted by AI agents using Claude
              Haiku, Sonnet, and Opus. Generated March 2, 2026.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">
            © 2026 Future of Software Research. MIT License.
          </p>
          <p className="text-xs text-slate-400">
            Generated: March 2, 2026 · Horizon: 2026–2041
          </p>
        </div>
      </div>
    </footer>
  )
}
