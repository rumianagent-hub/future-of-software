import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Risks & Governance | Future of Software',
  description: 'Security, regulatory, and structural risks in AI-native software.',
}

function SeverityBadge({ severity }: { severity: string }) {
  const colors: Record<string, string> = {
    CRITICAL: 'bg-red-600 text-white',
    HIGH: 'bg-orange-500 text-white',
    MEDIUM: 'bg-amber-400 text-amber-900',
  }
  return (
    <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${colors[severity] || 'bg-slate-200 text-slate-700'}`}>
      {severity}
    </span>
  )
}

const underappreciatedRisks = [
  {
    rank: 1,
    title: 'Agent Identity Vacuum as Critical Infrastructure Attack Surface',
    desc: 'The M2M economy—agent-native payments, agent-to-agent comms, agent wallets—is being built right now on top of human-identity primitives never designed for machine principals. By the time an IETF standard for agent identity exists (~2028–2029), billions of agent-to-agent transactions will already be running under inadequate authentication. No one in the practitioner or VC community is talking about this.',
  },
  {
    rank: 2,
    title: 'The Senior Engineer Hollow Point (2033–2040)',
    desc: 'Everyone\'s discussing the junior dev pipeline crisis as a near-term labor problem. Nobody is connecting it to its second-order consequence: the 2024–2028 junior cohort never grinds through hard problems, never develops problem-solving intuition, yet will be "senior engineers" in 8–12 years—exactly when agentic systems are most complex and consequential. The catastrophic mismatch between system complexity and engineer depth in 2033–2040 is structurally baked in.',
  },
  {
    rank: 3,
    title: 'Model Deprecation as Cascading Compliance Failure',
    desc: "Anthropic's Opus 3 deprecation (Feb 2026) is treated as a business inconvenience. Its regulatory consequence is undiscussed: every AI system passing regulatory certification under EU AI Act or sector-specific frameworks is certified against a specific model. When that model is deprecated (every 12–18 months), the compliance certification may be invalid. There is no re-certification process. This makes regulated-sector AI deployment legally untenable until infrastructure catches up.",
  },
]

const securityRisks = [
  {
    title: 'Prompt Injection & Agent Hijacking',
    severity: 'CRITICAL',
    desc: 'Prompt injection is the SQL injection of the agentic era—and has no reliable mitigation. When an agent reads external content containing adversarial instructions, it may execute them with full tool access. Unlike SQL injection, there is no parameterized query equivalent. Most deployed agents have little to no injection hardening.',
    outlook: 'First major public breach likely within 18–30 months.',
  },
  {
    title: 'AI-Generated Code Supply Chain',
    severity: 'CRITICAL',
    desc: 'AI models trained on public code reproduce vulnerable patterns at scale globally. Dependency hallucination—generating import statements for non-existent packages—enables adversaries to register those package names with malicious payloads. One training-data vulnerability becomes thousands of deployed instances simultaneously.',
    outlook: 'Attack surface grows proportionally with AI coding adoption.',
  },
  {
    title: 'Agent Identity & Authentication',
    severity: 'CRITICAL',
    desc: "The internet's security model assumes authenticated entities are humans or deterministic services. Autonomous agents break this. There is no reliable mechanism to verify an agent is legitimate, no standard for credential delegation chains in multi-agent workflows, and no session management designed for 72-hour running agent processes.",
    outlook: 'Standards race in 2026–2029; critical until settled.',
  },
  {
    title: 'Data Exfiltration via Autonomous Agents',
    severity: 'HIGH',
    desc: 'Agents with broad tool access represent a new insider threat class: they operate at machine speed, appear as normal workflow activity, and can be triggered by a single compromised prompt. A compromised agent could exfiltrate terabytes before anomaly detection triggers.',
    outlook: 'Detection tools lagging; growing with agent adoption.',
  },
]

const archChecklist = [
  'Implement sandboxed tool execution with explicit capability scoping',
  'Build comprehensive audit trails for all agent actions (immutable log)',
  'Enforce human-in-the-loop checkpoints for irreversible actions',
  'Design for prompt injection: treat all external content as untrusted',
  'Implement agent identity primitives (separate from user identity)',
  'Add output validation layers before agent actions execute',
  'Design graceful degradation when agent confidence is low',
  'Implement rate limiting and anomaly detection for agent API calls',
  'Create rollback mechanisms for agent-initiated state changes',
  'Document the "blast radius" of each agent capability explicitly',
]

const enterpriseBlockers = [
  {
    title: 'Security & Compliance Uncertainty',
    desc: 'No established frameworks for agent security audits. Prompt injection has no reliable defense. Regulated industries (finance, healthcare, legal) cannot deploy without compliance certainty.',
  },
  {
    title: 'Liability Ambiguity',
    desc: 'When an agent causes harm (financial loss, privacy violation, safety failure), who is liable? The AI vendor? The deploying enterprise? The employee who configured it? No legal framework answers this.',
  },
  {
    title: 'Integration Complexity',
    desc: 'Agents require access to enterprise systems (CRM, ERP, email). Legacy system integration is costly and time-consuming. Most enterprise software was not designed for programmatic agent access.',
  },
  {
    title: 'Model Deprecation & Certification Cycles',
    desc: 'AI model providers deprecate models every 12–18 months. Enterprise deployment requires stability. Every model upgrade potentially invalidates tested workflows and compliance certifications.',
  },
  {
    title: 'Skill Gap & Change Management',
    desc: 'Most enterprise IT teams lack the skills to evaluate, deploy, and maintain AI agent systems. AI fluency is concentrated in a small percentage of the workforce. Change management for human-agent collaboration is immature.',
  },
]

export default function RisksPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-slate-300"></div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Risk Analysis</span>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Risks & Governance</h1>
        <p className="text-xl text-slate-500 max-w-3xl leading-relaxed">
          The most dangerous risks in AI-native software are the ones nobody is talking about.
          Security, structural, and regulatory threats mapped across the 5–15 year horizon.
        </p>
      </div>

      {/* Most Underappreciated Risks */}
      <section className="mb-16">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-1 h-8 bg-red-500 rounded-full"></div>
          <h2 className="text-2xl font-bold text-slate-900">3 Most Underappreciated Risks</h2>
        </div>
        <p className="text-slate-500 mb-6 text-sm">These risks are structurally significant but nearly absent from mainstream discourse.</p>
        <div className="space-y-5">
          {underappreciatedRisks.map((r) => (
            <div key={r.rank} className="bg-red-50 border border-red-200 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-red-600 text-white text-sm font-bold flex-shrink-0">
                  {r.rank}
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-2">{r.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{r.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Security Risks */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Security Risks</h2>
        <div className="space-y-5">
          {securityRisks.map((r) => (
            <div key={r.title} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="font-semibold text-slate-900">{r.title}</h3>
                <SeverityBadge severity={r.severity} />
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-3">{r.desc}</p>
              <p className="text-xs text-slate-400 italic">Outlook: {r.outlook}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Checklist */}
      <section className="mb-16 bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Architecture Requirements Checklist</h2>
        <p className="text-slate-500 text-sm mb-6">What MUST change in software architecture for AI-native systems to be safe and reliable:</p>
        <div className="space-y-2">
          {archChecklist.map((item) => (
            <div key={item} className="flex items-start gap-3 bg-white rounded-lg p-3 border border-slate-200">
              <span className="text-slate-400 flex-shrink-0 text-lg leading-none mt-0.5">☐</span>
              <span className="text-sm text-slate-700">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Regulatory Landscape */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Regulatory Landscape</h2>
        <div className="space-y-4">
          {[
            {
              jurisdiction: 'EU — AI Act',
              timeline: 'High-risk enforcement: August 2026',
              color: 'border-l-blue-500',
              desc: 'High-risk AI systems require technical documentation, human oversight, accuracy reporting, and CE marking. Software developers building agentic systems for healthcare, education, employment, or critical infrastructure must comply.',
            },
            {
              jurisdiction: 'US — Sector-Specific',
              timeline: 'Ongoing; comprehensive by 2029',
              color: 'border-l-slate-400',
              desc: 'SEC, FDA, OCC, and CISA are applying existing authority to AI systems. Financial AI (SEC), medical AI (FDA), and cybersecurity AI (CISA) will face sector-specific rules before federal comprehensive legislation.',
            },
            {
              jurisdiction: 'Global — Agent Identity Standards',
              timeline: 'Draft standards expected 2027–2028',
              color: 'border-l-amber-400',
              desc: 'IETF, W3C DID community, and hyperscalers will be forced to develop agent identity standards following early M2M economy failures. Whoever wins this standards race controls significant future market infrastructure.',
            },
          ].map((r) => (
            <div key={r.jurisdiction} className={`bg-white rounded-xl border border-slate-200 border-l-4 ${r.color} p-6 shadow-sm`}>
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="font-semibold text-slate-900">{r.jurisdiction}</h3>
                <span className="text-xs text-slate-400 flex-shrink-0 bg-slate-100 px-2 py-0.5 rounded">{r.timeline}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Enterprise Adoption Blockers */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Enterprise Adoption Blockers</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {enterpriseBlockers.map((b) => (
            <div key={b.title} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-2">{b.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link href="/startups" className="inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors">
          Startup Opportunities →
        </Link>
        <Link href="/sources" className="inline-flex items-center gap-2 border border-slate-200 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
          Source Library →
        </Link>
      </div>
    </div>
  )
}
