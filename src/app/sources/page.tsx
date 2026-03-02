'use client'

import { useState, useMemo } from 'react'
import TagFilter from '@/components/TagFilter'
import SourceCard from '@/components/SourceCard'

type SourceType = 'REDDIT' | 'TWITTER' | 'ACADEMIC'

interface Source {
  title: string
  url: string
  author: string
  date: string
  summary: string
  tags: string[]
  sourceType: SourceType
}

const allSources: Source[] = [
  // REDDIT
  {
    title: 'I just watched an AI agent take a Jira ticket, understand our codebase, and push a PR in minutes',
    url: 'https://reddit.com/r/cscareerquestions',
    author: 'r/cscareerquestions',
    date: '2025',
    summary: 'Viral post (4,700 upvotes) describing firsthand experience with an agent completing an end-to-end development task autonomously.',
    tags: ['BUILD', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'AI-Assisted Coding Makes Experienced Developers Slower, Not Faster',
    url: 'https://reddit.com/r/programming',
    author: 'r/programming',
    date: '2026-01',
    summary: '4,000 upvotes. Anthropic study showing AI coding assistance results in no net efficiency gains for experienced developers, contradicting self-reported 24% speed improvements.',
    tags: ['BUILD', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'The era of AI slop cleanup has begun',
    url: 'https://reddit.com/r/ExperiencedDevs',
    author: 'r/ExperiencedDevs',
    date: '2026-01',
    summary: '4,200 upvotes. Senior engineers spending more time reviewing AI output than writing code. Real-world experience with AI productivity paradox.',
    tags: ['BUILD', 'RISK', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'What will programming look like in 10 years?',
    url: 'https://reddit.com/r/programming',
    author: 'r/programming',
    date: '2025',
    summary: 'Experienced developers debate the future of software engineering. Strong consensus: spec and architecture skills become premium; syntax becomes irrelevant.',
    tags: ['BUILD', 'FORECAST', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'Solo founder builds Base44 → $3.5M ARR, acquired by Wix for $80M, zero employees',
    url: 'https://reddit.com/r/SaaS',
    author: 'r/SaaS',
    date: '2025-06',
    summary: '1,000 upvotes. Concrete evidence of AI-powered solo founder model at scale. Entire company built with AI assistance.',
    tags: ['BUSINESS', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'How I used Claude to validate my idea in 10 minutes (Now at $2.3k MRR)',
    url: 'https://reddit.com/r/SaaS',
    author: 'r/SaaS',
    date: '2025-07',
    summary: '1,200 upvotes. AI-compressed timeline from idea to validated, monetized product.',
    tags: ['BUSINESS', 'BUILD', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'MCP servers can\'t be the future, can they?',
    url: 'https://reddit.com/r/programming',
    author: 'r/programming',
    date: '2025-09',
    summary: '498 upvotes. Community skepticism and analysis of MCP protocol as extensibility layer. Strong technical discussion of agent tool ecosystems.',
    tags: ['EXTEND', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'The real issue with AI is apprenticeship',
    url: 'https://reddit.com/r/ExperiencedDevs',
    author: 'u/TheElusiveFox, r/ExperiencedDevs',
    date: '2025',
    summary: 'Analysis of how AI eliminating junior developer roles destroys the apprenticeship pipeline that creates senior engineers.',
    tags: ['RISK', 'BUILD', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'Junior devs not interested in software engineering fundamentals',
    url: 'https://reddit.com/r/ExperiencedDevs',
    author: 'r/ExperiencedDevs',
    date: '2025',
    summary: '1,800 upvotes. Experienced devs report difficulty finding juniors willing to develop problem-solving fundamentals.',
    tags: ['RISK', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'Coding is the boring/easy part — the real work is upstream (32 YOE perspective)',
    url: 'https://reddit.com/r/ExperiencedDevs',
    author: 'u/Ihodael, r/ExperiencedDevs',
    date: '2025',
    summary: '1,400 upvotes. Veteran developer articulates that AI makes typing irrelevant; requirements and architecture were always the hard part.',
    tags: ['BUILD', 'FORECAST', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'Death of SaaS — is vertical software dead?',
    url: 'https://reddit.com/r/SaaS',
    author: 'r/SaaS',
    date: '2025',
    summary: 'Community analysis of AI disruption to vertical SaaS. Debate on which moats survive and which collapse under AI-powered natural language interfaces.',
    tags: ['BUSINESS', 'FORECAST', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'Phantom Author problem: who owns AI-generated code?',
    url: 'https://reddit.com/r/programming',
    author: 'r/programming',
    date: '2025-10',
    summary: '893 upvotes. Supply chain risk in AI-generated code. IP, provenance, and security implications of code with no traceable human author.',
    tags: ['RISK', 'BUILD', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  {
    title: 'AI skeptic tries agentic workflow — more useful than expected',
    url: 'https://reddit.com/r/ExperiencedDevs',
    author: 'r/ExperiencedDevs',
    date: '2026-01',
    summary: '926 upvotes. Credible account of agentic tool adoption; nuanced view of capabilities and limitations in real engineering workflows.',
    tags: ['BUILD', 'UX', 'REDDIT'],
    sourceType: 'REDDIT',
  },
  // TWITTER/X
  {
    title: 'Machine to machine economy is already here — agent wallets, comms, memory',
    url: 'https://x.com/engjames256',
    author: '@engjames256 (Oyee James)',
    date: '2026-02',
    summary: 'Builder documenting the real-time formation of M2M economy infrastructure in Q1 2026.',
    tags: ['EXTEND', 'BUSINESS', 'INFRA', 'TWITTER'],
    sourceType: 'TWITTER',
  },
  {
    title: 'Writing code is becoming the lowest-value skill in software engineering',
    url: 'https://x.com/amanaryan23',
    author: '@amanaryan23 (Aman Kumar)',
    date: '2026-01',
    summary: 'Thread on the inversion of engineering value: specification over implementation. "We are entering the era of What over How."',
    tags: ['BUILD', 'FORECAST', 'TWITTER'],
    sourceType: 'TWITTER',
  },
  {
    title: 'Vertical SaaS loses moat when natural language replaces custom interfaces',
    url: 'https://x.com/nicbstme',
    author: '@nicbstme (Nicolas Bustamante)',
    date: '2026-01',
    summary: 'Analysis of how conversational AI eliminates the habit-formation moat of vertical SaaS products.',
    tags: ['BUSINESS', 'FORECAST', 'TWITTER'],
    sourceType: 'TWITTER',
  },
  {
    title: 'Software engineers are now among the most leveraged people on earth',
    url: 'https://x.com/naval',
    author: '@naval (Naval Ravikant)',
    date: '2026-03',
    summary: "Naval's framing of AI leverage: engineers as principals directing agent-executors. Amplifies the architect value inversion.",
    tags: ['BUILD', 'BUSINESS', 'TWITTER'],
    sourceType: 'TWITTER',
  },
  {
    title: 'AI is the future of software: AI-added vs AI-first',
    url: 'https://x.com/levie',
    author: '@levie (Aaron Levie, Box CEO)',
    date: '2025',
    summary: 'Box CEO framing the race between incumbent software adding AI vs. AI-native companies built from the ground up.',
    tags: ['BUSINESS', 'BUILD', 'TWITTER'],
    sourceType: 'TWITTER',
  },
  {
    title: 'The market for agentic systems will be much larger than the current software market',
    url: 'https://x.com/navbenny',
    author: '@navbenny (Naveen Benny)',
    date: '2026-02',
    summary: 'Prediction on the TAM expansion from software to agentic systems. Per-seat SaaS collapse thesis.',
    tags: ['BUSINESS', 'FORECAST', 'TWITTER'],
    sourceType: 'TWITTER',
  },
  {
    title: 'Agentcy: AI Blog Automation — set up once, never touch it again',
    url: 'https://x.com/chrisbfrancis',
    author: '@chrisbfrancis (Christopher Francis)',
    date: '2026-02',
    summary: 'Live commercial ambient software product: autonomous blog publishing that ranks on Google. Real-world ambient software in production.',
    tags: ['UX', 'BUSINESS', 'TWITTER'],
    sourceType: 'TWITTER',
  },
  {
    title: 'Debugging AI output is becoming a core skill — engineers as editors',
    url: 'https://x.com/k_dot_node',
    author: '@k_dot_node (K. Node)',
    date: '2026-01',
    summary: 'Researcher documenting the shift from writing code to reviewing and editing AI output as the primary engineer activity.',
    tags: ['BUILD', 'UX', 'TWITTER'],
    sourceType: 'TWITTER',
  },
  {
    title: 'Spec-first engineering: database → schema → backend → API → patterns → auth',
    url: 'https://x.com/sattyyouneed',
    author: '@sattyyouneed (Satyam)',
    date: '2026-01',
    summary: 'Practical thread on specification-driven development methodology using AI for implementation.',
    tags: ['BUILD', 'TWITTER'],
    sourceType: 'TWITTER',
  },
  {
    title: 'Polyglot AI workflow: 80+ tools across ChatGPT, Copilot, Gemini, DALL·E, Midjourney',
    url: 'https://x.com',
    author: 'Pushkar Soni',
    date: '2026-02',
    summary: 'Professional multimodal AI workflow. Evidence that AI tools are already orchestrated in complex pipelines by individual knowledge workers.',
    tags: ['UX', 'BUILD', 'TWITTER'],
    sourceType: 'TWITTER',
  },
  // ACADEMIC
  {
    title: 'Thin Is In: The Return of the Thin Client via AI',
    url: 'https://stratechery.com',
    author: 'Ben Thompson, Stratechery',
    date: '2026-02',
    summary: 'Analysis of how AI agents push computing back to the thin-client/mainframe model. Chat interfaces are the ultimate thin clients. Local processing becomes irrelevant.',
    tags: ['INFRA', 'UX', 'FORECAST', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'Microsoft and Software Survival in the AI Era',
    url: 'https://stratechery.com',
    author: 'Ben Thompson, Stratechery',
    date: '2026-01',
    summary: 'Analysis of Microsoft\'s transition from per-seat SaaS licensing to continuous agentic workflows. Work IQ and Copilot strategy.',
    tags: ['BUSINESS', 'FORECAST', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'Measuring AI Agent Autonomy in Practice',
    url: 'https://anthropic.com/research',
    author: 'Anthropic Research',
    date: '2026-02',
    summary: 'Formal framework for quantifying degrees of agent autonomy in deployed systems. Foundational for agent safety and governance discussions.',
    tags: ['BUILD', 'RISK', 'INFRA', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'How AI Assistance Impacts the Formation of Coding Skills',
    url: 'https://anthropic.com/research',
    author: 'Anthropic Research',
    date: '2026-01',
    summary: 'Empirical study showing AI-assisted coding may impair the development of problem-solving skills in junior developers. Key evidence for the pipeline crisis thesis.',
    tags: ['BUILD', 'RISK', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'Disempowerment Patterns in Real-World AI Usage',
    url: 'https://anthropic.com/research',
    author: 'Anthropic Research',
    date: '2026-01',
    summary: 'Documentation of patterns where AI assistance inadvertently disempowers users, reducing understanding and agency. Critical for UX and product design.',
    tags: ['UX', 'RISK', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'The Anthropic Economic Index: Measuring AI Adoption',
    url: 'https://anthropic.com/research',
    author: 'Anthropic Research',
    date: '2026-01',
    summary: 'Novel economic metrics for measuring AI adoption and impact. Implies existing metrics (MAU, seat count) are inadequate for the AI era.',
    tags: ['BUSINESS', 'FORECAST', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: "Claude's New Constitution: Constitutional AI for Scalable Alignment",
    url: 'https://anthropic.com',
    author: 'Anthropic',
    date: '2026-01',
    summary: 'Updated alignment framework for specifying agent behavior at scale. Reflects regulatory pressure to document and codify AI alignment approaches.',
    tags: ['RISK', 'INFRA', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'AI and the Big Five: Platform Competition in the AI Era',
    url: 'https://stratechery.com',
    author: 'Ben Thompson, Stratechery',
    date: '2025',
    summary: 'Analysis of how Microsoft, Google, Apple, Amazon, and Meta are positioned for the AI transition. Data and vertical integration as primary AI-era moats.',
    tags: ['BUSINESS', 'FORECAST', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: "Apple's AI Platform Pivot: On-Device Intelligence Strategy",
    url: 'https://stratechery.com',
    author: 'Ben Thompson, Stratechery',
    date: '2025',
    summary: "Apple's strategy of on-device AI execution as a privacy and trust moat. Counter-trend to the thin-client/server-side model.",
    tags: ['INFRA', 'UX', 'BUSINESS', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'TSMC Risk: Geopolitical Concentration in AI Infrastructure',
    url: 'https://stratechery.com',
    author: 'Ben Thompson, Stratechery',
    date: '2026-01',
    summary: 'Analysis of TSMC as critical bottleneck for AI infrastructure scaling. Geopolitical risk as the hidden governor on all AI timelines.',
    tags: ['INFRA', 'RISK', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'HBM Chip Shortage Causing Consumer Electronics Delays',
    url: 'https://bloomberg.com',
    author: 'Bloomberg',
    date: '2026-02',
    summary: 'High-bandwidth memory shortages caused by AI demand are cascading to consumer electronics production delays. Supply chain constraint on AI timelines.',
    tags: ['INFRA', 'RISK', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'AWS re:Invent 2025: Agent Infrastructure Announcements',
    url: 'https://aws.amazon.com/reinvent',
    author: 'Amazon Web Services',
    date: '2025-12',
    summary: 'Comprehensive agent infrastructure announcements: frontier AI models, intelligent agents, enhanced AI-native cloud infrastructure.',
    tags: ['INFRA', 'EXTEND', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'JetBrains Cancels Fleet IDE, Pivots Entirely to AI Agents',
    url: 'https://jetbrains.com',
    author: 'JetBrains',
    date: '2025-12',
    summary: 'One of the largest traditional developer tooling vendors abandons next-generation IDE to build AI agent products. Major signal of IDE paradigm dissolution.',
    tags: ['BUILD', 'FORECAST', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
  {
    title: 'EU AI Act: High-Risk System Enforcement Timeline',
    url: 'https://artificialintelligenceact.eu',
    author: 'European Commission',
    date: '2026',
    summary: 'Full enforcement for high-risk AI systems by August 2026. Sector-specific compliance requirements for software developers.',
    tags: ['RISK', 'INFRA', 'ACADEMIC'],
    sourceType: 'ACADEMIC',
  },
]

const allTags = ['BUILD', 'UX', 'EXTEND', 'BUSINESS', 'INFRA', 'RISK', 'FORECAST', 'REDDIT', 'TWITTER', 'ACADEMIC']

export default function SourcesPage() {
  const [search, setSearch] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const filtered = useMemo(() => {
    return allSources.filter((s) => {
      const matchesSearch =
        search === '' ||
        s.title.toLowerCase().includes(search.toLowerCase()) ||
        s.summary.toLowerCase().includes(search.toLowerCase()) ||
        s.author.toLowerCase().includes(search.toLowerCase())
      const matchesTags =
        selectedTags.length === 0 || selectedTags.some((t) => s.tags.includes(t))
      return matchesSearch && matchesTags
    })
  }, [search, selectedTags])

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-slate-300"></div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Source Library</span>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">All Sources</h1>
        <p className="text-xl text-slate-500 max-w-2xl leading-relaxed">
          {allSources.length} sources: Reddit threads, X/Twitter posts, and academic & industry publications.
          Search and filter by topic.
        </p>
      </div>

      {/* Search + Filter */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 mb-8 shadow-sm space-y-4">
        <input
          type="search"
          placeholder="Search sources by title, summary, or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-300"
        />
        <div>
          <p className="text-xs text-slate-400 mb-2">Filter by tag:</p>
          <TagFilter tags={allTags} selected={selectedTags} onToggle={toggleTag} onClear={() => setSelectedTags([])} />
        </div>
        <p className="text-xs text-slate-400">
          Showing {filtered.length} of {allSources.length} sources
        </p>
      </div>

      {/* Source Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((s) => (
          <SourceCard key={s.url + s.title} {...s} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-slate-400">
          <p className="text-lg">No sources match your filters.</p>
          <button
            onClick={() => { setSearch(''); setSelectedTags([]) }}
            className="mt-3 text-sm text-blue-600 hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  )
}
