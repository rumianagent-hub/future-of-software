'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  { href: '/', label: 'Home' },
  { href: '/paradigm-shifts', label: 'Paradigm Shifts' },
  { href: '/business', label: 'Business & Economics' },
  { href: '/risks', label: 'Risks' },
  { href: '/startups', label: 'Startup Opportunities' },
  { href: '/sources', label: 'Sources' },
]

export default function Nav() {
  const pathname = usePathname()

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-slate-900 font-semibold text-lg tracking-tight">
              Future of Software
            </span>
            <span className="hidden sm:inline-block text-xs text-slate-400 font-normal">
              2026–2041
            </span>
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  pathname === link.href
                    ? 'bg-slate-100 text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          {/* Mobile nav */}
          <div className="md:hidden flex items-center">
            <select
              className="text-sm border border-slate-200 rounded-md px-2 py-1 text-slate-700 bg-white"
              value={pathname}
              onChange={(e) => { window.location.href = e.target.value }}
            >
              {links.map((link) => (
                <option key={link.href} value={link.href}>
                  {link.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  )
}
