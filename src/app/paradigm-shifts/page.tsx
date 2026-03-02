import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Paradigm Shifts | Future of Software',
  description: 'The five-cluster taxonomy of how software is changing: build, UX, platform, economics, and governance.',
}

function SignalBadge({ signal }: { signal: string }) {
  const colors: Record<string, string> = {
    'Near-certain': 'bg-slate-900 text-white',
    'Accelerating': 'bg-emerald-600 text-white',
    'Emerging': 'bg-blue-500 text-white',
    'Early signal': 'bg-amber-400 text-amber-900',
  }
  return (
    <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${colors[signal] || 'bg-slate-100 text-slate-600'}`}>
      {signal}
    </span>
  )
}

interface SubTrend {
  id: string
  title: string
  signal: string
  description: string
  examples: string[]
}

interface Cluster {
  id: string
  icon: string
  title: string
  subtitle: string
  subtrends: SubTrend[]
}

const clusters: Cluster[] = [
  {
    id: 'build',
    icon: '🔧',
    title: 'Cluster 1: Build Paradigm Shifts',
    subtitle: 'How software is built',
    subtrends: [
      {
        id: '1.1',
        title: 'The Specification Bottleneck Ascends',
        signal: 'Near-certain',
        description:
          'As AI absorbs the mechanical labor of writing code, the primary bottleneck has shifted decisively upstream: from syntax to semantics, from how to what. Requirements elicitation, ambiguity resolution, stakeholder negotiation, and system design are now where engineering effort concentrates. Fred Brooks articulated this in 1986—AI has made it impossible to ignore.',
        examples: [
          '"Coding is the boring/easy part. Typing is just transcribing decisions into a machine. The real work is upstream." — u/Ihodael (32 YOE, r/ExperiencedDevs, 1,400 upvotes)',
          '"Writing code is becoming the lowest-value skill in software engineering. We are officially entering the era of \'What\' over \'How.\'" — Aman Kumar (@amanaryan23)',
          'Stratechery / Benedict Evans (Feb 2026): UI embeds business logic that agents can\'t reverse-engineer without specifications.',
        ],
      },
      {
        id: '1.2',
        title: 'Agentic Ticket-to-PR Pipelines',
        signal: 'Accelerating',
        description:
          'AI agents are already completing end-to-end software tasks autonomously: reading a Jira ticket, understanding a codebase, writing code, and submitting a pull request. This is qualitatively different from copilots—it represents a phase transition from assistance to delegation. Human review remains a requirement in most organizations today, but this friction is decreasing.',
        examples: [
          '"I just watched an AI agent take a Jira ticket, understand our codebase, and push a PR in minutes and I\'m genuinely scared." — r/cscareerquestions, 4,700 upvotes',
          'JetBrains (Dec 2025): Dropped the Fleet IDE project to pivot entirely to AI agent products.',
          'Anthropic (Feb 2026): "Measuring AI Agent Autonomy in Practice"—technical research on quantifying degrees of agent autonomy in production.',
        ],
      },
      {
        id: '1.3',
        title: 'AI Paradox: Slower Teams, Faster Individuals',
        signal: 'Accelerating',
        description:
          'A counterintuitive finding: AI tools often make experienced developers measurably slower when factoring in review burden and error correction—yet dramatically amplify solo founders and small teams. The productivity dividend accrues to those with the judgment to direct AI and the discipline to validate its output.',
        examples: [
          'Anthropic Study (Feb 2026, 4,000 upvotes on r/programming): AI-assisted coding shows no net efficiency gains for experienced developers—contradicting self-reported speed improvements of 24%.',
          '"The era of AI slop cleanup has begun"—senior engineers spending more time reviewing AI output than writing code. (r/ExperiencedDevs, 4,200 upvotes)',
          'Base44: Solo founder, $3.5M ARR, acquired by Wix for $80M, zero employees—small teams with AI leverage compress timelines dramatically.',
        ],
      },
      {
        id: '1.4',
        title: 'Spec-Driven & Prompt-to-Product Engineering',
        signal: 'Emerging',
        description:
          'A new methodology is emerging where formal specifications become the primary artifact, with AI systems generating implementation from them. Engineers write "spec-first" and treat code as a compile target. Good specifications require the same analytical rigor as good code—but different techniques.',
        examples: [
          '"Database → schema → backend → API → design patterns → auth → business logic"—a specification-driven cascade, not code-first development. (Satyam, @sattyyouneed)',
          '"How I used Claude to validate my idea in 10 minutes (Now at $2.3k MRR)"—idea → prototype → revenue via AI-mediated specification. (r/SaaS, 1,200 upvotes)',
          'Anthropic Research: "How AI Assistance Impacts the Formation of Coding Skills"—empirical study measuring specification vs. implementation skill formation.',
        ],
      },
      {
        id: '1.5',
        title: 'Human-in-the-Loop as the New Senior Role',
        signal: 'Accelerating',
        description:
          'The highest-leverage human activity in AI-augmented engineering is not writing code but validating, steering, and correcting AI-generated artifacts. This "editor model" redefines seniority: senior engineers are increasingly editors who shape AI output, catch category errors, and maintain architectural coherence.',
        examples: [
          '"Debugging AI output is becoming a core skill. The best engineers are turning into editors." — K. Node (@k_dot_node, verified researcher)',
          '"Agents probably do 70% of it for me. I take over if they go off the rails or when explaining in English takes the same amount of time as just writing the code." — u/lawrencek1992',
          'GitHub Copilot evolution (2026): Copilot shifting from autocomplete to a review and validation partner with iterative feedback loops.',
        ],
      },
      {
        id: '1.6',
        title: 'The Junior Developer Pipeline Crisis',
        signal: 'Emerging',
        description:
          'Junior roles—historically the entry point for skill acquisition through exposure to real codebases—are being eliminated or dramatically reduced. AI now handles the "easy tickets" that apprenticed juniors. The result: either juniors are offloading learning to AI and not developing problem-solving intuition, or they cannot find roles at all. Within 5–10 years, this creates a senior developer shortage.',
        examples: [
          '"The real issue with AI is apprenticeship—juniors who are being replaced in full scale by AI, and juniors that come onto the job simply aren\'t learning how to properly problem solve." — u/TheElusiveFox',
          '"Junior devs not interested in software engineering"—experienced devs report difficulty finding juniors willing to grind through fundamentals. (r/ExperiencedDevs, 1,800 upvotes)',
          'Anthropic Research: "How AI Assistance Impacts the Formation of Coding Skills"—empirical evidence that AI-assisted coding may impair skill formation.',
        ],
      },
      {
        id: '1.7',
        title: 'AI-Native Toolchain Replacement',
        signal: 'Accelerating',
        description:
          'Traditional developer tooling (IDEs, linters, CI pipelines) is being replaced or fundamentally redesigned around AI-native workflows. JetBrains pivoting from Fleet to AI agents is the clearest signal: the IDE paradigm itself is being abandoned in favor of agentic task orchestration.',
        examples: [
          'JetBrains (Dec 2025): Fleet IDE abandoned; company pivoting to AI agent products—one of the largest traditional tooling vendors making an all-in bet.',
          'AWS re:Invent 2025: Announcements covering frontier AI models, intelligent agents, and enhanced AI-native infrastructure.',
          'Nvidia CES 2026: AI-specific storage (Alpamayo) and networking (Vera Rubin)—hardware optimized for agentic workflows from the ground up.',
        ],
      },
    ],
  },
  {
    id: 'ux',
    icon: '💬',
    title: 'Cluster 2: UX & Interaction Shifts',
    subtitle: 'How software is used',
    subtrends: [
      {
        id: '2.1',
        title: 'Conversational Interface as Default Modality',
        signal: 'Accelerating',
        description:
          'Natural language is becoming the primary interface layer for software interaction, replacing form-based UIs for a growing range of tasks. Chat-as-default is already visible in search, coding tools, and business software. The software "front door" shifts from visual navigation to intent declaration.',
        examples: [
          'Stratechery "Thin Is In" (Feb 2026): AI returns computing to a thin-client model where chat interfaces send text to datacenters for computation.',
          'Benedict Evans (Stratechery, Feb 2026): Argues that natural language prompts cannot fully replace well-designed buttons—UI embeds business logic.',
          'Microsoft Copilot across Office 365, Teams, and Azure—conversational interface becoming the norm for enterprise software interaction.',
        ],
      },
      {
        id: '2.2',
        title: 'The Disappearing UI Thesis',
        signal: 'Emerging',
        description:
          'For ambient and workflow tasks, the interface itself disappears: software runs in background, takes actions autonomously, and surfaces only when human judgment is required. The UX challenge shifts from "how do users do things?" to "how do users supervise autonomous systems?"',
        examples: [
          'Agentcy (Christopher Francis, Feb 2026): "AI Blog Automation That Ranks on Google. Set up once, never touch it again."—commercial ambient software product already live.',
          'Stratechery "Microsoft and Software Survival" (Jan 2026): Shift from per-seat licensing to continuous agentic workflows implies software runs in background.',
          'Agent Stats CLI (Max @talkaboutdesign, Feb 2026): Developer tooling for monitoring agent runs, tokens, and trends—a supervision UI for invisible processes.',
        ],
      },
      {
        id: '2.3',
        title: 'Multimodal Interaction (Text + Vision + Voice + Action)',
        signal: 'Emerging',
        description:
          'Software interaction is expanding beyond text into voice, vision, and physical action. Users interact with software through images, audio, gestures, and agents that take browser/desktop actions. Voice as primary input accelerates this shift.',
        examples: [
          'Pushkar Soni (Feb 2026): Polyglot AI workflow using 80+ tools—multimodal pipelines (ChatGPT, Copilot, Gemini, DALL·E, Midjourney) as professional workflow.',
          'Hatem Ben Abdallah (Feb 2026): Multi-AI creative pipeline: ChatGPT → Midjourney → Sora → Nano Banana for film production stages.',
          'OpenAI Research (2026): GPT multimodal, CLIP vision-language, DALL·E image generation—integrated into single interaction surfaces.',
        ],
      },
      {
        id: '2.4',
        title: 'Agents as Coworkers: The Supervised Delegation Model',
        signal: 'Emerging',
        description:
          'The mental model of software is shifting from "a tool I use" to "a colleague I manage." UX requirements change: instead of optimizing for discoverability, designers must optimize for legibility of agent state, auditability of decisions, and control mechanisms for intervention.',
        examples: [
          'Naval Ravikant (Mar 2026): "Software engineers are now among the most leveraged people on earth."—implies a principal-agent relationship, not a tool-use relationship.',
          'Anthropic Research: "Measuring AI Agent Autonomy in Practice"—formal framework for quantifying agent independence, required for supervised delegation UX.',
          'Reddit (r/ExperiencedDevs, 926 upvotes): AI skeptic tries agentic workflow: "More useful than expected, but has a learning curve and failure modes. Not a replacement, more like a tool that shifts your workflow."',
        ],
      },
      {
        id: '2.5',
        title: 'Disempowerment Risk: The Skill Atrophy Problem',
        signal: 'Emerging',
        description:
          'AI assistance, if poorly implemented, can reduce user understanding, skill development, and agency over outcomes. Anthropic\'s alignment team has documented "disempowerment patterns." The UX challenge is designing AI systems that augment rather than replace human judgment.',
        examples: [
          'Anthropic Research: "Disempowerment Patterns in Real-World AI Usage" (Jan 2026)—documenting patterns where AI assistance inadvertently disempowers users.',
          'Anthropic Research: "How AI Assistance Impacts the Formation of Coding Skills"—empirical evidence of skill atrophy under AI assistance.',
          'r/ExperiencedDevs (1,100 upvotes, Feb 2026): Study shows AI copilots make skilled developers slower while increasing their confidence—a disempowerment failure.',
        ],
      },
    ],
  },
  {
    id: 'platform',
    icon: '🔌',
    title: 'Cluster 3: Platform & Extensibility Shifts',
    subtitle: 'How software is extended',
    subtrends: [
      {
        id: '3.1',
        title: 'MCP and the Emerging Agent Protocol Layer',
        signal: 'Emerging',
        description:
          'Anthropic\'s Model Context Protocol (MCP) represents an early attempt to standardize how AI agents communicate with external tools, APIs, and services. If successful, MCP would do for AI agents what HTTP did for web services: create a universal extensibility layer. The question is whether MCP becomes a standard or whether competing protocols fragment the space.',
        examples: [
          'Reddit (r/programming, 498 upvotes, Sept 2025): "MCP servers can\'t be the future, can they?"—skepticism paired with real adoption signals.',
          'Anthropic (2026): MCP development and tooling ecosystem actively growing; Claude\'s integration with external tools via MCP.',
          'AWS re:Invent 2025: Hyperscaler agent infrastructure announcements; implicit standardization pressure from cloud providers.',
        ],
      },
      {
        id: '3.2',
        title: 'Composable Agent Workflows',
        signal: 'Emerging',
        description:
          'Multi-agent orchestration—where specialized agents collaborate on complex tasks—is becoming a foundational design pattern. Rather than building one monolithic AI system, builders assemble pipelines of specialized agents (researcher, writer, reviewer, publisher) that hand off work. This mirrors the Unix philosophy at a higher level of abstraction.',
        examples: [
          'Hatem Ben Abdallah (Feb 2026): Multi-AI creative pipeline: ChatGPT → Midjourney → Sora → Nano Banana—real-world composable agent workflow.',
          'Google DeepMind (2026): Multi-step reasoning and planning research; agents that plan multi-step actions across tool calls.',
          'OpenAI Research (2026): o-series reasoning models designed for multi-step agent chaining.',
        ],
      },
      {
        id: '3.3',
        title: 'The Machine-to-Machine API Economy',
        signal: 'Early signal',
        description:
          'As agents become software operators, APIs are being redesigned for machine-to-machine consumption rather than human-triggered calls. M2M APIs prioritize: programmatic authentication (agent wallets, capability tokens), rate limits aligned with agent usage patterns, and structured output formats optimized for agent parsing.',
        examples: [
          '"Agent native payments, agent native communication, agent native memory... Machine to machine economy is already here." — Oyee James (@engjames256)',
          '"The market for software will collapse but the market for agentic systems will explode. It\'ll be much larger than the current market." — Naveen Benny (@navbenny)',
          'Anthropic MCP (2026): Protocol for agent-to-tool communication; first generation M2M protocol infrastructure.',
        ],
      },
      {
        id: '3.4',
        title: 'Hyperscaler as AI Extensibility Platform',
        signal: 'Accelerating',
        description:
          'AWS, Azure, and Google Cloud are positioning as the extensibility platforms for AI-native software—providing agent runtimes, model hosting, tool registries, and orchestration services. The hyperscaler who wins agentic extensibility wins the next software era.',
        examples: [
          'AWS re:Invent 2025: Comprehensive agent infrastructure announcements—model hosting, intelligent agents, cloud innovations.',
          'Microsoft/Azure: Work IQ and Copilot integration strategy—building agent orchestration natively into the entire software portfolio.',
          'Google DeepMind + Google Cloud (2026): Gemini model family integrated with Google Cloud infrastructure for extensible agent deployments.',
        ],
      },
    ],
  },
  {
    id: 'economics',
    icon: '💰',
    title: 'Cluster 4: Economic & Business Model Shifts',
    subtitle: 'How software is monetized',
    subtrends: [
      {
        id: '4.1',
        title: 'Per-Seat SaaS → Usage-Based Agentic Billing',
        signal: 'Accelerating',
        description:
          'The SaaS billing model—monthly per-seat subscription—is structurally misaligned with agentic software, where the "user" is an agent running continuously in the background. Usage-based pricing better captures value when agents are the operators. Microsoft\'s shift from per-seat licensing to continuous agentic workflows is the first major signal.',
        examples: [
          'Stratechery "Microsoft and Software Survival" (Jan 2026): Explicit analysis of per-seat → agentic workflow pricing transition.',
          '"The market for software will collapse but the market for agentic systems will explode." — Naveen Benny (@navbenny)',
          'Anthropic Economic Index (Jan 2026): Novel economic metrics for measuring AI adoption—implies existing metrics (MAU, seat count) are inadequate for the AI era.',
        ],
      },
      {
        id: '4.2',
        title: 'The Solo/Micro Founder Era',
        signal: 'Accelerating',
        description:
          'AI dramatically lowers the team size required to build and scale software businesses. The period 2025–2026 has produced a wave of solo founders reaching significant ARR without employees, using AI for coding, marketing, customer support, and operations. The implications for VC, startup hiring, and SaaS market structure are profound.',
        examples: [
          'r/SaaS (June 2025, 1,000 upvotes): Solo founder builds Base44 → $3.5M ARR, acquired by Wix for $80M, zero employees.',
          'r/SaaS (July 2025, 1,200 upvotes): "How I used Claude to validate my idea in 10 minutes (Now at $2.3k MRR)"—AI-enabled ideation to revenue.',
          'r/SaaS (Nov 2025, 1,000 upvotes): "I\'m 3 years old and just sold my SaaS for $1.2B"—compressed timeline from founding to unicorn exit.',
        ],
      },
      {
        id: '4.3',
        title: 'Commoditization of CRUD and Vertical SaaS Moat Erosion',
        signal: 'Emerging',
        description:
          'Standard CRUD applications are being commoditized by AI code generation. More critically, vertical SaaS products that charge premium prices ($25K/seat) for domain-specific UX face moat erosion when natural language interfaces can replicate the interaction layer. Years of user muscle memory become irrelevant when users switch to chat interfaces.',
        examples: [
          '"Vertical SaaS loses moat when natural language replaces custom interfaces. Years of muscle memory become worthless." — Nicolas Bustamante (@nicbstme)',
          'Stratechery: Aggregation Theory applied to AI era—AI models with zero distribution cost disrupting SaaS similarly to how platforms disrupted media.',
          '"AI is clearly the future of software. Now the race is between existing software plugging in AI and new software designed from the ground up with AI as the differentiator." — Aaron Levie (@levie, Box CEO)',
        ],
      },
      {
        id: '4.4',
        title: 'AI-Native Moats: Data, Memory, and Trust',
        signal: 'Emerging',
        description:
          'In an AI-first competitive landscape, traditional SaaS moats (switching costs, integrations, features) are weakened. New moats form around: proprietary data that trains better models; persistent agent memory that accumulates user context; trust and reliability reputation for autonomous operation; and domain expertise embedded in agent behavior.',
        examples: [
          'Stratechery "AI and the Big Five" (2023/2026): Identifies data and vertical integration as primary AI-era moats.',
          'Apple\'s AI Platform Pivot (Stratechery, 2025): On-device execution as a trust/privacy moat; Apple\'s differentiation in the agent era.',
          'Stratechery: Aggregation Theory (2015/2026): Platforms with rich user data and zero marginal distribution cost dominate; applies directly to AI agents with persistent memory.',
        ],
      },
    ],
  },
  {
    id: 'governance',
    icon: '⚖️',
    title: 'Cluster 5: Governance & Infrastructure Shifts',
    subtitle: 'How software operates and is controlled',
    subtrends: [
      {
        id: '5.1',
        title: 'Thin-Client Return: Server-Side Computation Dominance',
        signal: 'Accelerating',
        description:
          'AI is driving a return to the thin-client/mainframe model: local devices become dumb terminals, while all meaningful computation happens server-side. Chat interfaces are the ultimate thin client—they send text strings and receive AI-generated responses. This reverses 30 years of local computing power accumulation.',
        examples: [
          'Stratechery "Thin Is In" (Feb 2026): Agent-based workflows push thin-client paradigm to its extreme; local processing nearly irrelevant.',
          'Apple\'s AI Platform Pivot: Apple attempting on-device AI as counter-trend; tension between thin-client and privacy-preserving local compute.',
          'Xbox analysis (Stratechery, Feb 2026): First-party hardware becoming strategically less important as compute moves to cloud.',
        ],
      },
      {
        id: '5.2',
        title: 'Agent Safety Frameworks and Alignment Infrastructure',
        signal: 'Emerging',
        description:
          'As agents operate with increasing autonomy, the engineering of reliable, safe, and aligned agent behavior becomes a core infrastructure concern. The challenge: agents that can take real-world actions need safety guarantees analogous to those in aviation or medical devices—well beyond current software reliability standards.',
        examples: [
          'Anthropic: "Measuring AI Agent Autonomy in Practice" (Feb 2026)—formal framework for quantifying agent independence in deployed systems.',
          'Anthropic: "Claude\'s New Constitution" (Jan 2026)—updated alignment framework; Constitutional AI for scalable agent behavior specification.',
          'Anthropic: "The Assistant Axis" (Jan 2026)—research on controlling and interpreting LLM character; foundational for predictable, trustworthy agents.',
        ],
      },
      {
        id: '5.3',
        title: 'Regulatory Frameworks for Autonomous Software',
        signal: 'Emerging',
        description:
          'Governments are developing frameworks for autonomous AI systems, particularly in high-stakes sectors. The EU AI Act enforcement begins August 2026. For software developers, this means documentation requirements, human-in-the-loop mandates for certain decision classes, and liability frameworks.',
        examples: [
          'Anthropic: "Claude\'s New Constitution" (Jan 2026)—reflects regulatory pressure to document and codify AI alignment approaches.',
          'EU AI Act: Full enforcement for high-risk systems by August 2026—sector-specific compliance becoming mandatory.',
          'Anthropic: "Model Deprecation Commitments for Claude Opus 3" (Feb 2026)—transparency on model lifecycle; responding to regulatory expectation of documented AI systems.',
        ],
      },
      {
        id: '5.4',
        title: 'Geopolitical Supply Chain Risk as Infrastructure Risk',
        signal: 'Near-certain',
        description:
          'The AI infrastructure stack is geopolitically concentrated. TSMC (Taiwan) produces the majority of advanced semiconductors globally; HBM memory is concentrated in South Korea; AI software stacks are dominated by US companies. A disruption to any of these nodes would cascade through the entire AI software ecosystem.',
        examples: [
          'Stratechery "TSMC Risk" (Jan 2026): TSMC as critical bottleneck for AI infrastructure scaling; geopolitical risk.',
          'Bloomberg via Stratechery (Feb 2026): HBM chip shortage causing real delays in consumer electronics due to AI demand.',
          'Intel earnings analysis (2026): US domestic chip manufacturing as strategic response to TSMC concentration.',
        ],
      },
    ],
  },
]

export default function ParadigmShiftsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header */}
      <div className="mb-16">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-slate-300"></div>
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Landscape Map</span>
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Paradigm Shifts</h1>
        <p className="text-xl text-slate-500 max-w-3xl leading-relaxed">
          Five clusters mapping every major axis of change in software: how it&apos;s built, used, extended, monetized, and governed.
          Each sub-trend is assessed on a 4-point signal scale.
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          {[
            { label: 'Near-certain', color: 'bg-slate-900 text-white' },
            { label: 'Accelerating', color: 'bg-emerald-600 text-white' },
            { label: 'Emerging', color: 'bg-blue-500 text-white' },
            { label: 'Early signal', color: 'bg-amber-400 text-amber-900' },
          ].map((s) => (
            <span key={s.label} className={`text-xs font-semibold px-3 py-1 rounded-full ${s.color}`}>
              {s.label}
            </span>
          ))}
        </div>
      </div>

      {/* Clusters */}
      <div className="space-y-20">
        {clusters.map((cluster) => (
          <section key={cluster.id} id={cluster.id}>
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-200">
              <span className="text-3xl">{cluster.icon}</span>
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{cluster.title}</h2>
                <p className="text-slate-500 text-sm">{cluster.subtitle}</p>
              </div>
            </div>
            <div className="space-y-8">
              {cluster.subtrends.map((trend) => (
                <div key={trend.id} className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex items-start gap-3">
                      <span className="text-xs font-mono text-slate-400 mt-1">{trend.id}</span>
                      <h3 className="font-semibold text-slate-900 text-lg leading-snug">{trend.title}</h3>
                    </div>
                    <SignalBadge signal={trend.signal} />
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-5 text-sm">{trend.description}</p>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Evidence & Examples</p>
                    <ul className="space-y-2">
                      {trend.examples.map((example, i) => (
                        <li key={i} className="flex gap-2 text-sm text-slate-600">
                          <span className="text-slate-300 flex-shrink-0 mt-0.5">—</span>
                          <span>{example}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Cross-cutting tensions */}
      <section className="mt-20 bg-slate-50 rounded-2xl p-8 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Cross-Cutting Tensions</h2>
        <p className="text-slate-500 mb-8">These unresolved contradictions will shape how trends unfold:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[
            {
              title: 'Autonomy vs. Accountability',
              desc: 'The more autonomous agents become, the harder it is to assign responsibility for failures. This tension will force either strong human-in-the-loop mandates or novel liability frameworks.',
            },
            {
              title: 'Speed vs. Quality',
              desc: 'AI dramatically accelerates development velocity but introduces quality risks (AI slop, phantom authors, skill atrophy). The market will oscillate before settling on new quality norms.',
            },
            {
              title: 'Centralization vs. Privacy',
              desc: 'The thin-client/server-side AI model concentrates data and compute; privacy-preserving on-device AI (Apple\'s bet) pulls the other direction. The winner shapes both UX and regulatory outcomes.',
            },
            {
              title: 'Democratization vs. Concentration',
              desc: 'AI tools democratize building (solo founders, open-source ML) while simultaneously concentrating power in hyperscalers and frontier labs. Both trends are simultaneously true and in tension.',
            },
            {
              title: 'Specification as the New Code',
              desc: 'If code is a compile target and specifications are the primary artifact, then specification quality becomes the critical human input—but most organizations still optimize for code quality. This institutional lag is a major source of risk.',
            },
          ].map((t) => (
            <div key={t.title} className="bg-white rounded-lg p-5 border border-slate-200">
              <h3 className="font-semibold text-slate-900 mb-2">{t.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
