import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Startup Opportunities | Future of Software',
  description: 'Specific startup opportunities, predictions, and contrarian bets for the AI-native software era.',
}

const startupOpps = [
  {
    title: 'Agent Identity & Trust Infrastructure',
    icon: '🔐',
    problem: 'No standard exists for verifying, authorizing, and auditing autonomous agent actions. The M2M economy is being built on human-identity primitives that break catastrophically at machine scale.',
    whyNow: 'Agent-native commercial products are shipping in Q1 2026 without identity infrastructure. The gap widens every month. A security incident will create urgent demand.',
    customer: 'Enterprise IT security teams, compliance officers, AI-native SaaS companies, hyperscalers seeking extensibility standards.',
    marketSize: '$5–15B by 2032 (subset of the $20B+ identity & access management market)',
    keyRisk: 'Hyperscalers (AWS, Azure, Google) build this in-house and bundle it with agent orchestration, making standalone vendors unviable.',
  },
  {
    title: 'Agent Compliance & Audit Platform',
    icon: '📋',
    problem: 'Enterprises deploying AI agents in regulated sectors need structured audit trails, compliance documentation, human-in-the-loop verification, and continuous certification—none of which exists as turnkey infrastructure.',
    whyNow: 'EU AI Act high-risk enforcement begins August 2026. Enterprises are scrambling to comply. Model deprecation cycles create continuous re-certification needs.',
    customer: 'CISOs and compliance officers at financial services, healthcare, legal, and government organizations deploying AI agents.',
    marketSize: '$3–8B by 2030 (adjacent to the $50B+ GRC market)',
    keyRisk: 'Regulatory frameworks remain ambiguous, delaying enterprise willingness to buy compliance tooling for a still-undefined standard.',
  },
  {
    title: 'AI-Native Operations Platform for SMBs',
    icon: '🏪',
    problem: 'Small and medium businesses lack engineering talent to deploy AI agents for business operations. They need an agent-operated business OS that replaces traditional ERP/CRM at sub-enterprise scale.',
    whyNow: 'Solo/micro-founder success stories prove AI can run business operations with minimal human input. SMBs want this without hiring engineers. Agent reliability and SMB adoption willingness are crossing in 2026–2027.',
    customer: 'SMBs with 5–200 employees, currently using spreadsheets or basic SaaS tools, in e-commerce, professional services, and local businesses.',
    marketSize: '$20–50B by 2033 (subset of $100B+ SMB SaaS market)',
    keyRisk: 'Reliability expectations mismatch—SMBs have zero tolerance for agent errors in invoicing or customer communication. One hallucinated invoice could destroy trust in the category.',
  },
]

const contrarian = [
  {
    title: 'AI Will NOT Replace Most Software Engineers—But Will Replace Most Software Engineering Jobs',
    body: 'The consensus oscillates between "AI replaces all coders" and "AI is just a tool, nothing changes." Both are wrong. The correct framing: the number of software engineers employed will decline 30–50%, but the remaining engineers will be more productive, better paid, and more essential than ever. Ten engineers with agents will do the work of fifty. The other forty don\'t become engineers elsewhere—they exit the profession. This is not replacement of engineering; it\'s a massive increase in leverage that reduces headcount while increasing output.',
  },
  {
    title: 'Open-Source AI Models Will NOT Prevent Foundation Model Oligopoly',
    body: 'Optimists believe open-source models (Llama, Mistral) will prevent concentration. This is wrong. Open-source models are always 6–18 months behind frontier models, and frontier capability matters enormously for agentic reliability. By 2030, only 3–5 organizations on earth will be able to train frontier foundation models. The analogy is Linux: it democratized server computing but didn\'t prevent AWS, Azure, and GCP from dominating cloud infrastructure. Open-source AI will play the same role—ubiquitous but not dominant.',
  },
  {
    title: 'The "AI-First Startup" Advantage Is Temporary—Incumbents Win Most Categories by 2032',
    body: "The current narrative celebrates AI-native startups disrupting legacy software. This is accurate for 2025–2028 but will reverse. By 2030, incumbents (Microsoft, Google, Salesforce, AWS) will have integrated AI deeply enough that the 'AI-first' advantage evaporates. The durable moats—data, distribution, customer relationships, regulatory compliance, brand trust—all favor incumbents. AI-native startups win where incumbents are absent or complacent; they lose everywhere incumbents show up with resources. The startup window is 3–5 years.",
  },
]

