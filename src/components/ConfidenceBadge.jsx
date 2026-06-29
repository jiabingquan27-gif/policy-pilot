const toneMap = {
  high: {
    shell: 'border-emerald-200 bg-emerald-50 text-emerald-700 shadow-emerald-900/5',
    dot: 'bg-emerald-500',
  },
  medium: {
    shell: 'border-amber-200 bg-amber-50 text-amber-700 shadow-amber-900/5',
    dot: 'bg-amber-500',
  },
  low: {
    shell: 'border-rose-200 bg-rose-50 text-rose-700 shadow-rose-900/5',
    dot: 'bg-rose-500',
  },
}

export default function ConfidenceBadge({ confidence, compact = false }) {
  const tone = toneMap[confidence?.tone] ?? toneMap.medium

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-bold shadow-sm ${tone.shell}`}>
      <span className={`h-2 w-2 rounded-full ${tone.dot}`} />
      {compact ? confidence?.level : confidence?.label}
    </span>
  )
}
