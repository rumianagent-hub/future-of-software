import Link from 'next/link'
import PredictionCard from '@/components/PredictionCard'

const top5Predictions = [
  {
    rank: 1,
    title: 'AI Coding Assistants Become Mandatory Professional Tools',
    timeframe: 'Universal by 2028',
    probability: 95,
    argument:
      'AI coding tools have already crossed the adoption threshold where not using them is a career liability. A developer was rejected from a job in 2025 for not using AI first. JetBrains abandoned its Fleet IDE to build AI agents. The toolchain has shifted irreversibly—AI-assisted development is the new baseline, not the advantage.',
    implication:
      'If you\'re building developer tools, AI-native is table stakes. If you\'re an engineer, AI fluency is as mandatory as Git proficiency was in 2015.',
  },
  {
    rank: 2,
    title: 'Specification and Architecture Skills Command 3–5x Premium Over Coding Skills',
    timeframe: 'Visible by 2028, structural by 2030',
    probability: 90,
    argument:
      'The value hierarchy is inverting. Code-writing is commoditizing; system design, requirements elicitation, and ambiguity resolution are becoming the scarce inputs. Experienced developers (10+ YOE) already report that AI amplifies their architectural work while being unreliable at holistic design.',
    implication:
      'Invest in systems thinking, domain expertise, and stakeholder communication. Pure coding proficiency has a 3-year shelf life as a differentiator.',
  },
  {
    rank: 3,
    title: 'Per-Seat SaaS Pricing Erodes in Favor of Usage-Based and Outcome-Based Models',
    timeframe: 'Major shift by 2029',
    probability: 88,
    argument:
      'When agents are the operators—not humans—per-seat pricing makes no sense. Microsoft is already transitioning from per-seat licensing to continuous agentic workflows. Usage-based pricing better captures value in an agent-operated world.',
    implication:
      'SaaS founders should design billing around outcomes and usage from day one. Legacy per-seat models will face margin compression as competitors offer agent-friendly pricing.',
  },
  {
    rank: 4,
    title: 'Solo/Micro-Founder Companies Become a Major Market Category',
    timeframe: 'Normalized by 2028',
    probability: 85,
    argument:
      'AI has compressed the minimum viable team to one person. Solo founders are already reaching $1M–$3.5M ARR with zero employees (Base44: $3.5M ARR, acquired for $80M). AI handles coding, marketing copy, customer support, and operational tasks.',
    implication:
      'VCs must rethink funding models—smaller checks, faster cycles, portfolio approach. Aspiring founders should start building now; the barrier has never been lower.',
  },
  {
    rank: 5,
    title: 'Agent-to-Agent (M2M) Infrastructure Becomes a Distinct Market Category',
    timeframe: 'Market formation by 2028, $10B+ by 2032',
    probability: 80,
    argument:
      'As agents become software operators, they need infrastructure designed for machine-to-machine interaction: agent wallets, programmatic billing, agent-native APIs, and inter-agent communication protocols. This is the "AWS for agents" opportunity—foundational infrastructure that everything else builds on.',
    implication:
      'The biggest infrastructure opportunity of the decade. Build agent payment rails, agent identity systems, and agent memory management. These are the picks and shovels.',
  },
]

