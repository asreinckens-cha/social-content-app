'use client'

const TONES = [
  { id: 'professional', label: 'Professional', desc: 'Authoritative & data-driven' },
  { id: 'casual', label: 'Casual', desc: 'Friendly & conversational' },
  { id: 'provocative', label: 'Provocative', desc: 'Bold & thought-provoking' },
  { id: 'storytelling', label: 'Storytelling', desc: 'Narrative & emotional' },
]

const LENGTHS = ['short', 'medium', 'long']

const PLATFORMS = [
  { id: 'linkedin', label: 'LinkedIn' },
  { id: 'twitter', label: 'Twitter / X' },
  { id: 'reddit', label: 'Reddit' },
]

export default function ControlsBar({ tone, setTone, lengths, setLengths }) {
  const setLength = (platform, value) =>
    setLengths((prev) => ({ ...prev, [platform]: value }))

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 space-y-6">
      {/* Tone selector */}
      <div>
        <h3 className="text-sm font-medium text-gray-300 mb-3">Tone</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {TONES.map((t) => (
            <button
              key={t.id}
              onClick={() => setTone(t.id)}
              className={`p-3 rounded-lg border text-left transition-colors ${
                tone === t.id
                  ? 'border-indigo-500 bg-indigo-600/20 text-white'
                  : 'border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600 hover:text-gray-200'
              }`}
            >
              <div className="text-sm font-medium">{t.label}</div>
              <div className="text-xs mt-0.5 opacity-70">{t.desc}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Length per platform */}
      <div>
        <h3 className="text-sm font-medium text-gray-300 mb-3">Post Length</h3>
        <div className="space-y-3">
          {PLATFORMS.map((p) => (
            <div key={p.id} className="flex items-center gap-4">
              <span className="text-sm text-gray-400 w-24 flex-shrink-0">
                {p.label}
              </span>
              <div className="flex gap-1">
                {LENGTHS.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLength(p.id, l)}
                    className={`px-3 py-1.5 rounded text-xs font-medium transition-colors capitalize ${
                      lengths[p.id] === l
                        ? 'bg-indigo-600 text-white'
                        : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
                    }`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
