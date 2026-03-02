'use client'

interface TagFilterProps {
  tags: string[]
  selected: string[]
  onToggle: (tag: string) => void
  onClear: () => void
}

const tagColors: Record<string, string> = {
  BUILD: 'bg-blue-100 text-blue-700 border-blue-300',
  UX: 'bg-pink-100 text-pink-700 border-pink-300',
  EXTEND: 'bg-teal-100 text-teal-700 border-teal-300',
  BUSINESS: 'bg-amber-100 text-amber-700 border-amber-300',
  INFRA: 'bg-gray-200 text-gray-700 border-gray-400',
  RISK: 'bg-red-100 text-red-700 border-red-300',
  FORECAST: 'bg-purple-100 text-purple-700 border-purple-300',
  REDDIT: 'bg-orange-100 text-orange-700 border-orange-300',
  TWITTER: 'bg-sky-100 text-sky-700 border-sky-300',
  ACADEMIC: 'bg-violet-100 text-violet-700 border-violet-300',
}

export default function TagFilter({ tags, selected, onToggle, onClear }: TagFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      {tags.map((tag) => {
        const isSelected = selected.includes(tag)
        const color = tagColors[tag] || 'bg-slate-100 text-slate-700 border-slate-300'
        return (
          <button
            key={tag}
            onClick={() => onToggle(tag)}
            className={`text-xs font-medium px-3 py-1 rounded-full border transition-all ${
              isSelected
                ? color + ' shadow-sm ring-2 ring-offset-1 ring-current'
                : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {tag}
          </button>
        )
      })}
      {selected.length > 0 && (
        <button
          onClick={onClear}
          className="text-xs text-slate-400 hover:text-slate-700 underline ml-1"
        >
          Clear filters
        </button>
      )}
    </div>
  )
}
