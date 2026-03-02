interface PredictionCardProps {
  rank: number
  title: string
  timeframe: string
  probability: number
  argument: string
  implication: string
}

export default function PredictionCard({
  rank,
  title,
  timeframe,
  probability,
  argument,
  implication,
}: PredictionCardProps) {
  const probColor =
    probability >= 90
      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
      : probability >= 75
      ? 'bg-blue-50 text-blue-700 border border-blue-200'
      : 'bg-amber-50 text-amber-700 border border-amber-200'

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-900 text-white text-sm font-bold flex-shrink-0">
            {rank}
          </span>
          <h3 className="font-semibold text-slate-900 leading-snug">{title}</h3>
        </div>
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${probColor}`}>
          {probability}%
        </span>
      </div>
      <div className="mb-3 flex items-center gap-2">
        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
          {timeframe}
        </span>
      </div>
      <p className="text-sm text-slate-600 leading-relaxed mb-3">{argument}</p>
      <div className="border-t border-slate-100 pt-3">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Implication</p>
        <p className="text-sm text-slate-700 leading-relaxed">{implication}</p>
      </div>
    </div>
  )
}
