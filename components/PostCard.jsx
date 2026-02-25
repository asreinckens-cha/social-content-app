'use client'

import { useState } from 'react'

export default function PostCard({
  post,
  platform,
  index,
  onRegenerate,
  isRegenerating,
}) {
  const [copied, setCopied] = useState(false)

  // Build the text that gets copied to clipboard
  const copyText =
    platform === 'reddit'
      ? `${post.title}\n\n${post.text}`
      : `${post.text}${
          post.hashtags?.length ? '\n\n' + post.hashtags.join(' ') : ''
        }`

  const handleCopy = async () => {
    await navigator.clipboard.writeText(copyText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex flex-col gap-3">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500 font-medium uppercase tracking-wide">
          Variation {index + 1}
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => onRegenerate(platform, index)}
            disabled={isRegenerating}
            className="text-xs px-3 py-1.5 rounded bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            {isRegenerating ? (
              <>
                <span className="inline-block w-3 h-3 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                Generating...
              </>
            ) : (
              <>&#x21BB; New variation</>
            )}
          </button>
          <button
            onClick={handleCopy}
            className={`text-xs px-3 py-1.5 rounded transition-colors ${
              copied
                ? 'bg-green-900/40 text-green-400 border border-green-700/50'
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
            }`}
          >
            {copied ? '✓ Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {/* Reddit title */}
      {platform === 'reddit' && post.title && (
        <p className="font-semibold text-gray-100 text-sm border-b border-gray-800 pb-2">
          {post.title}
        </p>
      )}

      {/* Post body */}
      <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap flex-1">
        {post.text}
      </p>

      {/* Hashtags */}
      {post.hashtags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {post.hashtags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-indigo-900/30 text-indigo-400 border border-indigo-800/40 px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