const themes = [
  {
    id: 'build',
    title: 'Build',
    icon: '🔧',
    description: 'How software is built is being radically disrupted. Agents take Jira tickets and push PRs. The IDE paradigm is dissolving. Specification—not syntax—is the new bottleneck.',
    href: '/paradigm-shifts',
    color: 'bg-blue-50 border-blue-200',
    badge: 'Near-certain',
    badgeColor: 'bg-blue-100 text-blue-700',
  },
  {
    id: 'ux',
    title: 'UX & Interaction',
    icon: '💬',
    description: 'Natural language is the new UI. Interfaces are disappearing. Software runs in the background and surfaces only when human judgment is required.',
    href: '/paradigm-shifts',
    color: 'bg-pink-50 border-pink-200',
    badge: 'Accelerating',
    badgeColor: 'bg-pink-100 text-pink-700',
  },
  {
    id: 'platform',
    title: 'Platform & Extensibility',
    icon: '🔌',
    description: 'Anthropic\'s MCP is attempting to be the HTTP for agents. Composable multi-agent workflows are emerging. The M2M API economy is forming.',
    href: '/paradigm-shifts',
    color: 'bg-teal-50 border-teal-200',
    badge: 'Emerging',
    badgeColor: 'bg-teal-100 text-teal-700',
  },
  {
    id: 'economics',
    title: 'Business & Economics',
    icon: '💰',
    description: 'Per-seat SaaS dies. Usage-based billing rises. Solo founders reach $3.5M ARR with zero employees. The software TAM is restructuring around outcomes.',
    href: '/business',
    color: 'bg-amber-50 border-amber-200',
    badge: 'Accelerating',
    badgeColor: 'bg-amber-100 text-amber-700',
  },
  {
    id: 'governance',
    title: 'Governance',
    icon: '⚖️',
    description: 'The EU AI Act hits high-risk enforcement in August 2026. Agent identity standards don\'t exist yet. Prompt injection is the SQL injection of the agentic era.',
    href: '/risks',
    color: 'bg-red-50 border-red-200',
    badge: 'Critical',
    badgeColor: 'bg-red-100 text-red-700',
  },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1 rounded-full mb-6">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            Generated March 2, 2026
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 tracking-tight leading-tight mb-6">
            The Future of Software
          </h1>
          <p className="text-xl text-slate-500 font-light mb-2">
            A Deep Research Report: 2026–2041
          </p>
          <p className="text-slate-400 text-sm mb-10">
            Synthesized from 45+ Reddit threads · 20+ X/Twitter posts · 30+ academic papers
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/paradigm-shifts"
              className="inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
            >
              Explore Paradigm Shifts →
            </Link>
            <Link
              href="/startups"
              className="inline-flex items-center gap-2 bg-white text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium border border-slate-200 hover:bg-slate-50 transition-colors"
            >
              Startup Opportunities
            </Link>
            <Link
              href="/risks"
              className="inline-flex items-center gap-2 bg-white text-red-600 px-5 py-2.5 rounded-lg text-sm font-medium border border-red-200 hover:bg-red-50 transition-colors"
            >
              Risk Analysis
            </Link>
          </div>
        </div>
      </section>

      {/* Executive Summary */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-px bg-slate-300"></div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Executive Summary</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-8">The Core Shift</h2>
        <div className="prose-custom space-y-4 text-slate-600 leading-relaxed">
          <p>
            The software industry is in the early stages of its most significant transformation since the rise of cloud computing.
            AI agents—autonomous software that can read tasks, write code, and complete work without human keystrokes—are moving
            from demos into production. This changes everything about how software is built, sold, and operated.
          </p>
          <p>
            <strong>Writing code is becoming cheap and fast. Understanding <em>what to build</em> is becoming the scarce, valuable skill.</strong>{' '}
            The best engineers are becoming editors and architects, not typists. Companies that once needed 50 engineers will need
            5—but those 5 will be better paid and more critical than ever.
          </p>
          <p>
            <strong>Pricing models break.</strong> Per-seat SaaS subscriptions don't work when AI agents—not humans—operate the software.
            Usage-based and outcome-based pricing will replace seat-based models within 5 years.{' '}
            <strong>Solo founders scale.</strong> Individual entrepreneurs are already building multi-million-dollar software businesses
            with zero employees. <strong>New infrastructure is needed.</strong> Agents need their own identity systems, payment rails,
            and communication protocols. This "agent infrastructure" market could reach $10B+ by 2032.
          </p>
          <p>
            <strong>Three things to watch:</strong> Security is the ticking clock—no reliable defense exists against prompt injection,
            the primary attack vector for AI agents. A major breach is likely within 18–30 months. The talent pipeline is breaking—junior
            developers are being bypassed by AI, but today's juniors become tomorrow's senior engineers. By 2033, the industry may face
            a critical shortage of deeply experienced engineers. Big Tech wins most battles—Microsoft, Google, AWS, and Salesforce have
            the data, distribution, and resources to integrate AI into their existing products. AI-native startups have a 3–5 year window.
          </p>
          <p>
            This is not a bubble or a fad. AI is restructuring the economics of software—fewer people, more output, different skills,
            new business models. <strong>The window for strategic positioning is 2026–2029.</strong> After that, the landscape hardens.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
          {[
            { label: 'Sources Analyzed', value: '95+', sub: 'Reddit, Twitter, Academic' },
            { label: 'Predictions', value: '10', sub: 'Ranked by probability' },
            { label: 'Forecast Horizon', value: '15 yr', sub: '2026 – 2041' },
          ].map((stat) => (
            <div key={stat.label} className="bg-slate-50 rounded-xl p-5 text-center border border-slate-100">
              <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
              <div className="text-sm font-medium text-slate-700 mt-1">{stat.label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{stat.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Top 5 Predictions */}
      <section className="bg-slate-50 border-y border-slate-100 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-slate-300"></div>
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Top 5 Predictions</span>
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Ranked by Probability</h2>
          <p className="text-slate-500 mb-10 max-w-2xl">
            These are the most likely structural shifts in how software is built, sold, and operated. Probabilities reflect
            convergence across 95+ sources.
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {top5Predictions.map((p) => (
              <PredictionCard key={p.rank} {...p} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/startups"
              className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 border border-slate-200 bg-white px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors"
            >
              See all 10 predictions + contrarian takes →
            </Link>
          </div>
        </div>
      </section>

      {/* Key Themes */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-slate-300"></div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Five Key Themes</span>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-3">The Axes of Change</h2>
        <p className="text-slate-500 mb-10 max-w-2xl">
          The transformation of software unfolds across five distinct axes. Each has its own timeline, signal strength, and strategic implications.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {themes.map((theme) => (
            <Link
              key={theme.id}
              href={theme.href}
              className={`rounded-xl border p-6 hover:shadow-md transition-all group ${theme.color}`}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{theme.icon}</span>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${theme.badgeColor}`}>
                  {theme.badge}
                </span>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2 group-hover:underline">{theme.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{theme.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Thesis pull quote */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-2xl sm:text-3xl font-light leading-relaxed text-slate-200 mb-6">
            &ldquo;Software is being unbundled from human labor at the execution layer, while becoming radically more dependent on human judgment at the specification layer.&rdquo;
          </p>
          <p className="text-slate-400 text-sm">— Strategic Synthesis, March 2026</p>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <Link
              href="/paradigm-shifts"
              className="bg-white text-slate-900 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-100 transition-colors"
            >
              Read the Full Analysis
            </Link>
            <Link
              href="/sources"
              className="border border-slate-600 text-slate-300 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
            >
              Browse All Sources
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
