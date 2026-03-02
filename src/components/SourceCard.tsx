interface SourceCardProps {
  title: string
  url: string
  author: string
  date: string
  summary: string
  tags: string[]
  sourceType: 'REDDIT' | 'TWITTER' | 'ACADEMIC'
}

const typeColors: Record<string, string> = {
  REDDIT: 'bg-orange-50 text-orange-700 border border-orange-200',
  TWITTER: 'bg-sky-50 text-sky-700 border border-sky-200',
  ACADEMIC: 'bg-violet-50 text-violet-700 border border-violet-200',
}

const tagColors: Record<string, string> = {
  BUILD: 'bg-blue-50 text-blue-600',
  UX: 'bg-pink-50 text-pink-600',
  EXTEND: 'bg-teal-50 text-teal-600',
  BUSINESS: 'bg-amber-50 text-amber-700',
  INFRA: 'bg-gray-100 text-gray-600',
  RISK: 'bg-red-50 text-red-600',
  FORECAST: 'bg-purple-50 text-purple-600',
  REDDIT: 'bg-orange-50 text-orange-600',
  TWITTER: 'bg-sky-50 text-sky-600',
  ACADEMIC: 'bg-violet-50 text-violet-600',
}

export default function SourceCard({
  title,
  url,
  author,
  date,
  summary,
  tags,
  sourceType,
}: SourceCardProps) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-medium text-slate-900 text-sm leading-snug flex-1">{title}</h3>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full flex-shrink-0 ${typeColors[sourceType]}`}>
          {sourceType}
        </span>
      </div>
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <span>{author}</span>
        <span>·</span>
        <span>{date}</span>
      </div>
      <p className="text-sm text-slate-600 leading-relaxed">{summary}</p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className={`text-xs px-2 py-0.5 rounded ${tagColors[tag] || 'bg-slate-100 text-slate-600'}`}
          >
            {tag}
          </span>
        ))}
      </div>
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-blue-600 hover:text-blue-800 hover:underline truncate"
      >
        {url}
      </a>
    </div>
  )
}
