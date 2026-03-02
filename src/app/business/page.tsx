import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Business & Economics | Future of Software',
  description: 'How software monetization, pricing, and business models evolve in the AI-native era.',
}

export default function BusinessPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-slate-300"></div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Business & Economics</span>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">How Software Gets Monetized</h1>
        <p className="text-xl text-slate-500 max-w-3xl leading-relaxed">
          The SaaS era is ending. Per-seat pricing dies when agents—not humans—are the operators.
          What replaces it, and who wins in the restructured market.
        </p>
      </div>

      {/* SaaS vs AIaaS */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">SaaS vs. Agent-as-a-Service</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="text-xs font-semibold text-red-500 uppercase tracking-wide mb-3">SaaS (Declining)</div>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2"><span className="text-red-400 flex-shrink-0">✕</span> Per-seat monthly subscription</li>
              <li className="flex gap-2"><span className="text-red-400 flex-shrink-0">✕</span> Human as primary user</li>
              <li className="flex gap-2"><span className="text-red-400 flex-shrink-0">✕</span> Feature-based moat</li>
              <li className="flex gap-2"><span className="text-red-400 flex-shrink-0">✕</span> UI/UX as differentiator</li>
              <li className="flex gap-2"><span className="text-red-400 flex-shrink-0">✕</span> Annual contract lock-in</li>
              <li className="flex gap-2"><span className="text-red-400 flex-shrink-0">✕</span> Expansion via seat count</li>
            </ul>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
            <div className="text-xs font-semibold text-emerald-600 uppercase tracking-wide mb-3">Agent-as-a-Service (Rising)</div>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2"><span className="text-emerald-500 flex-shrink-0">✓</span> Usage-based / outcome-based pricing</li>
              <li className="flex gap-2"><span className="text-emerald-500 flex-shrink-0">✓</span> Agent as primary operator</li>
              <li className="flex gap-2"><span className="text-emerald-500 flex-shrink-0">✓</span> Data + network effect moat</li>
              <li className="flex gap-2"><span className="text-emerald-500 flex-shrink-0">✓</span> Intent declaration as interface</li>
              <li className="flex gap-2"><span className="text-emerald-500 flex-shrink-0">✓</span> Continuous agentic workflow</li>
              <li className="flex gap-2"><span className="text-emerald-500 flex-shrink-0">✓</span> Expansion via task volume</li>
            </ul>
          </div>
        </div>
        <blockquote className="mt-6 border-l-4 border-slate-200 pl-5 py-2">
          <p className="text-slate-600 italic text-sm leading-relaxed">
            &ldquo;The market for software will collapse but the market for agentic systems will explode. It&apos;ll be much larger than the current market.&rdquo;
          </p>
          <cite className="text-xs text-slate-400 mt-1 block">— Naveen Benny (@navbenny) on X</cite>
        </blockquote>
      </section>

      {/* Solo Founder Era */}
      <section className="mb-16 bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">The Solo Founder Era</h2>
        <p className="text-slate-600 mb-6 leading-relaxed">
          AI has compressed the minimum viable team to one person. Solo founders are reaching $1M–$3.5M ARR with
          zero employees. AI handles coding, marketing, customer support, and operations. This is not a novelty—it is
          a structural shift in how software businesses form.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { stat: '$3.5M', label: 'ARR, zero employees', note: 'Base44 — acquired by Wix for $80M' },
            { stat: '$2.3k', label: 'MRR in 10 min', note: 'Idea validated → revenue via Claude' },
            { stat: '$1.2B', label: 'Exit in 3 years', note: 'From founding to unicorn exit' },
          ].map((s) => (
            <div key={s.stat} className="bg-white rounded-xl p-5 border border-slate-200 text-center">
              <div className="text-3xl font-bold text-slate-900">{s.stat}</div>
              <div className="text-sm font-medium text-slate-700 mt-1">{s.label}</div>
              <div className="text-xs text-slate-400 mt-1">{s.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Moat Analysis */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">AI-Native Moats</h2>
        <p className="text-slate-500 mb-6 text-sm">Traditional SaaS moats (switching costs, integrations, features) are weakening. New moats form around:</p>
        <div className="space-y-4">
          {[
            {
              title: 'Proprietary Data',
              strength: 'Strong',
              color: 'bg-emerald-100 text-emerald-700',
              desc: 'Organizations that accumulate unique domain data to train better models or ground agent actions hold a durable advantage. Data moats compound over time in ways feature moats do not.',
            },
            {
              title: 'Persistent Agent Memory',
              strength: 'Strong',
              color: 'bg-emerald-100 text-emerald-700',
              desc: 'Agent systems that accumulate contextual memory about users, workflows, and preferences create switching costs analogous to CRM data gravity. The longer an agent runs, the harder it is to replace.',
            },
            {
              title: 'Trust & Reliability Reputation',
              strength: 'Moderate',
              color: 'bg-blue-100 text-blue-700',
              desc: 'Enterprises deploying agents in regulated or high-stakes contexts will pay a premium for vendors with proven reliability records. Trust is a slow-accumulating moat that incumbents are best positioned to leverage.',
            },
            {
              title: 'Network Effects in Agent Ecosystems',
              strength: 'Moderate',
              color: 'bg-blue-100 text-blue-700',
              desc: 'Platforms where agents interact with each other (agent marketplaces, M2M APIs) can develop network effects. More agents → more data → better agents. Anthropic MCP is an early attempt to seed this.',
            },
            {
              title: 'Workflow UI Moats',
              strength: 'Weakening',
              color: 'bg-red-100 text-red-700',
              desc: 'Custom UIs that represent decades of investment and user muscle memory are dissolving when natural language interfaces can replicate the workflow. A $25K/seat product\'s moat vanishes when users switch to chat.',
            },
          ].map((m) => (
            <div key={m.title} className="bg-white rounded-xl border border-slate-200 p-5 flex items-start gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-slate-900">{m.title}</h3>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${m.color}`}>{m.strength}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What Disappears */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">What Disappears (2031–2036)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { item: 'Per-seat SaaS pricing as default', when: 'By 2030' },
            { item: 'CRUD apps as a business moat', when: 'By 2028' },
            { item: 'Mid-level execution engineers as a large category', when: 'By 2032' },
            { item: 'Manual QA and regression testing', when: 'By 2029' },
            { item: 'Form-based UIs for routine workflows', when: 'By 2031' },
            { item: 'Junior developer hiring at scale', when: 'By 2027' },
            { item: 'IT consulting billing by the hour for coding', when: 'By 2030' },
            { item: 'Vertical SaaS with workflow-only moats', when: 'By 2032' },
          ].map((d) => (
            <div key={d.item} className="flex items-center justify-between bg-slate-50 rounded-lg p-4 border border-slate-200">
              <span className="text-sm text-slate-700">{d.item}</span>
              <span className="text-xs text-slate-400 flex-shrink-0 ml-4">{d.when}</span>
            </div>
          ))}
        </div>
      </section>

      {/* What Becomes Standard */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">What Becomes Standard (table stakes by 2031)</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'AI-assisted code generation in every IDE',
            'Usage-based billing APIs for all SaaS products',
            'Agent observability and audit trails',
            'MCP-style extensibility in all enterprise software',
            'Agent identity and capability scoping primitives',
            'Spec-first engineering workflows',
            'Human-in-the-loop checkpoints for regulated decisions',
            'Solo/micro-team companies reaching $1M+ ARR',
          ].map((s) => (
            <div key={s} className="flex items-center gap-3 bg-emerald-50 rounded-lg p-4 border border-emerald-100">
              <span className="text-emerald-500 flex-shrink-0">✓</span>
              <span className="text-sm text-slate-700">{s}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link href="/risks" className="inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors">
          Risks & Governance →
        </Link>
        <Link href="/startups" className="inline-flex items-center gap-2 border border-slate-200 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
          Startup Opportunities →
        </Link>
      </div>
    </div>
  )
}