const incumbentWins = [
  {
    title: 'Microsoft Owns the AI-Augmented Workplace',
    body: "Microsoft's position is almost unassailable. They have the largest enterprise distribution in history (Office 365, Teams, Azure), deep OpenAI partnership providing frontier model access, GitHub + Copilot controlling the developer workflow, and Work IQ enabling agent orchestration inside the existing stack. Every enterprise already pays Microsoft. Adding AI agents to that subscription is frictionless. Startups building 'AI for enterprise productivity' are competing against Microsoft's distribution, data gravity, and trust.",
  },
  {
    title: 'AWS/Azure/GCP Lock In the Agent Infrastructure Layer',
    body: 'The hyperscalers are building agent runtimes, model hosting, tool registries, memory stores, and orchestration as core cloud offerings. Just as AWS locked in the web application era with S3/EC2/Lambda, they will lock in the agentic era with Bedrock/Azure AI/Vertex AI. Startups building agent orchestration or runtime infrastructure face the same challenge as every "picks and shovels" startup: the platform provider bundles their product at lower margin.',
  },
  {
    title: 'Salesforce Defends CRM Through Data Gravity',
    body: "Salesforce's moat isn't its UI (which is being disrupted by conversational interfaces) or its features (which AI can replicate). It's the accumulated CRM data gravity: billions of customer records, relationship histories, and pipeline data accumulated over 20+ years. AI agents running sales, marketing, and customer success workflows will be most effective when grounded in that data. Salesforce's agent strategy (Agentforce) is not a bet on better features—it's a bet that the data gravity forces agentic workflows to run on their platform.",
  },
]

const newRoles = [
  { title: 'AI Systems Architect', desc: 'Designs multi-agent system topology: which agents handle what, how they communicate, what tools they have, how they fail safely.' },
  { title: 'Prompt Engineer → Specification Engineer', desc: 'Evolves from crafting prompts to writing formal, unambiguous specifications that AI systems can execute reliably.' },
  { title: 'Agent Security Specialist', desc: 'Focuses on prompt injection defense, agent sandboxing, capability scoping, and M2M authentication. The AI-era security analyst.' },
  { title: 'AI Compliance Officer', desc: 'Manages AI system certifications, audit trail review, model deprecation planning, and regulatory reporting for EU AI Act and sector-specific rules.' },
  { title: 'Agent Workflow Designer', desc: 'Designs the human-agent interaction model: when agents act autonomously, when they escalate, how humans supervise, what audit trail is produced.' },
  { title: 'AI Output Auditor / Editor', desc: 'Senior role reviewing and correcting AI-generated code, content, and decisions at scale. The highest-leverage human in AI-augmented teams.' },
]

export default function StartupsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-slate-300"></div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Strategic Bets</span>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Startup Opportunities</h1>
        <p className="text-xl text-slate-500 max-w-3xl leading-relaxed">
          Three specific opportunities without a clear winner yet. Three contrarian predictions the consensus is
          getting wrong. Three scenarios where incumbents win.
        </p>
      </div>

      {/* Startup Opportunities */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">3 Startup Opportunities</h2>
        <div className="space-y-6">
          {startupOpps.map((opp) => (
            <div key={opp.title} className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl">{opp.icon}</span>
                <h3 className="text-xl font-bold text-slate-900">{opp.title}</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Problem</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{opp.problem}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Why Now</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{opp.whyNow}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Customer</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{opp.customer}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-1">Market Size</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{opp.marketSize}</p>
                </div>
              </div>
              <div className="mt-4 bg-amber-50 rounded-lg p-3 border border-amber-100">
                <p className="text-xs font-semibold text-amber-700 mb-1">Key Risk</p>
                <p className="text-sm text-amber-800 leading-relaxed">{opp.keyRisk}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contrarian Predictions */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">3 Contrarian Predictions</h2>
        <p className="text-slate-500 text-sm mb-6">Where the consensus is confidently wrong.</p>
        <div className="space-y-5">
          {contrarian.map((c, i) => (
            <div key={c.title} className="bg-slate-900 text-white rounded-xl p-6">
              <div className="flex items-start gap-3 mb-3">
                <span className="text-slate-400 text-xs font-mono flex-shrink-0 mt-1">#{i + 1}</span>
                <h3 className="font-semibold text-white leading-snug">{c.title}</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed pl-5">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Incumbents Win */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">3 &ldquo;Incumbents Win&rdquo; Scenarios</h2>
        <p className="text-slate-500 text-sm mb-6">Where startups are likely to lose even with a head start.</p>
        <div className="space-y-5">
          {incumbentWins.map((s) => (
            <div key={s.title} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-3">{s.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* New Roles */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">New Roles That Emerge</h2>
        <p className="text-slate-500 text-sm mb-6">Job titles that barely exist today but will be common by 2031.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {newRoles.map((r) => (
            <div key={r.title} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <h3 className="font-semibold text-slate-900 mb-2">{r.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link href="/sources" className="inline-flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors">
          Browse All Sources →
        </Link>
        <Link href="/" className="inline-flex items-center gap-2 border border-slate-200 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
          ← Back to Summary
        </Link>
      </div>
    </div>
  )
}
